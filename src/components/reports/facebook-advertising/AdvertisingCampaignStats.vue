<template>
    <div>
        <v-data-table
            :headers="headers"
            :items="filteredCampaigns"
            :pagination.sync="pagination"
            light
            class="campaign-datatable styled-table-filters"
            :class="{
                'hide-spend': hideSpend
            }">
            <template slot="no-data">
                <div class="text-xs-center pa-5">
                    <h4 v-if="!currentCampaigns.length">
                        No results found
                    </h4>
                </div>
            </template>

            <template
                slot="headers"
                slot-scope="props">
                <tr>
                    <!-- @todo bring this back without breaking :class="['pa-1 column sortable', pagination.descending ? 'desc' : 'asc', header.value === pagination.sortBy ? 'active' : '']"> -->
                    <th
                        v-for="header in props.headers"
                        :key="header.text"
                        :style="{ width: header.width }">
                        <div :class="{'bottom-border': header.text_bottom }">
                            {{ header.text }}
                        </div>
                        <div v-if="!hideSpend">
                            {{ header.text_bottom }}
                        </div>
                        <v-select
                            v-if="header.value==='status'"
                            v-model="filters"
                            :items="status"
                            class="search-filter"
                            flat
                            hide-details
                            small
                            multiple
                            clearable
                            outlined
                            dense>
                            <template #selection="{ index }">
                                <span
                                    v-if="index === 0">{{ filters.length }} Selected</span>
                            </template>
                        </v-select>
                    </th>
                </tr>
            </template>

            <template
                slot="items"
                slot-scope="props">
                <tr>
                    <td class="pa-1 text-xs-left campaign-name">
                        <span>{{ props.item.campaign_name.formatted }}</span>
                    </td>
                    <td class="pa-1 text-xs-left">
                        <status-field
                            :color="props.item.effective_status | colorFromStatus">
                            {{ props.item.effective_status }}
                        </status-field>
                    </td>
                    <template v-if="!props.item.has_insights">
                        <td
                            colspan="9"
                            class="text-xs-center">
                            No data available
                        </td>
                    </template>
                    <template v-else>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.reach.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.spend.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.impressions.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.cpm.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.clicks.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.cost_per_click.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.outbound_clicks.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.cost_per_outbound_click.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.unique_outbound_clicks.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.cost_per_unique_outbound_click.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.landing_page_views.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.cost_per_landing_page_view.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ props.item.leads.formatted }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ props.item.cost_per_lead.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ canViewOfflinePurchaseAttribution ? props.item.offline_purchase.formatted : '--' }}
                                </div>
                                <div v-if="!hideSpend">
                                    {{ canViewOfflinePurchaseAttribution ? props.item.cost_per_offline_purchase.formatted: '--' }}
                                </div>
                            </div>
                        </td>
                        <td :style="{ minWidth: '100px' }">
                            <action-button
                                icon="outbound-link"
                                @click="openCampaign(props.item)">
                                Ad Account
                            </action-button>
                        </td>
                    </template>
                </tr>
            </template>
        </v-data-table>
    </div>
</template>


<script>
import ActionButton from '@/components/globals/ActionButton';
import StatusField from '@/components/globals/StatusField';
import { mapGetters } from 'vuex';

export default {
    components: {
        ActionButton,
        StatusField
    },
    filters: {
        colorFromStatus(status) {
            //{'dot' : true, 'dot-red' : props.item.status === 'Off', 'dot-green' : props.item.status === 'Active', 'dot-yellow' : props.item.status === 'Paused'}
            const map = {
                'OFF' : 'red',
                'ACTIVE' : 'green',
                'PAUSED' : 'yellow'
            };

            return map[status] || '';
        }
    },
    props: {
        campaigns: {
            type: Array,
            required: true
        },
        selectCampaigns: {
            type: Array,
            required: true
        },
        campaignStatsData: {
            type: Array,
            required: true
        },
        dateRange: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            pagination: {
                sortBy: 'name',
                descending: true,
                rowsPerPage: 10,
                totalItems: 0
            },
            headers: [
                {
                    text: 'Name',
                    align: 'left',
                    width: '30%',
                    sortable: false
                },
                {
                    text: 'Status',
                    value: 'status',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Reach',
                    text_bottom: 'Spend',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Impressions',
                    text_bottom: 'CPM',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Clicks',
                    text_bottom: 'CPC',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Outbound Clicks',
                    text_bottom: 'CPOC',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Unique Outbound',
                    text_bottom: 'CPUOC',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Landing Page Views',
                    text_bottom: 'CPLPV',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Total Leads',
                    text_bottom: 'CPL',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: 'Sales',
                    text_bottom: 'CPS',
                    align: 'left',
                    width: '5%',
                },
                {
                    text: '',
                    text_bottom: '',
                    align: '',
                    width: '100px',
                },
            ],
            currentCampaigns: [],
            filters: [],
            status: [
                'ACTIVE', 'OFF', 'PAUSED'
            ],
        };
    },

    computed: {
        ...mapGetters([
            'dealerFacebookAdAccountUrlFiltered'
        ]),
        ...mapGetters('metrics/facebook/ads', {
            canViewOfflinePurchaseAttribution: 'canViewOfflinePurchaseAttribution',
        }),
        ...mapGetters({
            hideSpend: 'metrics/hideSpend'
        }),
        filteredCampaigns() {
            return this.currentCampaigns.filter(d => {
                return this.filters.length < 1 || this.filters.includes(d['effective_status']);
            });
        },
    },
    watch: {
        campaignStatsData() {
            this.requestCampaignBreakout();
        },
    },
    mounted() {
        this.requestCampaignBreakout();
    },
    methods: {
        openCampaign(item) {
            const url = this.dealerFacebookAdAccountUrlFiltered({
                dateRange: this.dateRange,
                campaigns: [ item.id ]
            });
            window.open(url);
        },
        requestCampaignBreakout() {

            if (this.selectCampaigns.length) {
                this.currentCampaigns = this.campaignStatsData.map(campaign => {

                    const newCampaign = { ...campaign };

                    // If there's insights for this campaign merge them in
                    const campaignInsights = this.selectCampaigns.find(selectedCampaign => campaign.campaign_id.value == selectedCampaign.id);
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
        }
    }
};
</script>
<style lang="scss">

.campaign-datatable {
    table.v-table {
        border-collapse: separate;
        border-spacing: 0 10px;
        margin: 2rem auto;
        width: calc(100% - 5rem);
        .no-results {
            text-align: center;
            padding: 2rem;
        }
    }
    thead tr:first-child {
        th {
            vertical-align: top;
            border-top: 1px solid $gray-light;
            border-bottom: 1px solid $gray-light;
            padding-bottom: 20px !important;
            &:first-child {
                vertical-align: middle;
                text-align: left;
            }
        }
    }
    .v-datatable__progress {
        display: none;
    }
    tbody::before {
        line-height: 0;
    }
    &:not(.hide-spend) {
        .stacked-metrics {
            div:first-child {
                border-bottom: 1px solid #8F9EA6;
                margin-bottom: -1px;
            }
            div:last-child {
                border-top: 1px solid #8F9EA6;
            }
        }
    }
    &:not(.hide-spend) {
        .bottom-border {
            border-bottom: 1px solid rgba(#8F9EA6, .2);
            padding-bottom: 5px;
            margin-bottom: 5px;
        }
    }
}

.campaign-name {
    i {
        vertical-align: middle;
        padding: 0 20px 0 40px;
    }

    span {
        vertical-align: middle;
    }
}
</style>

