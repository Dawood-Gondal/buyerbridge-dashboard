<template>
    <div class="attribution-matrix">
        <div class="attribution-matrix-header">
            <h3>
                Attribution Window - {{ type | capitalize }}: 
                <span> 
                    {{ attribution[type].view }} view /
                    {{ attribution[type].click }} click
                </span>
            </h3>
        </div>
        <table 
            class="attribution-matrix-table"
            :style="{ minWidth }">
            <thead>
                <tr>
                    <th />
                    <th :style="{ width: '25%' }">
                        1 DAY
                    </th>
                    <th :style="{ width: '25%' }">
                        7 DAYS
                    </th>
                    <th :style="{ width: '25%' }">
                        28 DAYS{{ type == TYPE_WEBSITE ? '*' : '' }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Viewed</td>
                    <td
                        v-for="window in attributionWindows"
                        :key="`${window}-view`"
                        :class="{
                            'has-value': attributionMetrics.view[window] !== null,
                            'active-window': attribution[type].view == window
                        }">
                        <span v-if="attributionMetrics.view[window] !== null">
                            {{ attributionMetrics.view[window].formatted }}
                        </span>
                        <span v-else>/</span>
                    </td>
                </tr>
                <tr>
                    <td>Clicked</td>
                    <td
                        v-for="window in attributionWindows"
                        :key="`${window}-click`"
                        :class="{
                            'has-value': attributionMetrics.click[window] !== null,
                            'active-window': attribution[type].click == window
                        }">
                        <span v-if="attributionMetrics.click[window] !== null">
                            {{ attributionMetrics.click[window].formatted }}
                        </span>
                        <span v-else>/</span>
                    </td>
                </tr>
            </tbody>
        </table>
        <div 
            v-if="type == TYPE_WEBSITE"
            class="attribution-matrix-footer">
            *28 day attribution for website events may not be fully accurate.
        </div>
    </div>
</template>

<script>
import { ATTRIBUTION_1D, ATTRIBUTION_7D, ATTRIBUTION_28D } from '@/helpers/globals';
import { mapState } from 'vuex';

const TYPE_WEBSITE = 'website';
const TYPE_OFFLINE = 'offline';

export default {
    props: {
        type: {
            type: String,
            required: true,
            validator(value) {
                return (
                    value == TYPE_WEBSITE ||
                    value == TYPE_OFFLINE
                );
            }
        },
        metrics: {
            type: Object,
            required: true
        },
        metricKey: {
            type: String,
            required: true
        },
        minWidth: {
            type: String,
            default: '300px'
        }
    },
    data() {
        return {
            attributionWindows: [ ATTRIBUTION_1D, ATTRIBUTION_7D, ATTRIBUTION_28D ],
            TYPE_WEBSITE,
            TYPE_OFFLINE
        };
    },
    computed: {
        ...mapState({
            attribution: (state) => state.metrics.facebook.ads.attribution,
        }),
        attributionMetrics() {
            const metrics = {
                view: {},
                click: {}
            };

            const getMetric = (suffix) => {
                return this.metrics[`${this.metricKey}_${suffix}`] || null;
            };

            metrics.view = this.attributionWindows.reduce((obj, window) => {
                obj[window] = getMetric(window + '_view');
                return obj;
            }, {});

            metrics.click = this.attributionWindows.reduce((obj, window) => {
                obj[window] = getMetric(window + '_click');
                return obj;
            }, {});

            return metrics;
        }
    }
};
</script>

<style lang="scss" scoped>
.attribution-matrix-header {
    border-bottom: 1px solid $loblolly;
    font-size: 0.8rem;
    margin-bottom: 1.5rem;
    h3 {
        color: $gray-dark;
        padding: 0 0 0.5rem;
    }
    span {
        color: $light-blue-text
    }
}
.attribution-matrix-table {
    border-collapse: collapse;
    width: 100%;
    th {
        font-weight: normal;
        font-size: 0.9rem;
        padding-bottom: 10px;
    }
    td {
        color: $light-blue-text;
        font-size: 1.3rem;
        font-weight: 600;
        border-right: 1px solid $loblolly;
        padding: 0;
        vertical-align: middle;
        text-align: center;
        &:first-child {
            text-transform: uppercase;
            font-size: 0.9rem;
            color: $gray-dark;
            text-align: right;
            font-weight: normal;
            border-right: none;
            overflow: hidden;
            white-space: nowrap;
        }
        &:last-child {
            border-right: none;
        }
        &.active-window {
            span::after {
                content: '';
                position: absolute;
                display: block;
                z-index: -1;
                top: 50%;
                left: 50%;
                height: 40px;
                width: 40px;
                background-color: rgba($light-blue-text, 0.2);
                border-radius: 100%;
                transform: translate(-50%, -50%);
            }
        }
        span {
            position: relative;
            display: inline-block;
            z-index: 10;
            padding: 10px;
        }
    }
    tr:last-child {
        td {
            border-top: 1px solid $loblolly;
        }
    }
}
.attribution-matrix-footer {
    margin-top: 1.5rem;
    text-align: center;
    font-size: 0.8rem;
    font-style: italic;
    color: $gray;
}
</style>