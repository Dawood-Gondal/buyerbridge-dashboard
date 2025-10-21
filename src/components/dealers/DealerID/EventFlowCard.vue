<template>
    <div>
        <configure-event-flow-dialog
            v-model="configureEventFlowDialogOpen" />
        <change-site-provider-dialog
            v-model="changeSiteProviderDialogOpen"
            :dealer="dealer" />
        <resend-site-provider-dialog
            v-if="dealer && dealer.site_provider && !userIsClient"
            v-model="resendSiteProviderDialogActive"
            :site-provider="dealer.site_provider"
            :dealer="dealer" />
        <view-event-flow-code-dialog
            v-model="viewEventFlowCodeDialogActive"
            :dealer="dealer" />

        <styled-card>
            <template #heading>
                EventFlow
            </template>
            <template #action-buttons>
                <action-button
                    icon="cog"
                    @click="changeSiteProviderDialogOpen = true">
                    Change Provider
                </action-button>
                <action-button
                    icon="code"
                    @click="viewEventFlowCodeDialogActive = true">
                    View Script
                </action-button>
                <action-button
                    icon="mail"
                    @click="resendSiteProviderDialogActive = true">
                    Resend
                </action-button>
                <!--<action-button
                    icon="cog"
                    @click="changeSiteProviderDialogOpen = true">
                    Configure
                </action-button>-->
            </template>
            <div class="layout wrap pa-5 align-start">
                <div class="shrink layout align-center column mr-5 px-3">
                    <img
                        class="mb-4"
                        src="/img/product_eventflow_logo.svg"
                        style="width: 80px;">
                    <a
                        href="https://support.buyerbridge.io/knowledge/what-is-buyerbridge-eventflow"
                        target="_blank">
                        Learn More
                    </a>
                </div>
                <!-- <div
                    v-if="needsEventFlowUpgrade"
                    class="flex xs12 md3">
                    To utilize the latest BuyerBridge features across
                    multiple channels you will need to update EventFlow
                    to the latest version!
                    <styled-button
                        @click="handleUpdateEventFlowClick">
                        Update to Latest Version
                    </styled-button>
                </div> -->
                <div
                    v-if="dealer.site_provider"
                    class="flex">
                    <data-field>
                        <template #label>
                            Site Provider
                        </template>
                        {{ dealer.site_provider.name }}
                    </data-field>
                </div>
                <div
                    v-if="dealer.site_base_url"
                    class="flex">
                    <data-field>
                        <template #label>
                            Website
                        </template>
                        <a
                            :href="dealer.site_base_url"
                            target="_blank">
                            {{ website }}
                        </a>
                    </data-field>
                </div>
                <div
                    v-if="dealer.tag_manager_container_id"
                    class="flex">
                    <data-field>
                        <template #label>
                            GTM Container
                        </template>
                        <div class="layout row align-center">
                            <span>{{ dealer.tag_manager_container_id }}</span>
                            <v-btn
                                class="ml-2 download-button"
                                text
                                icon
                                small
                                @click="onGtmDownloadClick">
                                <v-icon color="primary">
                                    download
                                </v-icon>
                            </v-btn>
                            <copy-text
                                show-icon-only
                                :value="dealer.tag_manager_container_id" />
                        </div>
                    </data-field>
                </div>
                <div
                    v-if="dealer.ua_code"
                    class="flex">
                    <data-field>
                        <template #label>
                            GA Property
                        </template>
                        <div class="layout row align-center">
                            <span>{{ dealer.ua_code }}</span>
                            <copy-text
                                show-icon-only
                                :value="dealer.ua_code" />
                        </div>
                    </data-field>
                </div>
            </div>
        </styled-card>
    </div>
</template>

<script>
import ConfigureEventFlowDialog from '../../globals/ConfigureEventFlowDialog';
import ChangeSiteProviderDialog from '../../globals/ChangeSiteProviderDialog';
import StyledCard from '../../globals/StyledCard';
import ActionButton from '../../globals/ActionButton';
import DataField from '../../globals/DataField';
import CopyText from '../../globals/CopyText';
import ResendSiteProviderDialog from '../DealerID/ResendSiteProviderDialog';
import {
    downloadGtmCode,
} from '../../../helpers/gtmCode';
import { mapGetters } from 'vuex';
import ViewEventFlowCodeDialog from '../../globals/ViewEventFlowCodeDialog';

export default {
    components: {
        ViewEventFlowCodeDialog,
        ConfigureEventFlowDialog,
        ChangeSiteProviderDialog,
        ActionButton,
        StyledCard,
        DataField,
        CopyText,
        ResendSiteProviderDialog,
    },
    props: {
        dealer: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            changeSiteProviderDialogOpen: false,
            configureEventFlowDialogOpen: false,
            resendSiteProviderDialogActive: false,
            viewEventFlowCodeDialogActive: false,
            codeDialogOpen: false,
        };
    },
    computed: {
        ...mapGetters([
            'userIsClient'
        ]),
        needsEventFlowUpgrade() {
            // @todo talk to Derek
            return true;
        },
        website() {
            if (!this.dealer.site_base_url) {
                return null;
            }
            const url = new URL(this.dealer.site_base_url);
            return url.hostname;
        }
    },
    methods: {
        handleUpdateEventFlowClick() {
            // @todo open dialog
        },
        onGtmDownloadClick() {
            downloadGtmCode(this.dealer.tag_manager_container_id);
        },
    }
};
</script>