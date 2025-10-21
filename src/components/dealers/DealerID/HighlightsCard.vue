<template>
    <v-layout class="column align-center justify-space-evenly">
        <div class="text-xs-center py-3">
            <h3 class="text-uppercase font-weight-regular text--secondary">
                Total Inventory Feed
            </h3>
            <p class="mb-0">
                <router-link
                    :to="{ name: 'inventory', query: { dealerId: dealer.id } }"
                    class="display-3 text-decoration-none font-weight-medium-bold">
                    {{ dealer.vehicles_count }}
                </router-link>
            </p>
            <p v-if="dealer.vehicle_data_last_processed">
                Updated: {{ dealer.vehicle_data_last_processed.date | localizeTimezone | moment('MM/DD/YY @ h:mma') }}
            </p>
            <p v-else>
                Inventory processing pending
            </p>
        </div>
        <div class="text-xs-center py-3">
            <h3 class="text-uppercase font-weight-regular text--secondary">
                Leads Last 30 Days
            </h3>
            <template v-if="dealerHasAdProduct && !dealerFacebookAdAccount">
                <h3 class="mb-3 mt-2 text-uppercase">
                    No ad account setup
                </h3>
            </template>
            <template v-else-if="dealerHasAdProduct">
                <div
                    v-if="loading"
                    class="text-xs-center py-3">
                    <v-progress-circular
                        size="30"
                        color="primary"
                        indeterminate />
                </div>
                <template v-else>
                    <p class="mb-0">
                        <router-link
                            :to="{
                                name: totalLeadsRoute
                            }"
                            class="display-3 text-decoration-none font-weight-medium-bold">
                            {{ totalLeads }}
                        </router-link>
                    </p>
                </template>
            </template>
            <template v-else>
                <upgrade-button :dealer="dealer">
                    Upgrade to see leads
                </upgrade-button>
            </template>
            <p>Updated: {{ new Date() | moment('MM/DD/YY @ h:mma') }}</p>
        </div>
    </v-layout>
</template>

<script>
import moment from 'moment';
import UpgradeButton from '../../globals/UpgradeButton';
import InsightsApiRepository from '../../../insights-api-repository';
import { mapGetters } from 'vuex';

export default {
    components: {
        UpgradeButton
    },
    props: {
        dealer: {
            type: Object,
            required: true
        },
    },
    data() {
        return {
            loadingLeads: true,
            totalStoredLeads: null,
            accountInsights: null,
            loading: true
        };
    },
    computed: {
        ...mapGetters([
            'dealerHasAdProduct',
            'dealerFacebookAdAccount'
        ]),
        totalLeads() {
            return this.accountInsights?.leads?.formatted || this.totalStoredLeads;
        },
        totalLeadsRoute() {
            if (this.accountInsights?.leads?.formatted) {
                return 'reports-facebook-advertising';
            }
            return 'leads-all';
        }
    },
    created() {
        this.insightsApiRepository = new InsightsApiRepository();

        this.init();
    },
    methods: {
        async init() {

            await this.$store.dispatch('waitForDealerLoaded');

            if (!this.dealerHasAdProduct || !this.dealerFacebookAdAccount) {
                return;
            }

            this.loading = true;
            await Promise.all([
                this.getLeads(),
                this.getAccountInsights()
            ]);
            this.loading = false;
        },
        async getLeads() {
            this.loadingLeads = true;

            try {

                const params = [
                    moment.utc().subtract(30, 'days').format('YYYY-MM-DD hh:mm:ss'),
                    moment.utc().format('YYYY-MM-DD hh:mm:ss'),
                    null,
                    null,
                    this.dealer.id
                ];

                const response = await this.$apiRepository.getLeads(...params);
                this.leads = response.data.data;
                this.totalStoredLeads = response.data.meta.total;
            } catch (error) {
                console.log('Error retrieving leads:', error);
            } finally {
                this.loadingLeads = false;
            }
        },
        async getAccountInsights() {
            try {
                const config = {
                    dealerId: this.dealer.id,
                    campaigns: [],
                    startDate: moment().subtract(31, 'days').format('YYYY-MM-DD'),
                    endDate: moment().subtract(1, 'day').format('YYYY-MM-DD'),
                    level: 'account',
                    increment: null,
                    attributionWindows: [
                        '1d_view',
                        '1d_click',
                        '7d_view',
                        '7d_click',
                        '28d_view',
                        '28d_click'
                    ]
                };

                const insights = await this.insightsApiRepository.getDealerInsights(config);
                this.accountInsights = insights[0] || null;
            } catch (error) {
                console.error('Error retrieving insights', error.response || error);
            }
        },
    }
};
</script>
