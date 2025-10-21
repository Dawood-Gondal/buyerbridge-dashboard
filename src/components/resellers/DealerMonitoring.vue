<template>
    <styled-interface>
        <template #interface-toolbar>
            <dealer-picker-global class="flex md3 xs12" />
        </template>

        <template #interface-heading>
            Reports
        </template>

        <styled-card class="mb-4">
            <template #heading>
                Monitoring - {{ currentDealer.name }}
            </template>

            <!--Table block-->
            <div class="dealers-onboarding-cards pa-4 gray-icons">
                <table class="v-datatable v-table theme--light">
                    <thead>
                        <tr>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-left">
                                Dealer
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-left">
                                ID
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column active desc text-xs-left">
                                Date or issue
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-left">
                                Product
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-center col-status-indicator">
                                Page Access
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-center col-status-indicator">
                                Facebook Ads
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-center col-status-indicator">
                                Facebook Pixel
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-center col-status-indicator">
                                Inventory
                            </th>
                            <th
                                role="columnheader"
                                scope="col"
                                class="column text-xs-left wrap-text">
                                Overall Status
                            </th>
                        </tr>
                        <tr class="v-datatable__progress">
                            <th
                                colspan="9"
                                class="column" />
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="!loading">
                            <td class="pa-4">
                                <router-link :to="{ name: 'dealer', params: { dealer_id: dealerMonitoring.id }}">
                                    {{ dealerMonitoring.name }}
                                </router-link>
                            </td>
                            <td class="pa-4">
                                <router-link :to="{ name: 'dealer', params: { dealer_id: dealerMonitoring.id }}">
                                    {{ dealerMonitoring.id }}
                                </router-link>
                            </td>
                            <td class="pa-4">
                                {{ dealerMonitoring.created_at.date | localizeTimezone | moment("MM/DD/YY") }}
                            </td>
                            <td class="pa-4 text-uppercase">
                                <dealer-products :dealer="dealerMonitoring" />
                            </td>
                            <td
                                v-for="(monitorGroup, index) in monitorGroups"
                                :key="dealerMonitoring.id + index"
                                class="text-md-center">
                                <monitor-status-indicator
                                    :dealer="dealerMonitoring"
                                    :clickable="false"
                                    :monitor-item="monitorGroup[0]" />
                            </td>
                            <td class="pa-4">
                                {{ getOverallStatus(dealerMonitoring) }}
                            </td>
                        </tr>
                        <tr v-else>
                            <td
                                colspan="9"
                                class="column">
                                <loader />
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div
                    v-if="!loading"
                    class="pa-4">
                    <dealer-monitoring-details
                        v-for="(monitorGroup, index) in monitorGroups"
                        :key="index"
                        :group-name="monitorGroup[0].label"
                        :dealer="dealerMonitoring" />
                </div>
            </div>
            <!--Table block-->
        </styled-card>
    </styled-interface>
</template>

<script>
import Loader from '../globals/Loader';
import DealerMonitoringDetails from '../globals/DealerMonitoringDetails';
import DealerProducts from '../globals/DealerProducts';
import tableHeaders from './tableHeaders';
import MonitorStatusIndicator from '../globals/MonitorStatusIndicator';
import DealerPickerGlobal from '../globals/DealerPickerGlobal';
import StyledInterface from '../globals/StyledInterface';
import StyledCard from '../globals/StyledCard';
import { get } from 'lodash';
import monitors from '../../helpers/monitors';
import { groupBy } from 'lodash';
import { mapState } from 'vuex';

export default {
    components: {
        DealerMonitoringDetails,
        DealerProducts,
        Loader,
        MonitorStatusIndicator,
        DealerPickerGlobal,
        StyledInterface,
        StyledCard
    },
    title: 'Event Data Sources',
    data() {
        return {
            headers: tableHeaders,
            errors: [],
            loading: true,
            monitorGroups: null,
            animateIn: false,
            dealerMonitoring: null,
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer,
        })
    },
    watch: {
        currentDealer(oldDealer, newDealer) {
            if (get(newDealer, 'id') === get(oldDealer, 'id')) {
                return;
            }
            this.getDealerMonitoring();
        },
    },
    created() {
        this.monitorGroups = groupBy(monitors, 'label');
        this.$http.cancel();

        this.getDealerMonitoring();
    },
    methods: {
        getDealerMonitoring() {
            this.$apiRepository
                .getDealersMonitoring(
                    [],
                    null,
                    null,
                    this.currentDealer.id
                )
                .then(response => {
                    this.loading = false;
                    this.dealerMonitoring = response.data.data;
                })
                .catch(() => {
                    this.loading = false;
                });
        },
        showDetail(groupName, props) {
            this.selectedGroupName = groupName;

            if (this.selectedRow === null || this.selectedRow.index != props.index) {
                this.selectedRow = props;
                props.expanded = !props.expanded;
            }
        },
        getOverallStatus(item) {
            console.log('====== status =====', item);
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

table.v-table thead th.col-status-indicator {
    white-space: normal;
    min-width: 80px;
    padding: 0 5px;
}

table.v-table tr {
    cursor: pointer;
}

.title-toolbar .subtitle {
    font-size: 9px;
    text-decoration: none;
}
</style>
