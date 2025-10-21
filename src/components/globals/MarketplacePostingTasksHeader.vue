<template>
    <div
        class="tasks-header"
        :class="{
            'tasks-header--dealer-level': isDealerLevel
        }">
        <div class="stats">
            <div class="layout">
                <div class="flex xs12 text-center">
                    <p v-if="!isDealerLevel">
                        TOTAL
                    </p>
                </div>
            </div>
            <div
                v-if="isDealerLevel"
                class="layout">
                <div class="flex xs12">
                    <market-stats
                        title="Total Pending Tasks"
                        class="pt-0"
                        style="width: 150px;"
                        :metric="operationsStats.total | numFormat(numberFormats.number)" />
                </div>
            </div>
            <div
                v-else
                class="layout">
                <div class="flex xs6">
                    <market-stats
                        title="Dealers"
                        class="pt-0"
                        :metric="value.dealers_total | numFormat(numberFormats.number)" />
                </div>
                <div class="flex xs6">
                    <market-stats
                        title="Tasks"
                        class="pt-0"
                        :metric="operationsStats.total | numFormat(numberFormats.number)" />
                </div>
            </div>
            <div class="layout">
                <div class="flex xs12 text-center">
                    <p class="grey--text">
                        <em>Updated 4 times per day</em>
                    </p>
                </div>
            </div>
        </div>
        <div class="actions">
            <div
                v-if="operationsStats"
                class="chart-container">
                <horizontal-bar-chart
                    :items="barChartItems"
                    @click="handleChartClick" />
            </div>
            <styled-button
                class="start-posting"
                @click="$emit('start-posting', { operation: null })">
                START POSTING
            </styled-button>
        </div>
    </div>
</template>

<script>
import StyledButton from '@/components/globals/StyledButton';
import MarketStats from '@/components/globals/MarketStats';
import HorizontalBarChart from '@/components/globals/HorizontalBarChart';
import getNumberFormats from '@/helpers/numberFormats';

export default {
    components: {
        HorizontalBarChart,
        MarketStats,
        StyledButton
    },
    props: {
        value: {
            type: Object,
            required: true
        },

        isDealerLevel: {
            type: Boolean,
            default: false,
        }
    },
    data() {
        return {
            numberFormats: getNumberFormats(),
            totalDealers: 20,
            totalTasks: 200,
            updatedAt: new Date(),
        };
    },
    computed: {
        operationsStats() {
            if (!this.value) {
                return null;
            }

            // Reassign to avoid the "delete" keyword getting flagged
            const adds = this.value?.operations?.add || 0;
            const updates = this.value?.operations?.update || 0;
            const deletes = this.value?.operations?.delete || 0;

            return {
                adds,
                updates,
                deletes,
                total: adds + updates + deletes
            };
        },
        barChartItems() {
            const { adds, updates, deletes } = this.operationsStats;

            return [{
                label: 'Add',
                value: adds,
                color: '#7ED321',
                operation: 'adds'
            },{
                label: 'Update',
                value: updates,
                color: '#BD10E0',
                operation: 'updates'
            },{
                label: 'Delete',
                value: deletes,
                color: '#F5A623',
                operation: 'deletes'
            }];
        }
    },
    methods: {
        handleChartClick(index) {
            const { operation } = this.barChartItems[index];
            const map = {
                adds: 'add',
                updates: 'update',
                deletes: 'delete'
            };
            this.$emit('start-posting', {
                operation: map[operation]
            });
        }
    }
};
</script>

<style lang="scss" scoped>
.tasks-header {
    padding: 10px 0 30px;
    @media (min-width: $bp-md) {
        display: flex;
        align-items: center;
    }
}
.stats {
    margin-bottom: 30px;
    @media (min-width: $bp-md) {
        margin-bottom: 0;
    }
}
.actions {
    display: flex;
    flex: 1;
    align-items: flex-end;
    margin-bottom: 30px;
    @media (min-width: $bp-md) {
        margin-left: 40px;
        margin-bottom: 0;
    }
}
.chart-container {
    flex: 1;
}
.start-posting {
    white-space: nowrap;
    margin-left: 40px;
}
</style>

<style lang="scss">
.tasks-header:not(.tasks-header--dealer-level) .stats {
    .stats-element-title {
        span {
            color:#848484;
        }
    }
}
</style>

