<template>
    <div>
        <styled-slideout
            :value="value"
            :width="700"
            @input="handleSlideoutToggle">
            <resend-feed-provider
                v-if="dealer && resendFeedprovider && !userIsClient"
                v-model="resendFeedProviderActive"
                :feed-provider="resendFeedprovider"
                :dealer="dealer" />
            <new-tag-manager-provider-request-slideout
                v-model="showNewTagManagerDialog" />
            <div class="pa-4">
                <div
                    v-if="currentStage == STAGE_INITIAL">
                    <h2>Inventory Data Source</h2>
                    <div
                        v-if="dataReverted === 'success'"
                        class="mt-3 result-warning pa-4">
                        <h2>Data Source Reverted</h2>
                        <div class="layout">
                            <div class="flex mr-3 xs9">
                                <p>
                                    Your new data source failed to process but we were
                                    able to successfully revert your inventory.  Please
                                    try again or contact support for contined assistance.
                                </p>
                            </div>
                            <div class="flex xs3">
                                <styled-button
                                    class="grow"
                                    @click="handleContactSupportClick">
                                    Contact Support
                                </styled-button>
                            </div>
                        </div>
                    </div>
                    <div
                        v-if="dataReverted === 'fail'"
                        class="mt-3 result-warning pa-4">
                        <h2>Processing Failure</h2>
                        <div class="layout">
                            <div class="flex mr-3 xs8">
                                <p>
                                    Processing the new RDI has failed and we were unable
                                    to restore your original data source resulting in no
                                    vehicles being available.  This will cause all
                                    inventory-related functions in BuyerBridge to stop working.
                                    Please contact support to resolve this issue ASAP.
                                </p>
                            </div>
                            <div class="flex xs4">
                                <styled-button
                                    class="grow"
                                    @click="handleContactSupportClick">
                                    Contact Support
                                </styled-button>
                            </div>
                        </div>
                    </div>
                    <div
                        v-for="(rdiItem, ind) in dataSources"
                        :key="ind"
                        class="layout feed-container pl-4 pr-4 pb-4 mt-4 mb-4">
                        <div class="flex xs12">
                            <div class="layout">
                                <v-toolbar class="title-toolbar mt-4 mb-2">
                                    <v-toolbar-title class="light-blue--text title-block">
                                        <template>
                                            DealerOn({{ rdiItem.rdiId }})
                                        </template>
                                    </v-toolbar-title>
                                    <v-spacer />
                                    <v-toolbar-items>
                                        <div class="btn-box mb-0 ml-3">
                                            <action-button
                                                class="mx-2"
                                                icon="mail"
                                                @click="onResend(rdiItem)">
                                                resend
                                            </action-button>
                                            <action-button
                                                class="mx-2"
                                                icon="download"
                                                :loading="loadingDownload"
                                                @click="onDownload(rdiItem)">
                                                download
                                            </action-button>
                                        </div>
                                    </v-toolbar-items>
                                </v-toolbar>
                            </div>
                            <div class="layout">
                                <div class="flex xs4">
                                    <data-field>
                                        <template #label>
                                            Provider
                                        </template>
                                        {{ rdiItem.feedProvider }}
                                    </data-field>
                                </div>
                                <div class="flex xs4">
                                    <data-field>
                                        <template #label>
                                            Remote ID
                                        </template>
                                        {{ rdiItem.rdiId }}
                                    </data-field>
                                </div>
                                <div class="flex xs4">
                                    <data-field>
                                        <template #label>
                                            Status
                                        </template>
                                        <div v-if="rdiItem.isActive">
                                            <status-icon
                                                value="success"
                                                size="15" />

                                            <span style="padding-left:10px;">Active</span>
                                        </div>
                                        <div v-else>
                                            <status-icon
                                                value="warning"
                                                color="#D0021B"
                                                size="15" />
                                            <span style="padding-left:10px;">InActive</span>
                                        </div>
                                    </data-field>
                                </div>
                            </div>
                            <div class="layout pt-4">
                                <div class="flex xs4">
                                    <data-field>
                                        <template #label>
                                            VIN Decoding
                                        </template>
                                        {{ rdiItem.vin_decode }}
                                    </data-field>
                                </div>
                                <div class="flex xs4">
                                    <data-field>
                                        <template #label>
                                            Normalized
                                        </template>
                                        {{ rdiItem.normalized }}
                                    </data-field>
                                </div>
                                <div class="flex xs4">
                                    <data-field>
                                        <template #label>
                                            Last Processed
                                        </template>
                                        {{ rdiItem.lastProcessed }}
                                    </data-field>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="text-xs-center">
                        <styled-button
                            @click="gotoDefaultStage()">
                            Change Provider
                        </styled-button>
                    </div>
                </div>
                <div
                    v-if="currentStage == STAGE_DEFAULT"
                    class="text-xs-center">
                    <h2>Inventory Provider Change Disclaimer</h2>
                    <p class="pt-4">
                        Changing an inventory provider involves a few steps to ensure BuyerBridge can<br>
                        continue to function after the change occurs.  During this process you will need<br>
                        to verify that the new provider is correctly providing inventory which will<br>
                        require validating a sample of individual vehicles.
                    </p>
                    <p class="mb-4 pt-4">
                        Are you ready to continue with these steps?
                    </p>
                    <styled-button
                        @click="currentStage = STAGE_FEED_TYPE">
                        I'm Ready!  Continue!
                    </styled-button>
                </div>

                <div
                    v-if="currentStage == STAGE_FEED_TYPE"
                    class="text-xs-center">
                    <h2>How Would You Like to Retrieve Inventory?</h2>
                    <p>
                        Choose the type of inventory you want to change to below:
                    </p>
                    <v-radio-group
                        v-model="useInventoryType"
                        :rules="requiredRules"
                        class="styled-radio mb-3">
                        <v-radio
                            label="Use Website Inventory"
                            value="website"
                            color="primary"
                            class="mb-0" />
                        <p style="padding-left:32px;">
                            Our automagick scraper will download inventory from your website on a regular basis.
                            You will have the option to verify data and prices during onboarding and can change to
                            feed inventory at a later date if you change your mind.
                        </p>
                        <v-radio
                            label="Use Feed Inventory"
                            value="no"
                            color="primary" />
                        <p style="padding-left:32px;">
                            Feed inventory will require you to work with DU Auto Group's data provider to export
                            inventory to BuyerBridge. Feed data can sometimes be more reliable than the scraper
                            but can take while to obtain. You should use this option if you know you want feed
                            inventory.
                        </p>
                    </v-radio-group>
                    <p class="mb-4 pt-4">
                        Are you ready to continue with these steps?
                    </p>
                    <styled-button
                        :disabled="useInventoryType === ''"
                        @click="checkInventoryType">
                        Continue
                    </styled-button>
                </div>

                <div v-if="currentStage == STAGE_FEED_PROVIDER">
                    <h2>Change Feed Provider</h2>
                    <p>
                        To begin the change process, please select
                        the new feed provider for DU Auto Group below.
                    </p>

                    <div class="layout">
                        <v-autocomplete
                            v-model="feedProvider"
                            :items="feedProviders"
                            item-text="name"
                            return-object
                            :loading="loadingFeedProviders"
                            class="styled-field flex xs12 md6 mb-2"
                            label="Select New Provider" />
                    </div>
                    <a
                        href="#"
                        class="mb-4 d-block"
                        @click.prevent="showNewTagManagerDialog = true">
                        Don’t see your provider?  Click here to open a request.
                    </a>

                    <div v-if="feedProvider && feedProvider.id && !loadingFeedProviders">
                        <p class="mb-0">
                            Do you know the provider's ID for DU Auto Group?
                        </p>

                        <v-radio-group
                            v-model="tagHasBeenMoved"
                            :rules="requiredRules"
                            class="styled-radio mb-3 mt-4"
                            row>
                            <v-radio
                                label="Yes, I have ID"
                                value="yes"
                                color="primary"
                                class="mb-0" />
                            <v-radio
                                :label="`No, I need to get it from ${feedProvider.name}`"
                                value="no"
                                color="primary" />
                        </v-radio-group>


                        <!-- @todo Ben, place the site provider install content, etc here
                        based on the selection above -->
                        <div v-if="feedProvider && tagHasBeenMoved == 'no'">
                            <div>
                                <p class="mb-4">
                                    Use the example messaging below to obtain approval from {{ dealer.name }} and<br>
                                    have {{ feedProvider.name }} export inventory to BuyerBridge.
                                </p>
                                <feed-provider-install-content
                                    :dealer="dealer"
                                    :feed-provider="feedProvider" />
                            </div>
                            <div
                                class="text-xs-center">
                                <styled-button
                                    @click="tagHasBeenMoved='yes'">
                                    Enter Remote ID
                                </styled-button>
                            </div>
                        </div>
                        <div v-if="feedProvider && tagHasBeenMoved == 'yes'">
                            <v-text-field
                                v-model="remoteIDs"
                                label="Enter CSV ID String"
                                type="string"
                                class="styled-field styled-field-small has-icon mb-2"
                                flat
                                hide-details
                                small
                                multiple
                                clearable
                                dense />
                            <a
                                href="#"
                                class="mb-4 d-block">
                                Using type: CSV ID String
                            </a>
                            <styled-button
                                class="mb-4"
                                light
                                @click="validRemoteIDs">
                                Validate ID
                            </styled-button>
                            <styled-callout
                                v-if="idChecked === 'success'"
                                class="layout align-center mb-4">
                                <div class="flex shrink mr-3">
                                    <status-icon
                                        value="success"
                                        size="25" />
                                </div>
                                <div class="flex">
                                    <p>
                                        ID String Successfully Found in {{ feedProvider.name }}'s Feed!
                                        We'll begin processing as soon as you click continue below.
                                    </p>
                                </div>
                            </styled-callout>

                            <styled-callout
                                v-if="idChecked === 'fail'"
                                class="align-center mb-4">
                                <div class="layout">
                                    <div class="flex shrink mr-3">
                                        <status-icon
                                            value="warning"
                                            color="#D0021B"
                                            size="25" />
                                    </div>
                                    <div class="flex">
                                        <p><strong>This ID could not be found in the feed file</strong></p>
                                    </div>
                                </div>
                                <div class="layout">
                                    <div class="flex ml-4 pl-3">
                                        <p>
                                            This might just mean that it's not been updated yet as most "CSV ID String"
                                            providers only upload to us daily. If you think you're seeing this in error
                                            you can override this and process it anyways. Otherwise, please enter
                                            notification emails below and we will email you once the inventory has
                                            been processed so you can complete onboarding.
                                        </p>
                                    </div>
                                </div>
                                <div class="layout mt-3">
                                    <div class="flex shrink ml-4 pl-3">
                                        <status-icon
                                            value="success"
                                            color="#00A2EA"
                                            size="20" />
                                    </div>
                                    <div class="flex pl-2">
                                        <p>I'm certain it's there, process anyways</p>
                                    </div>
                                </div>
                            </styled-callout>


                            <styled-callout
                                class="align-center mb-4">
                                <div class="layout">
                                    <div class="flex shrink mr-3">
                                        <status-icon
                                            value="warning"
                                            color="#D0021B"
                                            size="25" />
                                    </div>
                                    <div class="flex">
                                        <p><strong>Warning</strong></p>
                                    </div>
                                </div>
                                <div class="layout">
                                    <div class="flex ml-4 pl-3">
                                        <p>
                                            Once you’ve changed your provider there will be
                                            additional steps to verify that inventory is connected
                                            correctly. During this process you will need to validate
                                            a sample of individual vehicles.
                                        </p>
                                    </div>
                                </div>
                            </styled-callout>

                            <styled-button
                                :disabled="idChecked === ''"
                                :loading="loadingChangeFeedProvider"
                                @click="onSetFeedProvider">
                                Change Provider
                            </styled-button>
                        </div>
                    </div>
                </div>

                <!-- Processing & Verify Stage Start -->
                <div v-if="currentStage == STAGE_PROCESSING || currentStage == STAGE_VALIDATION">
                    <verify-feed-provider
                        v-if="validateProcess === 'success'"
                        :dealer="dealer" />
                    <div v-else>
                        <div v-if="currentStage == STAGE_PROCESSING">
                            <h2>Reprocessing Inventory</h2>
                            <p>
                                Please wait a moment while we reprocess inventory. This primarily
                                ensures that product URLs continue to function after the change.
                            </p>
                        </div>
                        <div v-else>
                            <h2>Reverting to Original Data Source</h2>
                            <div class="mt-3 result-warning pa-4">
                                <p>
                                    Processing the new RDI has failed resulting in no vehicles being available.  We are attempting to restore your original data source automatically.  Please wait for this to complete.
                                </p>
                            </div>
                        </div>
                        <v-progress-linear
                            color="primary"
                            height="28"
                            :value="overallProgress"
                            class="mb-2" />

                        <div class="layout">
                            <div class="flex">
                                <strong>Process:</strong>{{ processUpdate }} <span v-if="overallProgress != 0">{{ overallProgress }}%</span>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Processing & Verify Stage End -->
            </div>
        </styled-slideout>
    </div>
</template>

<script>
import NewTagManagerProviderRequestSlideout from '@/components/globals/NewTagManagerProviderRequestSlideout';
import StatusIcon from '@/components/globals/StatusIcon';
import StyledCallout from '@/components/globals/StyledCallout';
import StyledButton from '@/components/globals/StyledButton';
import ActionButton from '@/components/globals/ActionButton';
import DataField from '@/components/globals/DataField';
import StyledSlideout from '@/components/globals/StyledSlideout';
import { mapGetters } from 'vuex';
import { requiredRules } from '@/helpers/validationRules';
import FeedProviderInstallContent from '@/components/globals/FeedProviderInstallContent';
import VerifyFeedProvider from './VerifyFeedProvider';
import ResendFeedProvider from '@/components/dealers/settings/panels/ResendFeedProvider';
import { get } from 'lodash';
import { url } from '@/helpers/regexRules';
import { WEBSITE_INVENTORY_API_SOURCE } from '@/helpers/globals';
import moment from 'moment';

const STAGE_INITIAL = 'initial';
const STAGE_DEFAULT = 'default';
const STAGE_FEED_TYPE = 'feed_type';
const STAGE_FEED_PROVIDER = 'feed_provider';
const STAGE_PROCESSING = 'processing';
const STAGE_VALIDATION = 'validation';

export default {
    components: {
        FeedProviderInstallContent,
        NewTagManagerProviderRequestSlideout,
        StatusIcon,
        StyledCallout,
        StyledButton,
        StyledSlideout,
        ActionButton,
        DataField,
        VerifyFeedProvider,
        ResendFeedProvider,
    },
    props: {
        value: {
            type: Boolean,
            default: false
        },
        dealer: {
            type: Object,
            required: true
        },
    },
    data() {
        return {
            remoteIDs: '',
            requiredRules,
            feedProvider: {},
            currentStage: STAGE_INITIAL,
            feedProviders: [],
            loadingFeedProviders: false,
            tagHasBeenMoved: '',
            loadingChangeFeedProvider: false,
            showNewTagManagerDialog: false,
            showVerifySiteProviderInstallationDialog: false,
            verifyInstallationDialogOpen: false,
            inventoryProgress: 0,
            scrapingProgress: 0,
            inventoryMessage: '',
            processUpdate: '',
            updates: [],
            useInventoryType: '',
            idChecked: '',
            validateProcess: '',
            dataReverted: '',
            rdiList: [],
            loadedRdis: [],
            loadingDownload: false,
            resendFeedProviderActive: false,
            resendFeedprovider: {},

            STAGE_INITIAL,
            STAGE_DEFAULT,
            STAGE_FEED_TYPE,
            STAGE_FEED_PROVIDER,
            STAGE_PROCESSING,
            STAGE_VALIDATION
        };
    },
    computed: {
        ...mapGetters(['dealerInventorySources', 'userIsClient']),
        overallProgress() {
            return Math.round(((this.inventoryProgress / 2) + (this.scrapingProgress / 2)) * 100);
        },
        dataSources() {
            const remoteIds = get(this.dealer, 'remote_dealer_identifiers.data', null) || [];
            // Retrieve active remote IDs
            const activeRemoteIds = this.getActiveRemoteIds(remoteIds);
            // Manipulate the return data
            return remoteIds
                    .filter(remoteId => {
                        // Filter out inactive website RDIs
                        if (remoteId.vehicle_data_source_id === WEBSITE_INVENTORY_API_SOURCE) {
                            return !(remoteId.id_string === '-- temporary --' || remoteId.id_string === null || remoteId.id_string === '');
                        }

                        return true;
                    })
                    .map(remoteId => {
                        const dataSource = remoteId.vehicle_data_source;

                        // Set a friendly name for the feed provider
                        let feedProviderName = 'Not Configured';
                        if (dataSource) {
                            feedProviderName = (dataSource.id === 65) ? 'BuyerBridge' : dataSource.name;
                        }

                        const lastProcessedData = this.dealer.vehicle_data_last_processed;
                        // Default last processed to pending and override if it exists
                        let lastProcessed = 'Pending';
                        if (lastProcessedData) {
                            lastProcessed = moment(window.convertFromUtcToLocalTime(lastProcessedData.date)).format('MM/DD/YY @ h:mma');
                        }
                        const rdiItem = this.rdiList.find(item => item.id === remoteId.id);

                        let httpRdi = null;
                        if (url.test(remoteId.id_string)) {
                            httpRdi = remoteId.id_string;
                        }

                        return {
                            dataSourceId: remoteId.vehicle_data_source_id,
                            isActive: activeRemoteIds.includes(remoteId.id),
                            feedProvider: feedProviderName,
                            rdi: (remoteId.id_string === '-- temporary --' || remoteId.id_string === null) ? 'Unassigned' : remoteId.id_string,
                            rdiId: remoteId.id,
                            normalized: rdiItem ? (rdiItem.skip_normalization ? 'No' : 'Yes') : '-',
                            vin_decode: rdiItem ? (rdiItem.skip_vin_decoding ? 'No' : 'Yes') : '-',
                            lastProcessed,
                            actionEnabled: (!!rdiItem && remoteId.id_string !== '-- temporary --') || !!httpRdi,
                            rdiItem,
                            httpRdi
                        };
                    });
        },
    },
    watch: {
        value(newValue, oldValue) {
            // If we're transitioning to open and the form was previously
            // submitted reset it
            if (newValue === true
                && oldValue === false
                && this.complete === true) {
                this.complete = false;
            }
        },
        remoteIDs() {
            this.idChecked = '';
        },
        tagHasBeenMoved() {
            this.remoteIDs = '';
        }
    },
    created() {
        this.getFeedProviders();
        this.feedProvider = this.dealer.site_provider;
        this.getRdiList();
    },
    methods: {
        async getRdiList() {
            this.rdiListLoading = true;
            try {
                const response = await this.$apiRepository.getRDIList(this.dealer.id);
                if (response.data instanceof Object) {
                    this.rdiList = Object.keys(response.data).map(key => {
                        return response.data[key];
                    });
                } else {
                    this.rdiList = response.data;
                }

            } catch (error) {
                console.log('Error retrieving RDI list');
            } finally {
                this.rdiListLoading = false;
            }
        },
        getActiveRemoteIds(remoteIds) {
            // If there's only 1 consider it active
            if (remoteIds.length === 1) {
                return [ remoteIds[0].id ];
            }

            let primaryRemoteId = null;

            // Loop through all remoteIds to find the primary rdi ID
            remoteIds.forEach(remoteId => {
                if (remoteId.primary_rdi_id) {
                    primaryRemoteId = remoteId.primary_rdi_id;
                }
            });

            // If there's no primary remote ID the logic below won't apply
            // and the system considers all RDIs active so return an array of their IDs
            if (!primaryRemoteId) {
                return remoteIds.map(remoteId => remoteId.id);
            }

            // Find the primary remote ID object
            const primaryRemoteIdObj = remoteIds.find(remoteId => {
                return (remoteId.id === primaryRemoteId);
            });

            // If the primary hasn't been delegated to the secondary it's the primary
            if (!primaryRemoteIdObj.delegate_to_secondary_rdi) {
                return [  primaryRemoteIdObj.id ];
            }

            // Get all RDIs that aren't the primary
            const secondaryRemoteIds = remoteIds.filter(remoteId => {
                return (remoteId.id !== primaryRemoteId);
            });

            // If there's secondary RDIs return an array of the IDs
            if (secondaryRemoteIds.length) {
                return secondaryRemoteIds.map(remoteId => remoteId.id);
            }

            // This will probably never happen but just in case!
            return [];
        },
        async getFeedProviders() {
            try {
                this.loadingFeedProviders = true;
                const response = await this.$apiRepository.getSiteProviders();
                this.feedProviders = response.data.data;

                this.remoteIDs = this.dealer.id;
            } finally {
                this.loadingFeedProviders = false;
            }
        },
        gotoDefaultStage() {
            if (this.dataSources.length > 1) {
                this.handleContactSupportClick();
            } else {
                this.currentStage = STAGE_DEFAULT;
            }
        },
        onResend(item) {
            this.resendFeedProviderActive = true;
            this.resendFeedprovider = {
                name: item.feedProvider,
                support_email: ''   // Should be supported
            };
        },
        async onDownload(item) {
            // If it's an HTTP RDI just open it in a new window
            if (item.httpRdi) {
                window.open(item.httpRdi, '_blank');
                return;
            }

            if (this.loadingDownload) {
                return;
            }

            const rdiId = item.rdiItem.id;
            const csvUrl = item.rdiItem.url;
            const filename = csvUrl.split('/').pop();

            this.loadingDownload = true;

            if (!csvUrl.includes('.csv') || !filename.includes('.csv')) {
                return;
            }

            try {

                let data = this.getLoadedRdi(rdiId);

                if (!data) {
                    const csvResponse = await this.$apiRepository.getCSVResponse(this.dealer.id, rdiId);
                    data = csvResponse.data;
                    this.loadedRdis.push({ rdiId, data });
                }

                this.loadingDownload = false;
                if (data)  {
                    this.$downloadFile(data, filename);
                }
            } catch (error) {
                console.log(error);
                this.loadingDownload = false;
            }
        },
        getLoadedRdi(rdiId) {
            const loadedRdi = this.loadedRdis.find(rdi => rdi.rdiId === rdiId);
            return loadedRdi ? loadedRdi.data : null;
        },
        async onSetFeedProvider() {
            if (this.remoteIDs === '') {
                return;
            }

            try {
                this.loadingChangeFeedProvider = true;

                // Set to processing
                this.currentStage = STAGE_PROCESSING;

                setTimeout(() => {
                    this.currentStage = STAGE_VALIDATION;

                    const rr = Math.random();
                    this.validateProcess = rr > 0.4 ? 'success' : 'fail';

                    this.checkDataReverted();
                }, 2000);
            } catch(error) {
                console.log(error);
            } finally {
                this.loadingChangeFeedProvider = false;
            }
        },
        async onWebsiteProvider() {
            try {

                this.loadingChangeFeedProvider = true;

                if (this.feedProvider
                    && this.feedProvider.id !== this.dealer.site_provider_id) {
                    await this.$http.patch(`/dealers/${this.dealer.id}`, {
                        site_provider_id: this.feedProvider.id
                    });
                    // Refresh the current dealer to register the updates
                    await this.$store.dispatch('updateCurrentDealer');
                }

                // Set to processing
                this.currentStage = STAGE_PROCESSING;

                // Process the first RDI
                // @todo update this so it processes the whole dealer
                const rdi = this.dealerInventorySources[0];

                // If there's no inventory to process report back to the user
                // and close the slideout
                if (!rdi) {
                    this.$flash('The site provider has been changed', 'green');
                    this.handleSlideoutToggle(false);
                    return;
                }

                const response = await this.processRdi(rdi.id);

                this.$flash('Processing started', 'green');

                this.$echo.channel(response.data.channel_name)
                    .listen('InventoryProcessed', (e) => {
                        if (e.process_name == 'feed-processor') {
                            this.processUpdate = 'Processing inventory...';
                            if (e.status == 'finished') {
                                this.inventoryProgress = 1;
                            } else if (e.status == 'failed') {
                                this.$flash('Feed processing failed', 'red');
                                this.inventoryProgress = 0;
                                this.processUpdate = 'Feed processing failed!';
                            } else {
                                this.inventoryProgress = e.progress;
                            }
                        }
                        if (e.process_name == 'vdp-url-processor') {
                            this.processUpdate = 'Processing VDP urls...';
                            if (e.status == 'finished') {
                                this.scrapingProgress = 1;
                            } else if (e.status == 'failed') {
                                this.$flash('VDP url processing failed', 'red');
                                this.scrapingProgress = 0;
                                this.processUpdate = 'VDP url processing failed!';
                            } else {
                                this.scrapingProgress = e.progress;
                            }
                        }

                        if (this.overallProgress == 100) {
                            setTimeout(() => {
                                this.currentStage = STAGE_VALIDATION;
                                if ((this.scrapingProgress === 1) && (this.inventoryProgress === 1)) {
                                    this.validateProcess = 'success';
                                } else {
                                    this.validateProcess = 'fail';
                                }

                                this.checkDataReverted();
                            }, 5000);
                        }
                        console.log(e);
                    });


            } catch(error) {
                console.log(error);
            } finally {
                this.loadingChangeFeedProvider = false;
            }
        },
        checkDataReverted() {
            setTimeout(() => {
                if (this.validateProcess === 'fail') {
                    const rr = Math.random();
                    this.dataReverted = rr > 0.5 ? 'success' : 'fail';
                    this.initValues();
                }
            }, 2000);
        },
        async processRdi(id) {
            try {
                const data = {
                    upload_exports: true,
                    notification_email: [],
                    upload_to_facebook: true,
                    activate_pusher: true,
                };
                return this.$http.post(`dealers/${this.dealer.id}/remote_dealer_identifiers/${id}/process-inventory`, data);
            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Error processing new feed:', error);
                this.error = 'There was an error trying to process the new feed.  Please try again or contact support if the problem continues.';
            }
        },
        initValues() {
            this.feedProvider = this.dealer.site_provider;
            this.currentStage = STAGE_INITIAL;
            this.tagHasBeenMoved = '';
            this.inventoryProgress = 0;
            this.scrapingProgress = 0;
            this.inventoryMessage = '';
            this.processUpdate = '';
            this.updates  = [];
            this.validateProcess = '';
            this.idChecked = '';
            this.useInventoryType = '';
        },
        handleSlideoutToggle($event) {
            this.$emit('input', $event);
            this.initValues();

            this.dataReverted = '';
        },
        validRemoteIDs() {
            const rr = Math.random();

            this.idChecked = rr > 0.5 ? 'success' : 'fail';
        },
        handleContactSupportClick() {
            this.$store.dispatch('createTicket');
        },
        checkInventoryType() {
            if (this.useInventoryType === 'website' ) {
                this.onWebsiteProvider();
            } else {
                this.currentStage = STAGE_FEED_PROVIDER;
            }
        }
    },
};
</script>
<style lang="scss" scoped>
.feed-container {
    border: 1px solid #D8D8D8;
    background: #FAFBFC;
    border-radius: 10px;
}

.result-warning {
    background: RGBA(224, 32, 32, 0.24);
    border: 1px solid #E02020;

    h2 {
        color: black;
    }

    .grow {
        background: #D0021B;
        border: none;
    }
}

.status-icon {
    line-height: 0px;
}
</style>