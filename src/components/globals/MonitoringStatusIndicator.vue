<template>
    <div @click="$emit('click')">
        <styled-tooltip content-class="status-tooltip">
            <template #content>
                <monitoring-status-alerts
                    :alerts="alerts"
                    :monitor-group="monitorGroup" />
            </template>
            <status-field
                :color="color" />
        </styled-tooltip>
    </div>
</template>

<script>
import StatusField from './StatusField';
import StyledTooltip from './StyledTooltip';
import MonitoringStatusAlerts from './MonitoringStatusAlerts';

export default {
    components: {
        MonitoringStatusAlerts,
        StatusField,
        StyledTooltip
    },
    props: {
        monitorGroup: {
            type: Object,
            default: null,
        },
        alerts: {
            type: Array,
            default: () => [],
        },
    },
    data() {
        return {};
    },
    computed: {
        color() {

            // Determine if there's any active alerts for this monitor
            const isActive = this.alerts.some(alert => {
                return (alert.monitor_id === this.monitorGroup.id);
            });

            return isActive ? 'red' : 'green';
        }
    }
};
</script>

<style lang="scss">
.status-icon-only {
    padding: 5px;
}

.status-icon-active {
    border:1px solid #909ea7;
    border-radius: 15px;
    display: inline-block;
    height: 27px;
}
</style>
