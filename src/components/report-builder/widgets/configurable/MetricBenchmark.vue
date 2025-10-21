<template>
    <div class="metric-benchmark">
        <p
            v-if="title"
            class="chart-title">
            {{ title }}
        </p>
        <div class="legend">
            <span
                class="metric"
                :class="{primary}">{{ metricName }}</span>
        </div>
        <apex-chart
            ref="chart"
            chart="line"
            :height="200"
            :options="optionsWithColor"
            :series="series" />
    </div>
</template>

<script>
import ApexChart from 'vue-apexcharts';
export default {
    name: 'MetricBenchmark',
    components: {
        ApexChart
    },
    props: {
        title: {
            type: String,
            default: ''
        },
        primary: {
            type: Boolean,
            default: false
        },
        metricName: {
            type: String,
            required: true
        },
        metricKey: {
            type: String,
            required: true
        },
        seriesData: {
            type: Array,
            required: true
        }
    },
    data() {
        return {
            options: {
                chart: {
                    id: 'metric-comparison',
                    type: 'line',
                    toolbar: {
                        show: false
                    },
                    dataLabels: {
                        enabled: true
                    },
                    height: 300
                },
                colors: ['#7FDDFE', '#E350B4'],
                xaxis: {
                    type: 'datetime',
                    labels: {
                        trim: true,
                        style: {
                            colors: '#8f9ea6'
                        }
                    }
                },
                grid: {
                    borderColor: '#929292',
                    strokeDashArray: 4,
                },
                stroke: {
                    width: 2
                },
                markers: {
                    size: 3,
                    colors: ['#FFFFFF', '#FFFFFF'],
                    strokeColors: [this.color],
                    strokeWidth: 2,
                    fillOpacity: 0
                },
                legend: {
                    show: false
                },
                yaxis: {
                    labels: {
                        style: {
                            color: '#8f9ea6'
                        },
                        formatter: (val) => {
                            if(val > 1000) {
                                return (val/1000) + 'k';
                            } else {
                                return Math.round(val);
                            }
                        }
                    }
                }
            }
        };
    },
    computed: {
        metricData() {
            return this.seriesData.map(item => {
                return [
                    new Date(item?.date_start?.value || item.date.formatted),
                    item[this.metricKey].value
                ];
            });
        },
        series() {
            return [
                {
                    name: this.metricName,
                    data: this.metricData
                }
            ];
        },
        optionsWithColor() {
            let colorOptions = { ...this.options };
            colorOptions.colors = this.primary ? ['#7FDDFE'] : ['#E350B4'];
            colorOptions.markers.strokeColors = this.primary ? ['#7FDDFE'] : ['#E350B4'];
            return colorOptions;
        }
    }
};
</script>

<style lang="scss" scoped>
.chart-title {
    font-size: 20px;
    font-weight: 600;
    text-transform: uppercase;
    color: $gray;
}
.legend {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    .metric {
        position: relative;
        margin: 0 45px;
        padding: 0 40px;
        border-radius: 4px;
        overflow: hidden;
        background: #3F4649 !important;
        text-transform: uppercase;
        font-size: 12px;
        font-weight: 500;
        color: $white;
        &::before {
            position: absolute;
            top: 0;
            left: 0;
            display: block;
            background: #E350B4;
            content: '';
            height: 100%;
            width: 10px;
        }
        &.primary::before {
            background: #7FDDFE;
        }
    }
}
</style>