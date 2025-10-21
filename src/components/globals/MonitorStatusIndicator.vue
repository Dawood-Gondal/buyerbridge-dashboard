<template>
    <div
        class="status-tooltip">
        <span
            :class="{'status-icon-only': !label, 'status-icon-active': isActive}"
            @click="selectGroup">
            <status-field
                :color="getColor">
                <span v-if="label"><strong>{{ label }}:</strong> {{ monitorData.messages.join(', ') }}</span>
            </status-field>
        </span>
    </div>
</template>

<script>
import StatusField from './StatusField.vue';
import monitors from '../../helpers/monitors';

export default {
    components: {
        StatusField,
    },
    props: {
        label: {
            type: String,
            default: null
        },
        props: {
            type: Object,
            default: null,
        },
        selectedGroupName: {
            type: String,
            default: null,
        },
        selectedDealer: {
            type: Object,
            default: null,
        },
        monitorItem: {
            type: Object,
            default: null,
        },
        clickable: {
            type: Boolean,
            default: true,
        },
        dealer: {
            type: Object,
            default: null,
        },
    },
    data() {
        return {
            positionLeft: true,
            positionRight: false,
            isActive: false,
        };
    },
    computed: {
        monitorData() {
            return this.getMonitorDataForName(this.groupName);
        },
        getColor() {
            return this.monitorData ? 'red' : 'green';
        },
    },
    watch: {
        selectedGroupName() {
            this.checkActiveClass();
        },

        selectedDealer() {
            if (!this.selectedDealer) {
                return;
            }

            this.checkActiveClass();
        },
        props() {
            this.checkActiveClass();
        }
    },
    created() {
        this.groupName = this.monitorItem.label;
    },
    methods: {
        selectGroup() {
            if (!this.clickable) {
                return;
            }
            this.$emit('click', this.groupName, this.props);
        },
        getMonitorDataForName(groupName) {
            if (!this.dealer.alerts) {
                return;
            }

            const dataObj = monitors.find(it => groupName === it.label);
            const mDataObj = this.dealer.alerts.data.find(it => groupName === it.monitor_name);
            if (!dataObj || !mDataObj) {
                return;
            }

            return {
                messages: mDataObj.message,
                name: this.groupName
            };
        },
        checkActiveClass() {
            if (!this.props.expanded) {
                this.isActive = false;
            } else {
                this.isActive = this.groupName === this.selectedGroupName;
            }
        }
    },
    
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

.status-field {
    i {
        margin-bottom: 0px;
    }
}

.v-tooltip__content.status-tooltip {
    padding-left: 40px;
    pointer-events: none;
    ul {
        list-style-type: none;
        padding-left: 0;
        li {
            margin-bottom: 10px;
            &:last-child {
                margin-bottom: 0;
            }
            p {
                margin-bottom: 0;
            }
        }
    }

    .status-field {
        i {
            margin-right: 5px;
            margin-left: -23px;
        }
    }
}
</style>