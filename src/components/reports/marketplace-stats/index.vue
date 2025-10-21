<template>
    <styled-interface
        small-toolbar
        fixed-toolbar>
        <template #interface-toolbar>
            <dealer-toolbar-global
                hide-attribution
                hide-campaigns
                @openSettings="settingsSlideoutOpen = true" />
        </template>

        <template #interface-heading>
            Reporting
        </template>

        <template
            v-if="currentDealer"
            #interface-heading-actions>
            <action-button
                icon="chat"
                :href="`https://business.facebook.com/${dealerFacebookPage}/inbox/?business_id=${currentDealer.agency.facebook_business_id}`"
                target="_blank"
                class="mr-3">
                PAGE INBOX
            </action-button>
            <action-button
                icon="download"
                :disabled="metricsLoading"
                @click="exportCSV()">
                Export CSV
            </action-button>
        </template>

        <facebook-marketplace-stats />

        <marketplace-metrics-graph />

        <advertising-settings-slideout v-model="settingsSlideoutOpen" />
    </styled-interface>
</template>

<script>
import DealerToolbarGlobal from '@/components/globals/DealerToolbarGlobal';
import ActionButton from '@/components/globals/ActionButton';
import StyledInterface from '@/components/globals/StyledInterface';
import FacebookMarketplaceStats from '@/components/globals/FacebookMarketplaceStats';
import MarketplaceMetricsGraph from './Graph';
import AdvertisingSettingsSlideout from '@/components/globals/AdvertisingSettingsSlideout';
import { mapGetters, mapState } from 'vuex';
import exportToCsv from '@/helpers/exportToCsv';

export default {
    name: 'ReportsMarketplace',
    components: {
        ActionButton,
        DealerToolbarGlobal,
        FacebookMarketplaceStats,
        MarketplaceMetricsGraph,
        AdvertisingSettingsSlideout,
        StyledInterface
    },
    title: 'Marketplace Reporting',
    data() {
        return {
            loadingIntervals: true,
            settingsSlideoutOpen: false
        };
    },
    computed: {
        ...mapState({
            currentDealer: state => state.dealer.currentDealer,
            metricsIntervals: state => state.metrics.facebook.marketplace.metricsIntervals
        }),
        ...mapGetters({
            dealerFacebookPage: 'dealerFacebookPage',
            metricsLoading: 'metrics/facebook/marketplace/metricsLoading'
        }),
    },
    methods: {
        exportCSV() {

            this.metricsIntervals.map(metrics => {
                const newData = {};
                for (let metric in metrics) {
                    newData[metric] = metrics[metric].formatted;
                }
                return newData;
            });

            exportToCsv(
                `marketplace_stats_${new Date().getTime()}.csv`,
                this.rawData.data
            );
        }
    }
};
</script>
