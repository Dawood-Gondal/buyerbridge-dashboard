<template>
    <div class="layout wrap align-center ma-5">
        <div class="flex xs12 md2 pt-5">
            <div class="layout">
                <div class="flex xs12">
                    <market-stats
                        title="TOTAL VEHICLES IN MARKETPLACE"
                        class="pt-0"
                        :metric="totalVehicles | numFormat(numberFormats.number)" />
                </div>
            </div>
        </div>
        <div class="flex xs12 md3 pie-chart">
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
                                USED<br>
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
                                CPO<br>
                                <span
                                    :style="{
                                        color: colors.purpleLight
                                    }">
                                    {{ cpoCount }}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex xs12 md6 pt-5">
            <div class="filtered-data">
                <market-stats
                    title="FILTERED FROM MARKETPLACE"
                    class="pt-0 filtered-from"
                    :metric="filteredFrom | numFormat(numberFormats.number)" />
                <div class="filtered-bracket" />
                <div class="filtered-reasons">
                    <div
                        v-for="([reason, count]) in Object.entries(filteredReasons)"
                        :key="reason"
                        class="filtered-reasons-row">
                        <span>{{ count }}</span>
                        <span>{{ reason }}</span>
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
import { isEmpty } from 'lodash';

export default {
    name: 'ActiveListingsHeader',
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
            updatedAt: new Date(),
            filteredReasons: null,
            filteredReasonsMore: null,
            filteredReasonsMoreShow: false,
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
                colors: [colors.greenLight, colors.purpleLight],
                labels: ['Used', 'CPO']
            },
        };
    },
    computed: {
        totalVehicles() {
          return this.value?.published_listings || 0;
        },
        usedCount() {
            return this.value?.published_listings_used_certified?.USED || 0;
        },
        cpoCount() {
            return this.value?.published_listings_used_certified?.CPO || 0;
        },
        filteredFrom() {
            return Object.values(this.value?.filtered_vehicle_reasons).reduce((total, value) => {
                return total += value;
            }, 0);
        },
        chartSeries() {
            const series = [
                this.usedCount,
                this.cpoCount
            ];
            return series;
        },
    },
    watch: {
        value: {
            handler() {
                const reasons = {};
                const moreReasons = {};

                const truncateAt = 5;

                Object.entries(this.value.filtered_vehicle_reasons).forEach(([reason, count], index) => {
                    if (index < truncateAt) {
                        reasons[reason] = count;
                    } else {
                        moreReasons[reason] = count;
                    }
                });

                this.filteredReasons = isEmpty(reasons) ? null : reasons;
                this.filteredReasonsMore = isEmpty(moreReasons) ? null : moreReasons;
            },
            immediate: true
        }
    }
};
</script>

<style lang="scss" scoped>
.filtered-data {
    display: flex;

}

.filtered-bracket {
    position: relative;
    width: 20px;
    min-width: 20px;
    border-color: $gray-light;
    border-style: solid;
    border-width: 0;
    border-left-width: 1px;
    border-top-width: 1px;
    border-bottom-width: 1px;
    margin: 0 30px 0 40px;
    &::before {
        content: '';
        position: absolute;
        width: 20px;
        top: 50%;
        right: calc(100% + 1px);
        display: block;
        border-top: 1px solid $gray-light;
    }
}

.filtered-from {
    min-width: 110px;
}

.filtered-reasons {
    align-self: center;
    display: table;

}

.filtered-reasons-row {
    margin-bottom: 5px;
    display: table-row;
    &:last-child {
        span {
            padding-bottom: 0;
        }
    }
    span {
        display: table-cell;
        vertical-align: middle;
        line-height: 16px;
        padding-bottom: 10px;
        &:first-child {
            color: $warning-500;
            font-weight: 600;
            font-size: 15px;
            padding-right: 15px;

        }
        &:last-child {
            color: $gray-dark;
        }
    }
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
                        font-size: 24px;
                    }
                }
            }
        }
    }
}
.filtered-from {
    h4.light-blue--text {
        color: $warning-500 !important;
    }
}
</style>

