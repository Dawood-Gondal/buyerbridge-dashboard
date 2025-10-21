<template>
    <styled-interface>
        <template #interface-heading>
            Marketplace Listing Manager
        </template>
        <marketplace-posting-tasks-slideout
            v-model="tasksSlideoutOpen"
            :operation="selectedOperation"
            :agency-id="currentAgency.id"
            :dealer-id="selectedDealerId" />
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
                    @click="tasksSlideoutOpen = true">
                    Posting Helper
                </action-button>
            </template>
            <!-- start instructions-of-usage  -->
            <marketplace-posting-welcome
                @start-posting="tasksSlideoutOpen = true" />
            <!--End instructions-of-usage  -->
            <v-alert
                type="error"
                class="ma-5"
                :value="error">
                {{ error }}
            </v-alert>
            <div
                v-if="loading"
                class="text-xs-center py-5">
                <loader />
            </div>
            <template v-else-if="summaryData">
                <marketplace-posting-tasks-header
                    :value="summaryData"
                    class="mx-5"
                    @start-posting="handleStartPosting" />
                <pending-tasks-table
                    :value="summaryData"
                    @start-posting="handleStartPosting" />
            </template>
            <marketplace-posting-tutorial-slideout
                v-model="watchTutorialSlideoutOpen" />
        </styled-card>
    </styled-interface>
</template>

<script>
import StyledInterface from '@/components/globals/StyledInterface';
import StyledCard from '@/components/globals/StyledCard';
import ActionButton from '@/components/globals/ActionButton';
import PendingTasksTable from './PendingTasksTable';
import MarketplacePostingWelcome from '@/components/globals/MarketplacePostingWelcome';
import MarketplacePostingTasksHeader from '@/components/globals/MarketplacePostingTasksHeader';
import Loader from '@/components/globals/Loader';
import MarketplacePostingTutorialSlideout from '@/components/globals/MarketplacePostingTutorialSlideout';
import MarketplacePostingTasksSlideout from '@/components/globals/MarketplacePostingTasksSlideout';
import { mapState } from 'vuex';

export default {
    name: 'FacebookMarketplace',
    title: 'Facebook Marketplace',
    components: {
        ActionButton,
        PendingTasksTable,
        MarketplacePostingWelcome,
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
            selectedDealerId: null,
        };
    },
    computed: {
        ...mapState({
            currentAgency: (state) => state.agency.currentAgency
        })
    },
    watch: {
        currentAgencyId() {
            this.loadData();
        }
    },
    created() {
        this.loadData();
    },
    methods: {
        handleStartPosting(value) {
            this.selectedDealerId = value?.dealerId || null;
            this.selectedOperation = value?.operation || null;
            this.tasksSlideoutOpen = true;
        },
        async loadData() {
            try {
                this.loading = true;
                this.error = null;

                const response = await this.$http.get(`/agencies/${this.currentAgency.id}/facebook-marketplace-tasks/summary`);
                this.summaryData = response.data;

            } catch (error) {
                console.error('Error retrieving summary data:', error.response || error);
                this.error = 'There was an error retrieving data.  Please try again or contact support.';
            } finally {
                this.loading = false;
            }
        },
        scrollToTop() {
            this.$scrollTo(
                this.$refs.scrollTarget,
                500,
                {
                    offset: -150
                }
            );
        },
    },
};
</script>

<style lang="scss">

.watch-more-btn {
  justify-content: center;
  align-items: center;
  text-decoration: none;
  i.play-icon {
    width: 40px;
    height: 40px;
    border: 2px solid #00a2ea;
    border-radius: 6px;
  }
}

.watch-more-text {
  font-size: 16px;
  color: #00a2ea;
  font-weight: 600;
  background-color: "red";
}

.intructions-description {
  font-size: 16px;
  font-weight: 400;
  line-height: 25px;
  color: #4a4a4a;
}

.instruction-step {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #00a2ea;
  margin-bottom: 20px;
  color: white;
  p {
    padding: 5px;
    text-align: center;
    font-size: 21px;
    font-weight: 800;
  }
}
</style>
