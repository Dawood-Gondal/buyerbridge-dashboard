<template>
    <styled-card class="mb-5 mx-4">
        <template #heading>
            Campaign Stats
        </template>
        <template #action-buttons>
            <action-button
                icon="download"
                @click="exportCSV()">
                Export CSV
            </action-button>
        </template>

        <custom-table
            :items="currentCampaigns"
            :fields="fields"
            :loading="loading"
            hide-sort
            has-filters
            :header-margin="145"
            min-width="1200px"
            name="campaign-stats" />
    </styled-card>
</template>

<script>
import CustomTable from '@/components/globals/CustomTable/index.vue';
import StyledCard from '@/components/globals/StyledCard';
import ActionButton from '@/components/globals/ActionButton';

import { mapState, mapGetters } from 'vuex';
import { ExportToCsv } from 'export-to-csv';

export default {
    name: 'CustomTableDemo',
    components: {
        CustomTable,
        StyledCard,
        ActionButton,
    },
    data() {
        return {
            reset: false,
            loading: false,
            fields: [
                {
                    id: 'campaign_name',
                    header: 'Name',
                    value: 'campaign_name.value',
                    align: 'left',
                    width: '180px',
                    sortable: false,
                    type: 'single',
                },
                {
                    id: 'effective_status',
                    header: 'Status',
                    value: 'effective_status',
                    align: 'center',
                    width: '100px',
                    filter: 'multiple',
                    type: 'component',
                    component: () => import('@/components/reports/facebook-advertising/EffectiveStatus.vue'),
                    props: (item, value) => {
                        return {
                            item,
                            value
                        };
                    }
                },
                {
                    id: 'reach',
                    header: {
                        top: 'Reach',
                        bottom: 'Spend',
                    },
                    value: {
                        top: 'reach.formatted',
                        bottom: 'spend.formatted',
                    },
                    align: 'right',
                    width: '70px',
                    type: 'stacked',
                },
                {
                    id: 'impressions',
                    header: {
                        top: 'Impressions',
                        bottom: 'CPM',
                    },
                    value: {
                        top: 'impressions.formatted',
                        bottom: 'cpm.formatted',
                    },
                    align: 'right',
                    width: '100px',
                    type: 'stacked',
                },
                {
                    id: 'clicks',
                    header: {
                        top: 'Clicks',
                        bottom: 'CPC',
                    },
                    value: {
                        top: 'clicks.formatted',
                        bottom: 'cost_per_click.formatted',
                    },
                    align: 'right',
                    width: '70px',
                    type: 'stacked',
                },
                {
                    id: 'outbound_clicks',
                    header: {
                        top: 'Outbound Clicks',
                        bottom: 'CPOC',
                    },
                    value: {
                        top: 'outbound_clicks.formatted',
                        bottom: 'cost_per_outbound_click.formatted',
                    },
                    align: 'right',
                    width: '110px',
                    type: 'stacked',
                },
                {
                    id: 'unique_outbound_clicks',
                    header: {
                        top: 'Unique Outbound',
                        bottom: 'CPUOC',
                    },
                    value: {
                        top: 'unique_outbound_clicks.formatted',
                        bottom: 'cost_per_unique_outbound_click.formatted',
                    },
                    align: 'right',
                    width: '120px',
                    type: 'stacked',
                },
                {
                    id: 'landing_page_views',
                    header: {
                        top: 'Landing Page Views',
                        bottom: 'CPLPV',
                    },
                    value: {
                        top: 'landing_page_views.formatted',
                        bottom: 'cost_per_landing_page_view.formatted',
                    },
                    align: 'right',
                    width: '130px',
                    type: 'stacked',
                },
                {
                    id: 'leads',
                    header: {
                        top: 'Total Leads',
                        bottom: 'CPL',
                    },
                    value: {
                        top: 'leads.formatted',
                        bottom: 'cost_per_lead.formatted',
                    },
                    align: 'right',
                    width: '100px',
                    type: 'stacked',
                },
                {
                    id: 'sales',
                    header: {
                        top: 'Sales',
                        bottom: 'CPS',
                    },
                    value: {
                        top: 'offline_purchase.formatted',
                        bottom: 'cost_per_offline_purchase.formatted',
                    },
                    align: 'right',
                    width: '70px',
                    type: 'stacked',
                },
                {
                    id: 'button',
                    header: '',
                    value: '',
                    align: 'right',
                    width: '80px',
                    type: 'component',
                    component: () => import('@/components/reports/facebook-advertising/AdAccountButton.vue'),
                    props: (item) => {
                        return {
                            item
                        };
                    }
                },
            ],
            currentCampaigns: [],
        };
    },
    computed: {
        ...mapState({
            campaigns: (state) => state.metrics.facebook.ads.campaigns,
            campaignsSelected: (state) => state.metrics.facebook.ads.campaignsSelected,
        }),
        ...mapGetters('metrics/facebook/ads', {
            campaignStatsData: 'metricsCampaignsFormatted',
            canViewOfflinePurchaseAttribution: 'canViewOfflinePurchaseAttribution',
        }),
    },
    watch: {
        campaignStatsData() {
            this.requestCampaignBreakout();
        },
        currentCampaigns() {
            if (this.currentCampaigns.length) {
                this.loading = false;
            } else {
                this.loading = true;
            }
        }
    },
    created() {
        this.$title = 'Table Component Demo';
        // allowing to view sales amount
        if (this.canViewOfflinePurchaseAttribution) {
            const sales = this.fields.find(i => i.id === 'sales');
            const indexOfSales = this.fields.indexOf(sales);
            sales.value.top = 'offline_purchase.formatted';
            sales.value.bottom = 'cost_per_offline_purchase.formatted';
            if (indexOfSales !== -1) {
                this.fields.splice(indexOfSales, 1, sales);
            }
        }
    },
    mounted() {
        this.requestCampaignBreakout();
    },
    methods: {
        requestCampaignBreakout() {
            if (this.campaignsSelected.length) { // was changed
                this.currentCampaigns = this.campaignStatsData.map(campaign => {
                    const newCampaign = { ...campaign };

                    // If there's insights for this campaign merge them in
                    const campaignInsights = this.campaignsSelected.find(selectedCampaign => campaign.campaign_id.value == selectedCampaign.id); // was changed
                    if (campaignInsights) {
                        newCampaign.has_insights = true;
                        return { ...campaignInsights, ...newCampaign };
                    }
                    // Otherwise return the original campaign
                    return campaign;
                });
            } else {
                this.currentCampaigns = this.campaignStatsData.map(campaignInsights => {
                    // If there's insights for this campaign merge them in
                    const campaign = this.campaigns.find(campaign => campaign.id == campaignInsights.campaign_id.value);
                    if (campaign) {
                        const newCampaign = { ...campaign };
                        newCampaign.has_insights = true;
                        return { ...newCampaign, ...campaignInsights };
                    }

                    // Otherwise return the original campaign
                    return campaignInsights;
                });
            }
        },
        exportCSV() {
            const options = {
                fieldSeparator: ',',
                quoteStrings: '"',
                decimalSeparator: '.',
                showLabels: true,
                showTitle: false,
                title: 'Campaign Stats',
                useTextFile: false,
                useBom: true,
                useKeysAsHeaders: true,
                filename: `campaign_stats_${new Date().getTime()}`
            };

            const csvExporter = new ExportToCsv(options);
            const exportData = this.campaignStatsData.map(campaign => {
                const newData = {};
                for (let metric in campaign) {
                    newData[metric] = campaign[metric].formatted;
                }
                return newData;
            });

            csvExporter.generateCsv(exportData);
        },
    },
};
</script>
