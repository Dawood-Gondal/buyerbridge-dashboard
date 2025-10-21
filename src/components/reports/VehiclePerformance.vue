<template>
    <styled-interface>
        <template #interface-toolbar-external>
            <dealer-toolbar-global
                hide-interval />
        </template>

        <template #interface-heading>
            Inventory
        </template>
        <loader v-if="metricsInventoryLoading" />
        <template
            v-if="dealerHasAdProduct && !metricsInventoryLoading"
            #interface-heading-actions>
            <action-button
                icon="pdf"
                @click="showGenerateReportSlideout = true">
                download pdf
            </action-button>
        </template>

        <ads-upsell v-if="!dealerHasAdProduct && !metricsInventoryLoading" />

        <styled-card
            v-if="dealerHasAdProduct && !metricsInventoryLoading"
            class="mb-4">
            <template #heading>
                Vehicle Advertising
            </template>

            <vehicle-advertising
                v-if="!showLoader"
                :value="summaryData"
                class="mx-5"
                @showVehiclePanel="showVehiclePanel" />
        </styled-card>

        <generate-report-slideout
            v-model="showGenerateReportSlideout"
            :template-id="FACEBOOK_REPORT_ID" />
        <vehicle
            :id="panelVehicleID"
            v-model="showPanelVehicleDetail"
            @input="showPanelVehicleDetail = false" />
        <styled-card
            v-if="dealerHasAdProduct && !metricsInventoryLoading"
            class="mb-4">
            <template #heading>
                Inventory Details
            </template>

            <template #action-buttons>
                <action-button
                    icon="pdf"
                    @click="showGenerateReportSlideout = true">
                    download pdf
                </action-button>
                <action-button
                    icon="download"
                    @click="exportCSV()">
                    Export CSV
                </action-button>
            </template>

            <progressbar-timed
                v-model="loadingVehicles"
                class="pa-5"
                @complete="showLoader = false">
                {{ progressMessage }}
            </progressbar-timed>


            <styled-table
                v-if="!showLoader"
                class="budgeting-table"
                :headers="headers"
                :items="vehiclesFormatted"
                :rows-per-page="10"
                sort-by="content_views"
                min-width="1800px"
                hide-all-rows-option
                hide-header
                has-search
                has-filters>
                <template #items="{ item, index }">
                    <tr
                        :class="[
                            (index % 2) ? 'row-even' : 'row-odd',
                        ]">
                        <td class="pa-1">
                            <fade-in-image
                                :key="`${index}-${item.image}`"
                                class="ma-2 vin-img"
                                :src="item.image"
                                placeholder="/img/car-placeholder.svg"
                                width="100px"
                                height="75px" />
                        </td>
                        <td class="pa-1 text-xs-right">
                            <a
                                href="#"
                                @click="showVehiclePanel(item)">
                                {{ item.vin }}
                            </a>
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.condition }}
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.year }}
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.make_name }}
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.model_name }}
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.trim_name }}
                        </td>
                        <td
                            class="pa-1 text-xs-right">
                            {{ item.price | numFormat('$0,0') }}
                        </td>
                        <td
                            v-if="!hideSpend"
                            class="pa-1 text-xs-right">
                            {{ item.spend.formatted }}
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ item.impressions.formatted }}
                                </div>
                                <div>
                                    {{ item.cpm.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ item.clicks.formatted }}
                                </div>
                                <div>
                                    {{ item.cost_per_click.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            <div class="layout column align-end stacked-metrics">
                                <div>
                                    {{ item.form_leads.formatted }}
                                </div>
                                <div>
                                    {{ item.cost_per_form_lead.formatted }}
                                </div>
                            </div>
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.days_in_lot }}
                        </td>
                        <td class="pa-1 text-xs-right">
                            {{ item.days_in_buyerbridge }}
                        </td>
                        <td class="pa-1 text-xs-center dark-column">
                            <img
                                v-if="item.status == 'Sold'"
                                class="vin-sold ma-2"
                                src="/img/sold.png"
                                alt="Sold">
                            <span v-if="item.status == 'For Sale'">For Sale</span>
                        </td>
                    </tr>
                </template>
            </styled-table>
        </styled-card>
    </styled-interface>
</template>

<script>
import Loader from '@/components/globals/Loader.vue';
import DealerToolbarGlobal from '@/components/globals/DealerToolbarGlobal';
import ActionButton from '@/components/globals/ActionButton';
import StyledInterface from '@/components/globals/StyledInterface';
import StyledCard from '@/components/globals/StyledCard';
import StyledTable from '@/components/globals/StyledTable';
import FadeInImage from '@/components/globals/FadeInImage';
import AdsUpsell from '@/components/globals/AdsUpsell';
import ProgressbarTimed from '@/components/globals/ProgressbarTimed';
import VehicleAdvertising from './VehicleAdvertising';
import formatInsightsData from '@/apis/facebook/formatInsightsData';
import getDealerInventoryInsights from '@/apis/facebook/getDealerInventoryInsights';
import getDealerVehiclesById from '@/apis/inventory/getDealerVehiclesById';
import GenerateReportSlideout from '@/components/report-builder/GenerateReportSlideout';
import Vehicle from '../inventory/Vehicle';
import { ExportToCsv } from 'export-to-csv';
import moment from 'moment';
import { mapState, mapGetters } from 'vuex';
import { SET_FB_DEALER_CAMPAIGNS_SELECTED } from '@/store/mutation-types';
import { FACEBOOK_REPORT_ID } from '@/helpers/globals';

const attributionWindows = ['1d_view', '1d_click', '7d_click'];

export default {
    name: 'ReportsVehiclePerformance',
    components: {
        Loader,
        DealerToolbarGlobal,
        ActionButton,
        AdsUpsell,
        FadeInImage,
        ProgressbarTimed,
        StyledCard,
        StyledInterface,
        StyledTable,
        VehicleAdvertising,
        GenerateReportSlideout,
        Vehicle,
    },
    title: 'Performance Report',
    data() {
        return {
            FACEBOOK_REPORT_ID,
            availableHeaders: [
                {
                    text: '',
                    align: 'right',
                    width: '100px',
                    sortable: false
                },
                {
                    text: 'VIN',
                    value: 'vin',
                    align: 'right',
                    width: '120px',
                    sortable: true,
                    filter: 'search'
                },
                {
                    text: 'Condition',
                    value: 'condition',
                    align: 'right',
                    width: '80px',
                    sortable: true,
                    filter: 'multiple'
                },
                {
                    text: 'Year',
                    value: 'year',
                    align: 'right',
                    width: '80px',
                    sortable: true,
                    filter: 'multiple'
                },
                {
                    text: 'Make',
                    value: 'make_name',
                    align: 'right',
                    width: '80px',
                    sortable: true,
                    filter: 'multiple'
                },
                {
                    text: 'Model',
                    value: 'model_name',
                    align: 'right',
                    width: '80px',
                    sortable: true,
                    filter: 'multiple'
                },
                {
                    text: 'Trim',
                    value: 'trim_name',
                    align: 'right',
                    width: '80px',
                    sortable: true,
                    filter: 'multiple'
                },
                {
                    text: 'Price',
                    value: 'price',
                    align: 'right',
                    width: '4%',
                    sortable: true,
                },
                {
                    text: 'Spend',
                    value: 'spend.value',
                    align: 'right',
                    width: '5%',
                    sortable: true
                },
                {
                    text: 'Impressions',
                    text_bottom: 'CPM',
                    value: 'impressions.value',
                    align: 'right',
                    width: '8%',
                    sortable: true
                },
                {
                    text: 'Clicks',
                    text_bottom: 'CPC',
                    value: 'clicks.value',
                    align: 'right',
                    width: '5%',
                    sortable: true
                },
                {
                    text: 'Form Leads',
                    text_bottom:'CPFL',
                    value: 'form_leads.value',
                    align: 'right',
                    width: '5%',
                    sortable: true
                },
                {
                    text: 'Days In Lot',
                    value: 'days_in_lot',
                    align: 'right',
                    width: '5%',
                    sortable: true
                },
                {
                    text: 'Days in BuyerBridge',
                    value: 'days_in_buyerbridge',
                    align: 'right',
                    width: '5%',
                    sortable: true
                },
                {
                    text: 'Status',
                    value: 'status',
                    align: 'right',
                    width: '80px',
                    filter: 'multiple'
                },
            ],
            filters: {
                make: [],
                model: [],
                condition: [],
                status: [],
            },
            vehicles: [],
            loadingVehicles: false,
            loadingProgress: 0,
            showLoader: false,
            progressMessage: '',
            vehicleInsights: [],
            summaryData: null,
            showGenerateReportSlideout: false,
            panelVehicleID: null,
            showPanelVehicleDetail: false,
            days_in_buyerbridge_list: [],
            topImpressions: 0,
            topContentViews: 0,
            topClicks: 0,
            topLeads: 0,
            topFormLeads: 0,
            avgSpendPerVINDataNewCount: 0,
            avgSpendPerVINDataUsedCount: 0,
            avgDaysAdvertisedDataNewCount: 0,
            avgDaysAdvertisedDataUsedCount: 0,
            avgVDPPerVINDataNewCount: 0,
            avgVDPPerVINDataUsedCount: 0,
            avgFormLeadsNewCount: 0,
            avgFormLeadsUsedCount: 0
        };
    },
    computed: {
        ...mapGetters([
            'dealerHasAdProduct'
        ]),
        ...mapGetters({
            hideSpend: 'metrics/hideSpend',
            spendOverride: 'metrics/spendOverride',
        }),
        ...mapState({
            metricsInventoryLoading: (state) => state.metrics.facebook.ads.metricsInventoryLoading,
            currentDealerId: (state) => state.dealer.currentDealerId,
            dateRange: (state) => state.metrics.dateRange,
            attribution: (state) => state.metrics.facebook.ads.attribution,
            campaignsSelected: (state) => state.metrics.facebook.ads.campaignsSelected
        }),
        headers() {
            return this.availableHeaders.filter(header => {
                return this.hideSpend ? (header.value !== 'spend') : true;
            });
        },
        vehiclesFormatted() {
            if(this.loadingVehicles) return [];
            this.initialData();
            const res = this.vehicleInsights.reduce((allInsights, insights) => {
                const vehicleId = insights.product_id.split(',')?.[0];
                const vehicle = this.vehicles.find(vehicle =>
                    vehicle._source.vehicle_export_id == vehicleId
                );

                if (!vehicle) {
                    return allInsights;
                }

                const insightsFormatted = formatInsightsData(insights, {
                    spendOverride: this.spendOverride,
                    attribution: this.attribution,
                    attributionWindows,
                    offlineEventTypes: [] // disable
                });

                const source = vehicle._source;

                const customFields = {
                    image: vehicle.fields.image[0],
                    condition: this.getVehicleCondition(source),
                    status: source.deleted_at ? 'Sold' : 'For Sale',
                    days_in_lot: moment(this.dateRange.endDate).diff(source.date_first_on_lot, 'days'),
                    days_in_buyerbridge: moment(this.dateRange.endDate).diff(source.created_at, 'days'),
                    content_views: insightsFormatted.content_views.value + insightsFormatted.on_site_content_views.value
                };

                const insightValue = {
                    ...source,
                    ...insightsFormatted,
                    ...customFields
                };

                allInsights.push(insightValue);
                this.updateStatsData(insightValue);
                return allInsights;
            }, []);

            this.updateStatsAvgData(res.length);
            return res;
        }
    },
    watch: {
        campaignsSelected() {
            this.getVehicleInsights();
        },
        metricsInventoryLoading() {
            this.getVehicleInsights();
        },
        currentDealerId() {
            // clear previously selected campaigns when changing dealer
            this.$store.commit(SET_FB_DEALER_CAMPAIGNS_SELECTED, []);
            this.getVehicleInsights();
        },
        dateRange() {
            this.getVehicleInsights();
        }
    },
    created() {
        this.getVehicleInsights();
    },
    methods: {
        initialData() {
            this.summaryData = {
                statsData: {
                    topImpressions: '',
                    topContentViews: '',
                    topClicks: '',
                    topLeads: '',
                    topFormLeads: ''
                },

                statsIcon: {
                    topImpressions: '',
                    topContentViews: '',
                    topClicks: '',
                    topLeads: '',
                    topFormLeads: '',
                },

                vehicleId: {
                    topImpressions: '',
                    topContentViews: '',
                    topClicks: '',
                    topLeads: '',
                    topFormLeads: ''
                },

                avgSpendPerVINData: {
                    used: 0,
                    new: 0,
                    total:0,
                    avg: 0,
                },
                avgDaysAdvertisedData: {
                    new: 0,
                    used: 0,
                    range: 0,
                    avg: 0,
                },
                avgVDPPerVINData: {
                    new: 0,
                    used: 0,
                    total: 0,
                    avg: 0,
                },
                avgFormLeads: {
                    new: 0,
                    used: 0,
                    total: 0,
                    avg: 0,
                }
            };

            this.days_in_buyerbridge_list = [];

            this.avgSpendPerVINDataNewCount = 0;
            this.avgDaysAdvertisedDataNewCount = 0;
            this.avgVDPPerVINDataNewCount = 0;
            this.avgSpendPerVINDataUsedCount = 0;
            this.avgDaysAdvertisedDataUsedCount = 0;
            this.avgVDPPerVINDataUsedCount = 0;
            this.topContentViews = 0;
            this.topImpressions = 0;
            this.topLeads = 0;
            this.topFormLeads = 0;
            this.topClicks = 0;
        },
        updateStatsAvgData(count) {
            if (count == 0) return;

            this.summaryData.avgSpendPerVINData.avg = this.summaryData.avgSpendPerVINData.total / count;
            this.summaryData.avgDaysAdvertisedData.avg = this.summaryData.avgDaysAdvertisedData.avg / count;
            this.summaryData.avgDaysAdvertisedData.range = `${Math.min.apply(Math, this.days_in_buyerbridge_list)} - ${Math.max.apply(Math, this.days_in_buyerbridge_list)}`;
            this.summaryData.avgVDPPerVINData.avg = this.summaryData.avgVDPPerVINData.total / count;
            this.summaryData.avgFormLeads.avg = this.summaryData.avgFormLeads.total / count;

            this.summaryData.avgSpendPerVINData.new = this.summaryData.avgSpendPerVINData.new / this.avgSpendPerVINDataNewCount;
            this.summaryData.avgDaysAdvertisedData.new = this.summaryData.avgDaysAdvertisedData.new / this.avgDaysAdvertisedDataNewCount;
            this.summaryData.avgVDPPerVINData.new = this.summaryData.avgVDPPerVINData.new / this.avgVDPPerVINDataNewCount;
            this.summaryData.avgFormLeads.new = this.summaryData.avgFormLeads.new / this.avgFormLeadsNewCount;

            this.summaryData.avgSpendPerVINData.used = this.summaryData.avgSpendPerVINData.used / this.avgSpendPerVINDataUsedCount;
            this.summaryData.avgDaysAdvertisedData.used = this.summaryData.avgDaysAdvertisedData.used / this.avgDaysAdvertisedDataUsedCount;
            this.summaryData.avgVDPPerVINData.used = this.summaryData.avgVDPPerVINData.used / this.avgVDPPerVINDataUsedCount;
            this.summaryData.avgFormLeads.used = this.summaryData.avgFormLeads.used / this.avgFormLeadsUsedCount;
        },
        updateStatsData(insightValue) {
            this.summaryData.avgSpendPerVINData.total += insightValue.spend.value;
            this.summaryData.avgDaysAdvertisedData.avg += insightValue.days_in_buyerbridge;
            this.summaryData.avgVDPPerVINData.total += insightValue.content_views;
            this.summaryData.avgFormLeads.total += insightValue.form_leads.value;

            if (insightValue.days_in_buyerbridge != 0) {
                this.days_in_buyerbridge_list.push(insightValue.days_in_buyerbridge);
            }

            if (insightValue.condition === 'New') {
                this.summaryData.avgSpendPerVINData.new += insightValue.spend.value;
                this.avgSpendPerVINDataNewCount += 1;

                this.summaryData.avgDaysAdvertisedData.new += insightValue.days_in_buyerbridge;
                this.avgDaysAdvertisedDataNewCount += 1;

                this.summaryData.avgVDPPerVINData.new += insightValue.content_views;
                this.avgVDPPerVINDataNewCount += 1;

                this.summaryData.avgFormLeads.new += insightValue.form_leads.value;
                this.avgFormLeadsNewCount += 1;
            } else if ((insightValue.condition === 'Used') || (insightValue.condition === 'CPO')) {
                this.summaryData.avgSpendPerVINData.used += insightValue.spend.value;
                this.avgSpendPerVINDataUsedCount += 1;

                this.summaryData.avgDaysAdvertisedData.used += insightValue.days_in_buyerbridge;
                this.avgDaysAdvertisedDataUsedCount += 1;

                this.summaryData.avgVDPPerVINData.used += insightValue.content_views;
                this.avgVDPPerVINDataUsedCount += 1;

                this.summaryData.avgFormLeads.used += insightValue.form_leads.value;
                this.avgFormLeadsUsedCount += 1;
            }

            if (insightValue.content_views > this.topContentViews) {
                this.topContentViews = insightValue.content_views;
                this.summaryData.statsData.topContentViews = `${insightValue.year} ${insightValue.make_name} ${insightValue.model_name}`;
                this.summaryData.statsIcon.topContentViews = insightValue.body_name;
                this.summaryData.vehicleId.topContentViews = insightValue.vehicle_id;
            }

            if (insightValue.impressions.value > this.topImpressions) {
                this.topImpressions = insightValue.impressions.value;
                this.summaryData.statsData.topImpressions = `${insightValue.year} ${insightValue.make_name} ${insightValue.model_name}`;
                this.summaryData.statsIcon.topImpressions = insightValue.body_name;
                this.summaryData.vehicleId.topImpressions = insightValue.vehicle_id;
            }

            if (insightValue.leads.value > this.topLeads) {
                this.topLeads = insightValue.leads.value;
                this.summaryData.statsData.topLeads = `${insightValue.year} ${insightValue.make_name} ${insightValue.model_name}`;
                this.summaryData.statsIcon.topLeads = insightValue.body_name;
                this.summaryData.vehicleId.topLeads = insightValue.vehicle_id;
            }

            if (insightValue.clicks.value > this.topClicks) {
                this.topClicks = insightValue.clicks.value;
                this.summaryData.statsData.topClicks = `${insightValue.year} ${insightValue.make_name} ${insightValue.model_name}`;
                this.summaryData.statsIcon.topClicks = insightValue.body_name;
                this.summaryData.vehicleId.topClicks = insightValue.vehicle_id;
            }

            if (insightValue.form_leads.value > this.topFormLeads) {
                this.topFormLeads = insightValue.form_leads.value;
                this.summaryData.statsData.topFormLeads = `${insightValue.year} ${insightValue.make_name} ${insightValue.model_name}`;
                this.summaryData.statsIcon.topFormLeads = insightValue.body_name;
                this.summaryData.vehicleId.topFormLeads = insightValue.vehicle_id;
            }
        },
        async getVehicleInsights() {
            try {
                // Get Insights From FB
                this.loadingVehicles = true;
                this.showLoader = true;
                this.progressMessage = 'Loading data from Meta...';
                this.vehicleInsights = [];
                this.vehicles = [];

                const dealerId = this.currentDealerId;
                const { startDate, endDate } = this.dateRange;

                const config = {
                    dealerId,
                    startDate,
                    endDate,
                    attributionWindows,
                    campaigns: this.campaignsSelected.map(campaign => campaign.id)
                };
                if(this.noData) {
                    return false;
                }
                const vehicleInsights = await getDealerInventoryInsights(config);

                this.progressMessage = 'Almost there, get ready!';

                const vehicleIds = vehicleInsights.map(vehicle => {
                    return vehicle.product_id.split(',')?.[0];
                });

                const dealerVehiclesResponse = await getDealerVehiclesById({ vehicleIds, dealerId });
                this.vehicleInsights = vehicleInsights;
                this.vehicles = dealerVehiclesResponse.data.hits.hits;
            } catch (error) {
                console.error('Error loading vehicle data', error.response || error);
            } finally {
                this.loadingVehicles = false;
            }
        },
        getVehicleCondition(vehicle) {
            if (vehicle.certified) {
                return 'CPO';
            }
            return vehicle.used ? 'Used' : 'New';
        },
        exportCSV() {
            const options = {
                fieldSeparator: ',',
                quoteStrings: '"',
                decimalSeparator: '.',
                showLabels: true,
                showTitle: false,
                useTextFile: false,
                useBom: true,
                useKeysAsHeaders: true,
                filename: `vehicle_performance_${new Date().getTime()}`
            };

            const csvExporter = new ExportToCsv(options);
            const result = this.vehiclesFormatted.map(vehicle => {

                return {
                    vin: vehicle.vin,
                    condition: vehicle.condition,
                    year: vehicle.year,
                    make: vehicle.make_name,
                    model: vehicle.model_name,
                    trim: vehicle.trim_name,
                    price: this.$options.filters.numFormat(vehicle.price, '$0,0') ,
                    spend: vehicle.spend.formatted,
                    impressions: vehicle.impressions.formatted,
                    clicks: vehicle.clicks.formatted,
                    content_views: vehicle.content_views,
                    form_leans: vehicle.form_leads.formatted,
                    website_leads: vehicle.website_leads.formatted,
                    leads: vehicle.leads.formatted,
                    days_in_lot: vehicle.days_in_lot,
                    days_in_buyerbridge: vehicle.days_in_buyerbridge,
                    status: vehicle.status
                };
            });
            csvExporter.generateCsv(result);
        },
        showVehiclePanel(vehicle) {
            this.panelVehicleID = vehicle.vehicle_id;
            this.showPanelVehicleDetail = true;
        },
    }
};
</script>
<style lang="scss" scoped>
.vin-img {
    box-shadow: 0 0 4px 0 rgba(0,0,0,0.50);
}
.vin-sold {
    width:45px;
    height: auto;
}
</style>
<style lang="scss">
.bottom-border {
    border-bottom: 1px solid rgba(#8F9EA6, .2);
    padding-bottom: 5px;
    margin-bottom: 5px;
}
.stacked-metrics {
    div:first-child {
        border-bottom: 1px solid #8F9EA6;
        margin-bottom: -1px;
    }
    div:last-child {
        border-top: 1px solid #8F9EA6;
    }
}
</style>

