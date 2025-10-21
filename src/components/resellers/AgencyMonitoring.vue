<template>
    <styled-interface hide-toolbar>
        <template #interface-heading>
            Reports
        </template>

        <styled-card>
            <template #heading>
                Monitoring Overview - {{ currentAgency.name }}
            </template>

            <template #action-buttons>
                <div class="grey--text">
                    <span v-if="pagination.rowsPerPage <= pagination.totalItems">
                        Showing {{ (raw.meta.to - raw.meta.from) + 1 }} of {{ pagination.totalItems }} total dealers
                    </span>
                    <span v-else>
                        Showing {{ pagination.totalItems }} total dealers
                    </span>
                </div>
                <action-button
                    icon="download"
                    @click="exportCSV">
                    Export CSV
                </action-button>
            </template>

            <v-layout
                v-if="!loading && !loadingOverview"
                class="justify-space-between row align-end ma-5">
                <monitoring-stats
                    title="TOTAL DEALERS"
                    :metric="pagination.totalItems" />
                <monitoring-stats
                    v-for="(item, index) in monitorItemsByField"
                    :key="index"
                    :title="item.name"
                    :metric="item.totalCount" />
            </v-layout>

            <!--Table block-->
            <div class="dealers-onboarding-cards px-5 pb-5">
                <v-data-table
                    :headers="headers"
                    :items="dealersMonitoring"
                    :total-items="pagination.totalItems"
                    :pagination.sync="pagination"
                    :loading="loading"
                    no-data-text=" "
                    class="table--expandable"
                    hide-actions
                    light>
                    <template slot="no-data">
                        <div
                            v-if="!loading"
                            class="text-xs-center pa-5">
                            <h4>No results found</h4>
                        </div>
                    </template>

                    <template slot="progress">
                        <loader />
                    </template>

                    <template
                        slot="items"
                        slot-scope="props">
                        <tr :class-name="wrapperClass(props)">
                            <td class="pa-4">
                                <router-link :to="{ name: 'dealer', params: { dealer_id: props.item.id }}">
                                    {{ props.item.name }}
                                </router-link>
                            </td>
                            <td class="pa-4">
                                <router-link :to="{ name: 'dealer', params: { dealer_id: props.item.id }}">
                                    {{ props.item.id }}
                                </router-link>
                            </td>
                            <td class="pa-4">
                                {{ props.item.created_at.date | localizeTimezone | moment("MM/DD/YY") }}
                            </td>
                            <td class="pa-4 text-uppercase">
                                <dealer-products :dealer="props.item" />
                            </td>
                            <td
                                v-for="(monitorGroup, index) in monitorGroups"
                                :key="props.item.id + index"
                                class="text-md-center">
                                <monitoring-status-indicator
                                    :monitor-group="monitorGroup"
                                    :alerts="props.item.alerts.data"
                                    @click="toggleRow(props)" />
                            </td>
                            <td class="text-md-center pa-4">
                                <a
                                    href="#"
                                    @click.prevent="toggleRow(props)">
                                    {{ getOverallStatus(props.item) }}
                                </a>
                            </td>
                        </tr>
                    </template>
                    <template #expand="props">
                        <div class="pa-4">
                            <monitoring-status-breakdown :alerts="props.item.alerts.data" />
                        </div>
                    </template>
                </v-data-table>
                <!--pagination-->
                <v-layout
                    v-if="raw.meta && raw.meta.last_page > 1"
                    class="row justify-space-between">
                    <v-flex class="text-xs-center dealers-onboarding-pagination py-4 grow">
                        <template>
                            <v-pagination
                                v-model="pagination.page"
                                :length="raw.meta.last_page"
                                :total-visible="6"
                                prev-icon="mdi-chevron-left"
                                next-icon="mdi-chevron-right"
                                @input="onPagination" />
                        </template>
                    </v-flex>
                </v-layout>
                <!--END pagination-->
            </div>
            <!--Table block-->
        </styled-card>
    </styled-interface>
</template>

<script>
import Loader from '../globals/Loader';
import StyledInterface from '../globals/StyledInterface';
import StyledCard from '../globals/StyledCard';
import DealerProducts from '../globals/DealerProducts';
import tableHeaders from './tableHeaders';
import exportToCsv from '../../helpers/exportToCsv';
import MonitoringStatusIndicator from '../globals/MonitoringStatusIndicator';
import MonitoringStatusBreakdown from '../globals/MonitoringStatusBreakdown';
import { get } from 'lodash';
import monitors from '../../helpers/monitors';
import MonitoringStats from './MonitoringStats';
import ActionButton from '../globals/ActionButton';
import { mapState, mapGetters } from 'vuex';

export default {
    components: {
        DealerProducts,
        Loader,
        MonitoringStatusBreakdown,
        MonitoringStatusIndicator,
        MonitoringStats,
        StyledInterface,
        StyledCard,
        ActionButton
    },
    title: 'Reseller Monitoring 2',
    data() {
        return {
            pagination: {
                sortBy: 'created_at',
                descending: true,
                rowsPerPage: 15,
                totalItems: 0
            },
            selectedRow: null,
            selectedGroupName: '',
            raw: [],
            headers: tableHeaders,
            dealersMonitoring: [],
            dealersExport: [],
            errors: [],
            loading: true,
            loadingOverview: true,
            agencies: [],
            loadingAgencies: true,
            monitorGroups: null,
            animateIn: false,
            monitorItemsByField: null,
            filters: [],
            status: [
                'All', 'Alerts'
            ],
        };
    },
    watch: {
        pagination() {
            this.getDealersMonitoring();
        },
        filters() {
            this.getDealersMonitoring();
        },
        loading() {
            if (!this.loading) {
                setTimeout(() => {
                    this.animateIn = true;
                }, 100);
            }
        }
    },
    computed: {
        ...mapState({
            currentAgency: (state) => state.agency.currentAgency
        }),
        ...mapGetters([
            'userIsAdmin'
        ])
    },
    async created() {
        this.monitorGroups = monitors;

        this.$http.cancel();



        this.getDealersMonitoring();
        this.getAgencyMonitoringOverview();
    },
    methods: {
        wrapperClass(props) {
            const className = (props.index % 2) ? 'row-odd' : '';
            return 'status-icons ' + className + (this.animateIn ? ' loaded'  : '');
        },
        toggleRow(props) {
            // Open/close the current row
            props.expanded = !props.expanded;

            // Create an accordion behavior by collasing every other row
            this.dealersMonitoring.forEach(row => {
                if (row === props.item) {
                    return;
                }
                row.expanded = false;
            });
        },
        showDetail(groupName, props) {
            if (this.selectedRow === null) {
                this.selectedRow = props;
                props.expanded = !props.expanded;
            } else {
                if (this.selectedRow.index != props.index) {
                    this.selectedRow = props;
                    props.expanded = !props.expanded;
                }
                else {
                    if (this.selectedGroupName === groupName) {
                        props.expanded = !props.expanded;
                    } else {
                        props.expanded = true;
                    }
                }
            }

            this.selectedGroupName = groupName;
        },
        async getAgencyMonitoringOverview() {
            if (!this.currentAgency) {
                return;
            }

            this.loadingOverview = true;
            this.monitorItemsByField = monitors.map(it => {
                return {
                    id: it.id,
                    name: it.label,
                    totalCount: 0
                };
            });

            try {
                const response = await this.$apiRepository.getAgencyMonitoringOverview(this.currentAgency.id);

                response.data.data.map(it => {
                    const item = this.monitorItemsByField.find(m => m.name === it['monitor']['name']);

                    if (item) {
                        item.totalCount = it['total_active_alerts'];
                    }
                });
                this.loadingOverview = false;

            } catch(error) {

                console.log('Error retrieving dealers', error);
                this.loadingOverview = false;
            }
        },
        async getDealersMonitoring() {
            if (!this.currentAgency) {
                return;
            }

            if (this.loading) {
                this.$http.cancel();
            }

            this.loading = true;
            this.dealersMonitoring = [];

            const alertIds = [];
            this.filters.map((element, index) => {
                if (element === 'Alerts') {
                    alertIds.push(index);
                }
            });

            try {
                const response = await this.$apiRepository
                    .getDealersMonitoring(
                        alertIds,
                        this.pagination,
                        this.currentAgency.id
                    );

                this.dealersMonitoring = response.data.data;
                this.raw = response.data;
                this.loading = false;
                this.pagination.totalItems = this.raw.meta.total;
            } catch(error) {
                console.log('Error retrieving dealers', error);
                this.loading = false;
            }
        },
        onPagination() {
            this.getDealersMonitoring();
        },
        onPaginationChange() {
            this.getDealersMonitoring();
        },
        gotoFirstPage() {
            this.pagination.page = 1;
            this.getDealersMonitoring();
        },
        gotoLastPage() {
            this.pagination.page = this.raw.meta.last_page;
            this.getDealersMonitoring();
        },
        exportCSV() {
            // Clone to ensure the original list is intact
            let dealersMonitoringExport = [ ...this.dealersMonitoring ];

            dealersMonitoringExport = dealersMonitoringExport.map(dealer => {
                const row = {
                    id: dealer.id,
                    created_at: this.$moment.utc(dealer.created_at.date).local().format('YYYY-MM-DD hh:mm:ss') || '',
                    dealer: get(dealer, 'name') || '',
                };

                if (this.$userHasRole(['super_admin', 'admin'])) {
                    row['reseller'] = get(dealer, 'agency.name') || '';
                }
                monitors.map(it => {
                    const alertName = it.label;
                    const dealerAlerts = get(dealer, 'alerts.data') || [];
                    if (dealerAlerts.find(di => di.monitor_name == alertName)) {
                        row[alertName] = 1;
                    } else {
                        row[alertName] = 0;
                    }
                });

                row['overall_status'] = this.getOverallStatus(dealer);
                return row;
            });

            exportToCsv(`monitoring_${new Date().getTime()}.csv`, dealersMonitoringExport);
        },
        getOverallStatus(item) {
            if (item.alerts.data.length > 0) {
                return 'Needs Attention';
            }

            return 'All Clear';
        },
    }
};
</script>

<style scoped>

</style>

<style lang="scss">

.fade-enter-active, .fade-leave-active {
  transition: opacity .5s;
}
.fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
  opacity: 0;
}

.onboarding-status {

    .v-input, .v-icon {
        transition: opacity 0.2s ease-in-out;
    }

    .v-input--is-disabled,
    .v-btn--disabled {
        opacity: .3;
    }

    .theme--light.v-input--is-disabled .v-label,
    .theme--light.v-btn.v-btn--disabled .v-icon  {
        color: $gray !important;
    }
}

table.v-table thead th{
    &.col-status-indicator {
        white-space: normal;
        margin:auto;
        padding: 0 5px 0 5px!important;
    }
}

table.v-table tr {
    cursor: pointer;
}

.title-toolbar .subtitle {
    font-size: 9px;
    text-decoration: none;
}

.v-text-field {
    padding-top: 2px!important;
    margin-top: 0px!important;
}

.v-select {
    padding:1px;
}

</style>
