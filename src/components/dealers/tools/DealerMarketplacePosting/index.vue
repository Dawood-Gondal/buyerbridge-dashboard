<template>
    <styled-interface hide-toolbar>
        <template #interface-heading>
            Marketplace Listing Manager
        </template>

        <template v-if="!dealerHasMarketplace">
            <v-alert
                type="error"
                :value="true">
                This account needs a Facebook Marketplace product to use this tool
            </v-alert>
        </template>
        <template v-else>
            <marketplace-posting-tasks-slideout
                v-model="tasksSlideoutOpen"
                :current-task-number.sync="currentTaskIndex"
                :operation="selectedOperation"
                :sort-by="tasksPagination.sortBy"
                :descending="tasksPagination.descending"
                :dealer-id="currentDealerId" />


            <styled-callout
                v-if="$route.query.onboarding_complete"
                class="onboarding-complete layout align-center mb-5">
                <div class="flex shrink mr-3">
                    <status-icon
                        value="warning"
                        size="25" />
                </div>
                <div class="flex">
                    <h2>Marketplace Onboarding Complete!</h2>
                    <p>
                        Congratulations!  {{ currentDealer.name }} is ready to start posting inventory on Marketplace.
                    </p>
                    <p>
                        We suggest starting the process of learning how to post by reading the instructions below and
                        beginning the process by clicking "Start Posting".
                    </p>
                </div>
            </styled-callout>

            <styled-card class="mb-4">
                <template #heading>
                    Welcome to the Facebook Marketplace Posting tool
                </template>
                <template #action-buttons>
                    <!-- <action-button
                        icon="info"
                        @click="watchTutorialSlideoutOpen = true">
                        Info
                    </action-button> -->
                    <action-button
                        icon="tool"
                        @click="handleStartPosting">
                        Posting Helper
                    </action-button>
                </template>
                <!-- start instructions-of-usage  -->
                <marketplace-posting-welcome />
                <!--End instructions-of-usage  -->
                <div
                    v-if="loading"
                    class="text-xs-center py-5">
                    <loader />
                </div>
                <marketplace-posting-tasks-header
                    v-else-if="summaryData"
                    is-dealer-level
                    :value="summaryData"
                    class="mx-5"
                    @start-posting="handleStartPosting" />
                <pending-tasks-table
                    ref="pendingTasksTable"
                    @add-task="getIndexOfTask"
                    @update:pagination="tasksPagination = $event" />
                <marketplace-posting-tutorial-slideout
                    v-model="watchTutorialSlideoutOpen"
                    @start-posting="handleStartPosting" />
            </styled-card>
            <styled-card class="mb-4">
                <template #heading>
                    Active Listings
                </template>
                <!-- <template #action-buttons>
                    <action-button
                        icon="info">
                        Info
                    </action-button>
                </template> -->
                <div
                    class="">
                    <div
                        v-if="loading"
                        class="text-xs-center py-5">
                        <loader />
                    </div>
                    <active-listings-header
                        v-else
                        :value="summaryData" />
                    <active-listings-table
                        ref="activeListingsTable" />
                </div>
            </styled-card>
        </template>
    </styled-interface>
</template>

<script>
import StyledInterface from '@/components/globals/StyledInterface';
import StyledCard from '@/components/globals/StyledCard';
import ActionButton from '@/components/globals/ActionButton';
import MarketplacePostingTasksHeader from '@/components/globals/MarketplacePostingTasksHeader';
import Loader from '@/components/globals/Loader';
import MarketplacePostingTutorialSlideout from '@/components/globals/MarketplacePostingTutorialSlideout';
import MarketplacePostingTasksSlideout from '@/components/globals/MarketplacePostingTasksSlideout';
import MarketplacePostingWelcome from '@/components/globals/MarketplacePostingWelcome';
import ActiveListingsHeader from './ActiveListingsHeader';
import ActiveListingsTable from './ActiveListingsTable';
import PendingTasksTable from './PendingTasksTable';
import StyledCallout from '@/components/globals/StyledCallout';
import StatusIcon from '@/components/globals/StatusIcon';
import { mapGetters, mapState } from 'vuex';

export default {
    name: 'DealerMarketplacePosting',
    title: 'Facebook Marketplace Posting Tool',
    components: {
        StyledCallout,
        StatusIcon,
        ActionButton,
        PendingTasksTable,
        MarketplacePostingWelcome,
        ActiveListingsHeader,
        ActiveListingsTable,
        MarketplacePostingTasksHeader,
        StyledInterface,
        StyledCard,
        Loader,
        MarketplacePostingTutorialSlideout,
        MarketplacePostingTasksSlideout
    },
    data() {
        return {
            loading: false,
            error: null,
            watchTutorialSlideoutOpen: false,
            tasksSlideoutOpen: false,
            summaryData: null,
            selectedOperation: null,
            tasksPagination: {},
            currentTaskIndex: null
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer,
            currentDealerId: (state) => state.dealer.currentDealerId
        }),
        ...mapGetters([
            'dealerHasFeatures'
        ]),
        dealerHasMarketplace() {
            return this.dealerHasFeatures(['facebook_marketplace']);
        },
    },
    watch: {
        currentDealer() {
            this.loadSummaryData();
        },
        tasksSlideoutOpen(value, oldValue) {
            // When closed refresh everything
            if (value === false && oldValue === true) {
                this.loadSummaryData();

                // Unfortunately this is the only easy way to do this!
                this.$refs.pendingTasksTable.loadTasks();
                this.$refs.activeListingsTable.loadListings();
            }
        }
    },
    created() {
        this.loadSummaryData();
    },
    methods: {
        async loadSummaryData() {
            try {
                this.loading = true;
                this.error = null;
                const response = await this.$apiRepository.getDealerMarketplaceTasksSummary(this.currentDealerId);
                this.summaryData = response.data;
            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },
        handleStartPosting(value) {
            this.currentTaskIndex = 1;
            this.selectedOperation = value?.operation || null;
            this.tasksSlideoutOpen = true;
        },
        getIndexOfTask(index) {
            this.handleStartPosting();
            this.currentTaskIndex = index;
        }
    },
};
</script>

<style lang="scss" scoped>
.onboarding-complete {
    background-color: $white;
}
</style>