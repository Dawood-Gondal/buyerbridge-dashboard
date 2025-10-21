<template>
    <styled-card class="flex ma-3 xs12">
        <template #heading>
            Metric Comparison
        </template>

        <loader
            v-if="metricsLoading"
            class="mb-5" />

        <template v-else-if="hasMetrics">
            <div class="layout justify-center justify-center align-center ma-5">
                <div>
                    <v-select
                        v-model="leftSelectedValue"
                        :items="leftSelect"
                        label="Select"
                        outline
                        solo
                        flat
                        small
                        return-object
                        class="left-select metric-select" />
                </div>
                <div class="px-5 text-xs-center">
                    VS
                </div>
                <div>
                    <v-select
                        v-model="rightSelectedValue"
                        :items="rightSelect"
                        label="Select"
                        outline
                        solo
                        flat
                        small
                        return-object
                        class="right-select metric-select" />
                </div>
            </div>
            <div class="ma-4">
                <apex-chart
                    chart="line"
                    :height="420"
                    :options="options"
                    :series="series" />
            </div>
        </template>
        <div
            v-else
            class="no-data">
            <p>No Data Available for the selected dealer &amp; date range</p>
        </div>
    </styled-card>
</template>

<script>
import Loader from '@/components/globals/Loader';
import StyledCard from '@/components/globals/StyledCard';
import ApexChart from 'vue-apexcharts';
import { mapGetters, mapState } from 'vuex';
import { leftOptions, rightOptions, chartConfig } from './graphData';

export default {
    name: 'MarketplaceStatsGraph',
    components: {
        Loader,
        StyledCard,
        ApexChart
    },
    data() {
        return {
            leftSelect: leftOptions,
            leftSelectedValue: leftOptions[0],
            leftSeries: [],
            rightSelect: rightOptions,
            rightSelectedValue: rightOptions[1],
            rightSeries: [],
            options: chartConfig,
            series: [
                {
                    name: 'Listing Views',
                    data: [[]]
                },
                {
                    name: 'Initial Marketplace Messages',
                    data: [[]]
                }
            ]
        };
    },
    computed: {
        ...mapState('metrics/facebook/marketplace', {
            metricsIntervals: state => state.metricsIntervals
        }),
        ...mapGetters('metrics/facebook/marketplace', [
            'metricsLoading',
            'hasMetrics'
        ])
    },
    watch: {
        leftSelectedValue() {
            this.updateLeftSelectData();
        },
        rightSelectedValue() {
            this.updateRightSelectData();
        },
        metricsIntervals: {
            handler() {
                this.updateLeftSelectData();
                this.updateRightSelectData();
            },
            deep: true,
            immediate: true
        }
    },
    methods: {
        updateLeftSelectData() {

            // Disable the seletion on the right so we can't compare the same metric
            this.rightSelect.forEach(item => {
                item.disabled = item.value === this.leftSelectedValue.value;
            });

            // Retrieve the selected field from the data
            const leftSeriesData = this.metricsIntervals.map(item => {

                console.log(item);

                return [
                    new Date(item.key),
                    item[this.leftSelectedValue.value].value
                ];
            });

            // Copy the original series into a new array so we
            // can force a state update in the chart
            const newSeries = [...this.series];
            newSeries[0] = {
                data: leftSeriesData,
                name: this.leftSelectedValue.text
            };

            this.series = newSeries;
        },
        updateRightSelectData() {
            // Disable the seletion on the left so we can't compare the same metric
            this.leftSelect.forEach(item => {
                item.disabled = item.value === this.rightSelectedValue.value;
            });

            // Retrieve the selected field from the data
            const rightSeriesData = this.metricsIntervals.map(item => {
                return [
                    new Date(item.key),
                    item[this.rightSelectedValue.value].value
                ];
            });

            // Copy the original series into a new array so we
            // can force a state update in the chart
            const newSeries = [...this.series];
            newSeries[1] = {
                data: rightSeriesData,
                name: this.rightSelectedValue.text
            };

            this.series = newSeries;
        }
    }
};
</script>

<style lang="scss" scoped>
.no-data {
    padding: 30px;
    text-align: center;
    font-style: italic;
}
</style>