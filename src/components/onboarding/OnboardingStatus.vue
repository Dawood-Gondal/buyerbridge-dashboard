<template>
    <styled-interface>
        <template #interface-toolbar>
            <div class="flex md2 xs12 mt-2 mr-3 custom-select">
                <v-text-field
                    v-model="search"
                    label="Dealer"
                    placeholder="Search"
                    :loading="loading"
                    color="grey lighten-2"
                    light
                    @input="onSearchInput" />
            </div>
            <div
                v-if="$userHasRole(['super_admin', 'admin'])"
                class="flex md2 xs12 mt-2 ml-3 custom-select">
                <v-autocomplete
                    v-model="currentAgencyId"
                    :items="agencies"
                    item-text="name"
                    item-value="id"
                    return-object
                    append-icon="arrow_drop_down"
                    light
                    color="grey lighten-2"
                    label="Agency"
                    placeholder="Select Agency"
                    required />
            </div>
        </template>

        <template #interface-heading>
            Onboarding
        </template>

        <styled-card>
            <template #heading>
                Onboarding Status
            </template>
            <template #action-buttons>
                <div class="grey--text showing-title my-3">
                    <span v-if="pagination.rowsPerPage <= pagination.totalItems">
                        Showing {{ (raw.meta.to - raw.meta.from) + 1 }} of {{ pagination.totalItems }} total accounts
                    </span>
                    <span v-else>
                        Showing {{ pagination.totalItems }} total accounts
                    </span>
                </div>
                <action-button
                    icon="refresh"
                    @click="resetFilters">
                    Reset Filters
                </action-button>

                <styled-tooltip>
                    <action-button
                        icon="download"
                        :disabled="!allDealersLoaded"
                        @click="exportCSV">
                        Export CSV
                    </action-button>
                    <template #content>
                        {{ !allDealersLoaded ? 'Please wait for onboarding data to load before exporting.' : 'This will export only the current page\'s results.' }}
                    </template>
                </styled-tooltip>
            </template>

            <styled-callout class="layout align-center ma-4">
                <div class="flex shrink mr-4">
                    <status-icon
                        value="error"
                        size="25" />
                </div>
                <div class="flex">
                    <h3>New Onboarding Notice!</h3>
                    <p style="font-size: 13px;">
                        We are leaving this page temporarily active for any accounts that are
                        still in onboarding from the old form and will be removing it in the
                        near future.  If you haven't transitioned to the new onboarding
                        system please begin using it as soon as possible!
                        <a
                            target="_blank"
                            href="https://support.buyerbridge.com/knowledge/how-to-use-the-onboarding-2.0-system-step-by-step-guide">
                            For more information check out our walk-through here</a>.
                    </p>
                </div>
                <div class="flex grow text-xs-center ml-4 mr-3">
                    <div class="layout column">
                        <styled-button
                            :to="{ name: 'account-new' }"
                            class="mb-2"
                            outline
                            small>
                            NEW ONBOARDING FORM
                        </styled-button>
                        <styled-button
                            :to="{ name: 'account-onboarding-status' }"
                            outline
                            small>
                            NEW ONBOARDING STATUS
                        </styled-button>
                    </div>
                </div>
            </styled-callout>

            <div class="layout justify-space-between row align-end px-4 pt-4">
                <div>
                    <span class="caption headline mb-2">SHOW</span>
                    <v-layout class="dealers-onboarding-checkbox grey--text">
                        <v-flex
                            v-for="item in statusOptions"
                            :key="item.value">
                            <v-list-tile-content>
                                <v-checkbox
                                    :key="item.value"
                                    v-model="selectedStatusOptions"
                                    :label="item.label"
                                    :value="item.value"
                                    class="ma-0 mr-4 py-0" />
                            </v-list-tile-content>
                        </v-flex>
                    </v-layout>
                </div>
            </div>

            <!--Table block-->
            <div class="dealers-onboarding-cards pa-4 gray-icons">
                <v-data-table
                    :headers="headers"
                    :items="dealers"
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
                            <h4>No results found <a @click="resetFilters">Click here to reset</a></h4>
                        </div>
                    </template>

                    <template slot="progress">
                        <loader />
                    </template>

                    <template
                        slot="items"
                        slot-scope="props">
                        <dealer-onboarding-overview
                            :dealer="props.item"
                            :class-name="(props.index % 2) ? 'row-odd' : ''"
                            root-component="tr"
                            @data-loaded="onOnboardingData"
                            @click="props.expanded = !props.expanded">
                            <template slot="before">
                                <td class="pa-4">
                                    <router-link :to="{ name: 'dealer', params: { dealer_id: props.item.id }}">
                                        {{ props.item.id }}
                                    </router-link>
                                </td>
                                <td class="pa-4">
                                    {{ props.item.created_at.date | localizeTimezone | moment("MM/DD/YY") }}
                                </td>
                                <td class="pa-4">
                                    <router-link :to="{ name: 'dealer', params: { dealer_id: props.item.id }}">
                                        {{ props.item.name }}
                                    </router-link>
                                </td>
                                <td class="pa-4">
                                    <span v-if="$userHasRole(['super_admin', 'admin'])">{{ props.item.agency && props.item.agency.name ? props.item.agency.name : null }}</span>
                                </td>
                                <td class="pa-4 text-uppercase">
                                    <dealer-products :dealer="props.item" />
                                </td>
                                <td class="pa-4 text-uppercase">
                                    {{ props.item.dealer_upgrades.length > 0 ? 'UPGRADE' : 'NEW' }}
                                </td>
                            </template>

                            <template
                                slot="status-groups"
                                slot-scope="statusGroupProps">
                                <td class="text-md-center">
                                    <status-indicator
                                        v-if="statusGroupProps.onboardingStatus"
                                        :show-tooltip="true"
                                        :status-keys="statusGroupProps.statusKeys"
                                        :onboarding-status="statusGroupProps.onboardingStatus">
                                        <template #empty>
                                            <span>|</span>
                                        </template>
                                    </status-indicator>
                                </td>
                            </template>

                            <template slot="after">
                                <td class="pa-4">
                                    {{ statusFromPlumbingState((props.item.dealer_upgrades.length > 0 ? props.item.dealer_upgrades[0].plumbing_request_state : props.item.plumbing_request_state)) }}
                                </td>
                            </template>
                        </dealer-onboarding-overview>
                    </template>
                    <template #expand="props">
                        <div
                            v-if="props.item.onboarding"
                            class="pa-4">
                            <dealer-onboarding-details :onboarding-data="props.item.onboarding" />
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
                    <v-flex class="sm1 xs12 shrink">
                        <v-select
                            v-model="pagination.rowsPerPage"
                            :items="[15,25,50,100]"
                            label="Rows"
                            dense
                            @change="onPaginationChange" />
                    </v-flex>
                </v-layout>
                <!--END pagination-->
            </div>
            <!--Table block-->
        </styled-card>
    </styled-interface>
</template>

<script>
import ActionButton from '../globals/ActionButton.vue';
import Loader from '../globals/Loader.vue';
import DealerOnboardingDetails from '../globals/DealerOnboardingDetails.vue';
import DealerOnboardingOverview from '../globals/DealerOnboardingOverview.vue';
import DealerProducts from '../globals/DealerProducts.vue';
import tableHeaders from './tableHeaders';
import exportToCsv from '../../helpers/exportToCsv';
import stagesByStatus from '../../helpers/stagesByStatus';
import OnboardingStatusTranslator from '../../helpers/onboardingStatusTranslator';
import StatusIndicator from '../globals/StatusIndicator.vue';
import StyledInterface from '../globals/StyledInterface.vue';
import StyledCard from '../globals/StyledCard.vue';
import StyledTooltip from '../globals/StyledTooltip';
import StyledCallout from '../globals/StyledCallout';
import StyledButton from '../globals/StyledButton';
import StatusIcon from '../globals/StatusIcon';
import { get } from 'lodash';

export default {
    name: 'OnboardingStatus',
    components: {
        ActionButton,
        DealerOnboardingDetails,
        DealerOnboardingOverview,
        DealerProducts,
        Loader,
        StatusIndicator,
        StyledTooltip,
        StyledInterface,
        StyledCard,
        StyledCallout,
        StyledButton,
        StatusIcon
    },
    title: 'Onboarding Status',
    data() {
        return {
            pagination: {
                sortBy: 'created_at',
                descending: true,
                rowsPerPage: 15,
                totalItems: 0
            },
            expand: false,
            currentDealer: null,
            search: '',
            raw: [],
            headers: tableHeaders,
            dealers: [],
            dealersExport: [],
            errors: [],
            loading: true,
            shouldRefreshInventory: false,
            user: window.getUser(),
            typingTimer: null,
            selectedStatusOptions: ['In Progress', 'Error'],
            statusOptions: [
                {
                    label: 'Not Completed',
                    value: 'In Progress'
                },
                {
                    label: 'Error',
                    value: 'Error'
                },
                {
                    label: 'Completed',
                    value: 'Completed'
                }
            ],
            agencies: [],
            currentAgencyId: null,
            loadingAgencies: true,
            allDealersLoaded: false,
            dealersLoaded: 0
        };
    },
    watch: {
        pagination() {
            this.getDealers();
        },
        selectedStatusOptions() {
            this.getDealers();
        },
        currentAgencyId() {
            this.getDealers();
        },
    },
    created() {


        if (this.$userHasRole(['super_admin', 'admin'])) {
            this.getAgencies();
        }
    },
    mounted() {
        this.$http.cancel();
    },
    methods: {
        getAgencies() {
            this.loadingAgencies = true;
            this.agencies = [];

            this.$apiRepository
                .getAgencies()
                .then(response => {
                    this.agencies = response.data.data;
                    this.loadingAgencies = false;
                });
        },
        onOnboardingData(data, dealerId) {

            // Find the dealers index from the original dealers array
            const dealerIndex = this.dealers.findIndex(dealer => dealer.id === dealerId);

            // If there's no index there's nothing to do
            if (dealerIndex === null) {
                return;
            }

            // Get the dealer from the index and append loaded onboarding data to them
            const dealer = this.dealers[dealerIndex];
            dealer.onboarding = data;
            this.$set(this.dealers, dealerIndex, dealer);

            // Increment the number of dealers loaded
            this.dealersLoaded++;

            // Once we've loaded all dealers set them to loaded
            if (this.dealersLoaded === this.dealers.length) {
                this.allDealersLoaded = true;
            }
        },
        onDealerSelection(dealer) {
            this.currentDealer = dealer;
            this.search = dealer.name;
            this.getDealers();
        },
        onSearchInput(search) {
            if (this.typingTimer) clearTimeout(this.typingTimer);

            this.typingTimer = setTimeout(() => {
                this.search = search;
                this.getDealers();
            }, 1000);
        },
        getDealers() {
            if (this.loading) {
                this.$http.cancel();
            }

            this.allDealersLoaded = false;
            this.dealersLoaded = 0;
            this.loading = true;
            this.dealers = [];

            this.$apiRepository
                .getDealersCurrentlyOnboarding(
                    this.selectedStatusOptions,
                    this.pagination,
                    this.search,
                    this.currentAgencyId
                )
                .then(response => {
                    this.dealers = response.data.data;
                    this.raw = response.data;
                    this.loading = false;

                    this.pagination.totalItems = this.raw.meta.total;
                })
                .catch(e => {
                    console.log('Error retrieving dealers', e);
                    this.loading = false;
                });
        },
        onPagination() {
            this.getDealers();
        },
        onPaginationChange() {
            this.getDealers();
        },
        refreshInventory() {
            this.getDealers();
        },
        gotoFirstPage() {
            this.pagination.page = 1;
            this.getDealers();
        },
        gotoLastPage() {
            this.pagination.page = this.raw.meta.last_page;
            this.getDealers();
        },
        resetFilters() {
            Object.assign(this.$data, this.$options.data.apply(this));
        },
        exportCSV() {
            // Clone to ensure the original list is intact
            this.dealersExport = [ ...this.dealers ];

            const statusKeys = stagesByStatus.map(stage => stage.statusKey);

            this.dealersExport = this.dealersExport.map(dealer => {

                this.statusTranslator = new OnboardingStatusTranslator(dealer.onboarding);

                const row = {
                    id: dealer.id,
                    created_at: this.$moment.utc(dealer.created_at.date).local().format('YYYY-MM-DD hh:mm:ss') || '',
                    dealer: get(dealer, 'name') || '',
                    type: dealer.dealer_upgrades.length ? 'UPGRADE' : 'NEW',
                    products: dealer.products.data.map(product => product.display_name).join(',')
                };

                if (this.$userHasRole(['super_admin', 'admin'])) {
                    row['reseller'] = get(dealer, 'agency.name') || '';
                }

                statusKeys.forEach(statusKey => {
                    const status = this.statusTranslator.getStatusDataForType([statusKey]);
                    if (status.status) {
                        row[statusKey] = this.statusTranslator.getLabelFromStatus(status.status);
                    } else {
                        row[statusKey] = '';
                    }
                });

                const requestState = (dealer.dealer_upgrades.length ? dealer.dealer_upgrades[0].plumbing_request_state : dealer.plumbing_request_state);

                row['overall_status'] = this.statusFromPlumbingState(requestState);

                return row;
            });

            exportToCsv(`onboarding_status_${new Date().getTime()}.csv`, this.dealersExport);
        },
        statusFromPlumbingState(requestState) {

            // Request state won't be populated if it hasn't been picked up yet
            if (!requestState) {
                return 'Queued';
            }

            // If the request state contains the plumbing_request_completed property it's done
            if (requestState.hasOwnProperty('plumbing_request_completed')) {
                return 'Complete';
            }

            // If any if the properties contain the word detecting
            if (Object.keys(requestState).some(state => state.includes('detecting'))) {
                return 'Needs Attention';
            }

            // If any if the properties contain the word fail
            if (Object.keys(requestState).some(state => state.includes('fail'))) {
                return 'Stalled';
            }

            // Otherwise let's consider them in progress
            return 'In Progress';
        }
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
