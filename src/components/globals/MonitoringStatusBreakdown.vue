<template>
    <div>
        <template v-if="activeMonitors.length">
            <data-field
                v-for="monitor in activeMonitors"
                :key="monitor.id"
                no-indent>
                <template #label>
                    {{ monitor.label }}
                </template>
                <div
                    v-for="(alert, key) in monitor.alerts"
                    :key="key"
                    class="mb-2">
                    <status-field color="red">
                        <span>
                            <strong>{{ getAlertLabel(alert) }}</strong>
                            {{ alert.message }}
                        </span>
                    </status-field>
                </div>
            </data-field>
        </template>
        <template v-else>
            <status-field color="green">
                All clear!
            </status-field>
        </template>
    </div>
</template>

<script>
import DataField from './DataField';
import StatusField from './StatusField';
import monitors from '../../helpers/monitors';
import errorTypes from '../../helpers/errorTypes';


export default {
    components: {
        DataField,
        StatusField,
    },
    props: {
        alerts: {
            type: Array,
            default: () => []
        },
    },
    data() {
        return {};
    },
    computed: {
        activeMonitors() {

            // Loop through each monitor to determine if there's
            // active alerts then reformat them
            const newMonitors = [];
            monitors.forEach(monitor => {

                // Filter out only this monitor's alerts
                const monitorAlerts = this.alerts.filter(alert => {
                    return (alert.monitor_id === monitor.id);
                });

                // If there's no alerts for this monitor there's nothing to do!
                if (!monitorAlerts.length) {
                    return;
                }

                // Push up the new monitor
                newMonitors.push({
                    ...monitor,
                    alerts: monitorAlerts,
                });
            });


            return newMonitors;
        }
    },
    methods: {
        getAlertLabel(alert) {
            const errorType = errorTypes.find(errorType => {
                return (errorType.id === alert.error_type_id);
            });

            // Use the code if nothing was found
            if (!errorType) {
                return alert.error_type_code;
            }

            return errorType.label;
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
