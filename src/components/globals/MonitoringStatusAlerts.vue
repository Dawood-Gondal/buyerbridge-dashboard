<template>
    <div>
        <template v-if="currentAlerts.length">
            <ul>
                <li
                    v-for="(alert, key) in currentAlerts"
                    :key="key">
                    <p>
                        <status-field
                            color="red">
                            <span>
                                <strong>{{ getAlertLabel(alert) }}</strong>
                            </span>
                        </status-field>
                    </p>
                    <p v-if="alert.message">
                        {{ alert.message }}
                    </p>
                </li>
            </ul>
        </template>
        <template v-else>
            <status-field color="green">
                All clear!
            </status-field>
        </template>
    </div>
</template>

<script>
import errorTypes from '../../helpers/errorTypes';
import StatusField from './StatusField';

export default {
    components: {
        StatusField,
    },
    props: {
        monitorGroup: {
            type: Object,
            default: null,
        },
        alerts: {
            type: Array,
            default: () => []
        },
    },
    data() {
        return {};
    },
    computed: {
        currentAlerts() {
            // If the user didn't specify a monitoring group
            // just return every alert
            if (!this.monitorGroup) {
                return this.alerts;
            }

            // Otherwise filter by the specified monitoring group
            return this.alerts.filter(alert => {
                return (alert.monitor_id === this.monitorGroup.id);
            });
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
