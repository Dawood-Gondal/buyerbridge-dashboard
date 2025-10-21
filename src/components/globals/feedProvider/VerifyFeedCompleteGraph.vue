<template>
    <div class="layout wrap align-center ma-2">
        <div class="flex xs12 md6 pt-5">
            <div class="layout">
                <div class="flex xs12">
                    <market-stats
                        title="TOTAL VEHICLES"
                        class="pt-0"
                        :metric="totalVehicles | numFormat(numberFormats.number)" />
                </div>
            </div>
            <div class="layout">
                <div class="flex xs6">
                    <market-stats
                        title="In Feed"
                        class="pt-0 fb-sm-catagory"
                        :metric="inFeedCount || 'XXXXX'" />
                </div>
                <div class="flex xs6">
                    <market-stats
                        title="Rejected"
                        class="pt-0 fb-sm-catagory"
                        :metric="rejectedCount || 'XXXXX'" />
                </div>
            </div>
        </div>
        <div class="flex xs12 md6 pie-chart">
            <div class="pie-chart-container">
                <apex-chart
                    ref="chart"
                    type="donut"
                    :options="chartOptions"
                    :series="chartSeries"
                    :height="200"
                    :width="250" />
                <div class="chart-legend">
                    <div class="chart-legend-inner">
                        <div>
                            <p>
                                New
                                <span
                                    :style="{
                                        color: colors.purpleLight
                                    }">
                                    {{ newCount }}
                                </span>
                            </p>
                        </div>
                        <div>
                            <p>
                                USED
                                <span
                                    :style="{
                                        color: colors.greenLight
                                    }">
                                    {{ usedCount }}
                                </span>
                            </p>
                        </div>
                        <div>
                            <p>
                                CPO
                                <span
                                    :style="{
                                        color: colors.orange
                                    }">
                                    {{ cpoCount }}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import ApexChart from 'vue-apexcharts';
import MarketStats from '@/components/globals/MarketStats';
import getNumberFormats from '@/helpers/numberFormats';
import colors from '@/helpers/colors';

export default {
    name: 'VerifyFeedCompleteGraph',
    components: {
        ApexChart,
        MarketStats,
    },
    props: {
        value: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            colors,
            numberFormats: getNumberFormats(),
            chartOptions: {
                chart: {
                    type: 'donut',
                },
                plotOptions: {
                    pie: {
                        donut: {
                            size: '70%'
                        }
                    }
                },
                legend: {
                    show: false
                },
                dataLabels: {
                    enabled: false
                },
                colors: [colors.purpleLight, colors.greenLight, colors.orange],
                labels: ['New', 'Used', 'CPO']
            },
        };
    },
    computed: {
        inFeedCount() {
            return this.value?.in_feed || '' ;
        },
        rejectedCount() {
            return this.value?.rejected || '' ;
        },
        totalVehicles() {
            console.log(this.value);
          return this.value?.total || 0;
        },
        usedCount() {
            return this.value?.used || 0;
        },
        cpoCount() {
            return this.value?.cpo || 0;
        },
        newCount() {
            return this.value?.new || 0;
        },
        chartSeries() {
            const series = [
                this.newCount,
                this.usedCount,
                this.cpoCount
            ];
            return series;
        },
    },
};
</script>

<style lang="scss" scoped>
.filtered-data {
    display: flex;

}

.pie-chart {
    text-align: center;
    @media (min-width: $bp-md) {
        text-align: left;
    }
    .pie-chart-container {
        position: relative;
        margin-bottom: -12px;
        width: 250px;
        text-align: center;
        display: inline-block;
        @media (min-width: $bp-md) {
            display: block;
        }
        .chart-legend {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100px;
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .chart-legend-inner {
            width: 100%;
            text-align: center;
            div {
                margin-bottom: 5px;
                align-items: center;
                &:last-child {
                    margin-bottom: 0;
                }
                span {
                    width: 48%;

                    &:first-child {
                        text-align: right;
                    }
                    &:last-child {
                        font-weight: 700;
                        font-size: 18px;
                    }
                }
            }
        }
    }
}
.fb-sm-catagory {
    font-size:10px;
}
</style>


