<template>
    <styled-interface class="dealer-dashboard">
        <template #interface-toolbar>
            <dealer-picker-global class="flex md3 xs12 mr-5" />
        </template>

        <template
            v-if="!loading"
            #interface-heading>
            Dealers
        </template>

        <template
            v-if="!loading"
            #interface-heading-actions>
            <action-button
                v-if="dealerHasChatbotFeature"
                icon="chat"
                @click="chatbotDialogActive = true">
                Chatbot
            </action-button>

            <styled-menu v-if="userIsAdmin">
                <template #activator="{ on }">
                    <action-button
                        icon="admin"
                        class="ml-3"
                        v-on="on">
                        Admin
                    </action-button>
                </template>
                <router-link :to="`/dealers/${currentDealer.id}/edit`">
                    Edit Dealer
                </router-link>
                <a
                    href="#"
                    @click.prevent="commentsDialogActive = true">
                    Comments
                </a>
            </styled-menu>

            <styled-menu v-if="!userIsClient">
                <template #activator="{ on }">
                    <action-button
                        icon="mail"
                        class="ml-3"
                        v-on="on">
                        Resend
                    </action-button>
                </template>

                <template v-if="!dealerUsingEventFlow">
                    <button
                        :disabled="!currentDealer.site_provider || !currentDealer.tag_manager_container_id"
                        @click="resendSiteProviderDialogActive = true">
                        Resend Site Provider Request
                        <span
                            v-if="!currentDealer.site_provider">
                            Disabled until provider is defined
                        </span>
                        <span
                            v-else-if="!dealerIsUsingGtm">
                            Disabled until GTM is created
                        </span>
                    </button>
                </template>

                <template v-if="dealerUsingEventFlow">
                    <button
                        @click="resendEventFlowDialogActive = true">
                        Resend Site Provider Request
                    </button>
                </template>

                <button
                    :disabled="!feedProvider"
                    @click="resendFeedProviderDialogActive = true">
                    Resend Feed Provider Request
                    <span
                        v-if="!feedProvider">
                        Disabled until provider is defined
                    </span>
                </button>
            </styled-menu>

            <action-button
                v-if="!userIsClient"
                icon="support"
                class="ml-3"
                @click="onClickOpenTicket">
                New Ticket
            </action-button>

            <action-button
                v-if="dealerInFacebookDpoJurisdiction"
                icon="contract-legal"
                class="ml-3"
                @click="legalAgreementsDialogActive = true">
                Agreements
            </action-button>

            <action-button
                icon="refresh"
                class="ml-3"
                @click="refresh">
                Refresh
            </action-button>

            <action-button
                v-if="!userIsClient"
                icon="subscribe"
                class="ml-3"
                @click="manageSubscriptionDialogActive = true">
                Subscription
            </action-button>

            <!--<action-button
                v-if="userIsAdmin"
                icon="subscribe"
                class="ml-3"
                @click="manageAnalyticsDialogActive = true">
                Analytics
            </action-button>-->

            <action-button
                v-if="!userIsClient"
                icon="cog"
                class="ml-3"
                @click="settingsDialogActive = true">
                Settings
            </action-button>

            <comments-dialog
                v-if="currentDealer && !userIsClient"
                v-model="commentsDialogActive"
                :dealer="currentDealer" />

            <resend-feed-provider-dialog
                v-if="currentDealer && feedProvider && !userIsClient"
                v-model="resendFeedProviderDialogActive"
                :feed-provider="feedProvider"
                :dealer="currentDealer" />

            <resend-site-provider-dialog
                v-if="currentDealer && currentDealer.site_provider && !userIsClient"
                v-model="resendSiteProviderDialogActive"
                :site-provider="currentDealer.site_provider"
                :dealer="currentDealer" />

            <resend-event-flow-dialog
                v-if="currentDealer && currentDealer.site_provider && !userIsClient"
                v-model="resendEventFlowDialogActive"
                :site-provider="currentDealer.site_provider"
                :dealer="currentDealer" />

            <manage-subscription-dialog
                v-if="currentDealer && !userIsClient"
                v-model="manageSubscriptionDialogActive"
                :dealer="currentDealer" />

            <legal-agreements-dialog
                v-if="currentDealer"
                v-model="legalAgreementsDialogActive"
                :dealer="currentDealer" />

            <chatbot-dialog
                v-if="dealerHasChatbotFeature"
                v-model="chatbotDialogActive" />

            <settings-dialog
                v-model="settingsDialogActive" />
        </template>

        <div
            v-if="loading"
            class="ma-5">
            <loader />
        </div>

        <!--End Head block-->
        <div
            v-if="!loading"
            class="layout wrap">
            <!-- Note that this is a failsafe for custom products and shouln't show up to many
             users - any who see it should understand they're on an unsupported product -->
            <styled-callout
                v-if="$route.query.onboarding_complete"
                class="layout align-center ma-3"
                style="background-color: white;">
                <div class="flex shrink mr-3">
                    <status-icon
                        value="warning"
                        size="25" />
                </div>
                <div class="flex">
                    <h2>Onboarding Complete!</h2>
                    <p>
                        Congratulations!  Onboarding for {{ currentDealer.name }} is now
                        complete!
                    </p>
                </div>
            </styled-callout>

            <styled-callout
                v-if="!dealerProducts.length"
                class="layout align-center ma-3"
                style="background-color: white;">
                <div class="flex shrink mr-3">
                    <status-icon
                        value="warning"
                        size="25" />
                </div>
                <div>
                    <p>
                        You need to finish setting up your products
                        to get the most out of BuyerBridge &mdash;
                        or to make it do anything, really!  Click
                        "Setup Products" to get rolling!
                    </p>
                </div>
                <div class="flex grow text-xs-right ml-3">
                    <styled-button
                        :to="{
                            name: 'dealer-product-selection'
                        }">
                        SETUP PRODUCTS
                    </styled-button>
                </div>
            </styled-callout>

            <v-alert
                :value="!!$route.query.product_selection_reroute"
                type="error"
                class="ma-3 flex xs12">
                The product selection screen isn't available to accounts that
                already have products.  Please use the "Subscription" options
                on this page to manage this account's products.
            </v-alert>

            <limited-data-usage-alert
                class="ma-3"
                @click="legalAgreementsDialogActive = true" />

            <onboarding-card-v2
                v-if="!userIsClient"
                class="flex xs12"
                :dealer="currentDealer" />

            <div class="flex md4 xs12 pa-3">
                <styled-card class="full-height">
                    <template #heading>
                        Highlights
                    </template>
                    <highlights-card
                        class="pa-4"
                        :dealer="currentDealer" />
                </styled-card>
            </div>

            <div class="flex md8 xs12 pa-3">
                <styled-card class="full-height">
                    <template #heading>
                        Status
                    </template>
                    <onboarding-card
                        v-if="currentDealer.plumbing_request_state"
                        :dealer="currentDealer"
                        class="mt-3" />
                    <manage-dealer-page
                        :dealer="currentDealer"
                        class="pa-4 ma-2" />
                </styled-card>
            </div>

            <products-card
                v-if="!userIsClient && dealerProducts.length"
                class="flex xs12 ma-3"
                @show-subscription="manageSubscriptionDialogActive = true" />

            <styled-card
                v-if="!userIsClient"
                class="flex xs12 ma-3">
                <template #heading>
                    Vehicle Data Sources
                </template>
                <vehicle-data-source-card
                    class="pa-4"
                    :dealer="currentDealer" />
            </styled-card>


            <styled-card class="flex xs12 ma-3">
                <template #heading>
                    Dealer Info
                </template>
                <dealer-card
                    class="pa-5"
                    :dealer="currentDealer" />
            </styled-card>

            <event-flow-card
                class="flex xs12 ma-3"
                :dealer="currentDealer" />

            <quick-links-card
                v-if="$dealerHasAdProduct(currentDealer) && !userIsClient"
                class="flex xs12 ma-3"
                :dealer="currentDealer" />

            <call-tracking-card
                v-if="($dealerHasAdProduct(currentDealer) && ['US', 'CA'].includes(currentDealer.country_code)) && !userIsClient"
                class="flex xs12 ma-3" />



            <div
                v-if="!userIsClient"
                class="flex xs12 md6 pa-3">
                <contacts-card
                    :dealer="currentDealer"
                    class="full-height"
                    @updated="$store.dispatch('updateCurrentDealer')" />
            </div>

            <div
                v-if="!userIsClient"
                class="flex xs12 md6 pa-3">
                <styled-card full-height>
                    <template #heading>
                        Lead Destinations
                    </template>
                    <manage-dealer-lead-destinations
                        :dealer="currentDealer"
                        class="layout column fill-height justify-space-between"
                        @updated="$store.dispatch('updateCurrentDealer')">
                        <template #actions="{ openAddDestinationDialog }">
                            <v-flex shrink>
                                <v-btn
                                    large
                                    depressed
                                    color="gray"
                                    class="text-none text--secondary font-weight-normal my-0"
                                    block
                                    @click="openAddDestinationDialog">
                                    <v-icon
                                        color="blue"
                                        class="mr-2">
                                        add_circle_outline
                                    </v-icon>
                                    Add Lead Destination
                                </v-btn>
                            </v-flex>
                        </template>
                        <template #no-destinations>
                            <v-flex class="py-4 px-5">
                                <p class="text-xs-center mt-4 mb-5">
                                    No lead destinations configured
                                </p>
                            </v-flex>
                        </template>
                    </manage-dealer-lead-destinations>
                </styled-card>
            </div>
        </div>
    </styled-interface>
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import LimitedDataUsageAlert from '../globals/DealerLimitedDataUsageAlert';
import StyledCallout from '../globals/StyledCallout';
import StatusIcon from '../globals/StatusIcon';
import StyledMenu from '../globals/StyledMenu';
import ActionButton from '../globals/ActionButton';
import ManageDealerLeadDestinations from '../globals/ManageDealerLeadDestinations';
import DealerCard from './DealerID/DealerCard';
import CommentsDialog from './DealerID/CommentsDialog';
import ProductsCard from './DealerID/ProductsCard';
import OnboardingCard from './DealerID/OnboardingCard';
import DealerPickerGlobal from '../globals/DealerPickerGlobal';
import StyledInterface from '../globals/StyledInterface';
import StyledCard from '../globals/StyledCard';
import StyledButton from '../globals/StyledButton';
import ManageDealerPage from '../globals/ManageDealerPage';
import HighlightsCard from './DealerID/HighlightsCard';
import CallTrackingCard from './DealerID/CallTrackingCard';
import Loader from '../globals/Loader';
import LegalAgreementsDialog from '../globals/DealerLegalAgreementsDialog';
import ResendFeedProviderDialog from './DealerID/ResendFeedProviderDialog';
import ResendSiteProviderDialog from './DealerID/ResendSiteProviderDialog';
import ResendEventFlowDialog from './DealerID/ResendEventFlowDialog';
import ManageSubscriptionDialog from './DealerID/ManageSubscriptionDialog';
import { get } from 'lodash';
import { TOGGLE_NEW_TICKET_DIALOG } from '@/store/mutation-types';
import EventFlowCard from './DealerID/EventFlowCard';

export default {
    name: 'DealerId',
    components: {
        EventFlowCard,
        StyledCallout,
        StatusIcon,
        ActionButton,
        DealerCard,
        CommentsDialog,
        ProductsCard,
        DealerPickerGlobal,
        OnboardingCard,
        ManageDealerPage,
        HighlightsCard,
        Loader,
        LegalAgreementsDialog,
        LimitedDataUsageAlert,
        CallTrackingCard,
        ResendFeedProviderDialog,
        ResendSiteProviderDialog,
        ResendEventFlowDialog,
        ManageSubscriptionDialog,
        StyledInterface,
        StyledCard,
        StyledMenu,
        StyledButton,
        ManageDealerLeadDestinations
    },
    data() {
        return {
            loading: false,
            commentsDialogActive: false,
            resendEmailsDialogActive: false,
            resendFeedProviderDialogActive: false,
            resendSiteProviderDialogActive: false,
            resendEventFlowDialogActive: false,
            legalAgreementsDialogActive: false,
            settingsDialogActive: false,
            manageSubscriptionDialogActive: false,
            chatbotDialogActive: false,
            rdiList: [],
        };
    },
    computed: {
        ...mapState({
            currentDealerId: (state) => state.dealer.currentDealerId,
            currentDealer: (state) => state.dealer.currentDealer
        }),
        ...mapGetters([
            'dealerProducts',
            'dealerHasFeatures',
            'userIsClient',
            'userIsAdmin',
            'dealerInFacebookDpoJurisdiction',
            'dealerUsingEventFlow',
            'dealerIsUsingGtm'
        ]),
        dealerHasChatbotFeature() {
            return this.dealerHasFeatures(['chatbot']);
        },
        feedProvider() {
            // Get all data sources
            const dataSources = get(this.currentDealer, 'vehicle_data_sources.data', null);

            if (!dataSources) {
                return null;
            }

            // Filter out Marketcheck (website inventory)
            const feedProviders = dataSources.filter(dataSource => {
                return (dataSource.id !== 65);
            });

            if (!feedProviders.length) {
                return null;
            }

            return feedProviders[0];
        }
    },
    watch: {
        currentDealer() {
            this.$title = `Dealer - ${this.currentDealer.name}`;
        }
    },
    created() {
        this.init();
    },
    activated() {
        this.$title = `Dealer - ${this.currentDealer.name}`;

        // If the component was cached refresh the dealer
        // if the user is reentering following an onboarding
        if (this.$route.query.onboarding_exit) {
            this.$store.dispatch('updateCurrentDealer');
        }
    },
    methods: {
        async init() {
            this.loading = true;
            // If we're entering through an onboarding exit ensure we have a fresh
            // dealer object
            if (this.$route.query.onboarding_exit) {
                this.$store.dispatch('updateCurrentDealer');
            } else {
                await this.$store.dispatch('waitForDealerLoaded');
            }
            this.loading = false;
        },
        onClickOpenTicket() {
            this.$store.commit(TOGGLE_NEW_TICKET_DIALOG, true);
        },
        async refresh() {
            this.loading = true;
            await this.$store.dispatch('updateCurrentDealer');
            this.loading = false;
        },
        openCorrectDialog() {
            if (this.dealerUsingEventFlow) {
                this.resendEventFlowDialogActive = true;
            } else {
                this.resendSiteProviderDialogActive = true;
            }
        }
    }
};
</script>

<style lang="scss" scoped>

.v-menu__content, .v-card {
    -webkit-box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.2) !important;
    box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.2) !important;
    border-radius: 0px !important;
}

.v-menu__content .v-list {
    background-color: #50565b !important;
    color: white !important;
    .v-list__tile__sub-title {
        color: rgba(white, 0.3);
        font-style: italic;
    }
}
</style>

<style lang="scss">

.dealer-dashboard {
    .interface-body {
        padding: 0 1rem 2rem !important;
    }
}


</style>
