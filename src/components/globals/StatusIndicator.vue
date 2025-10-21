<template>
    <component
        :is="currentComponent"
        v-if="onboardingStatusTranslator && statusData.active"
        content-class="status-tooltip">
        <span :class="!label ? 'status-icon-only' : ''">
            <status-field
                :color="getColorFromStatus(statusData.status)">
                <span v-if="label"><strong>{{ label }}:</strong> {{ statusData.messages.join(', ') }}</span>
            </status-field>
        </span>


        <template
            v-if="showTooltip && statusData.stages.length"
            #content>
            <ul>
                <li
                    v-for="(stage, index) in statusData.stages"
                    :key="index">
                    <p>
                        <status-field
                            :color="getColorFromStatus(stage.status)">
                            <span>
                                <strong>{{ stage.statusObj.label }}</strong>
                                ({{ getLabelFromStatus(stage.status) }})
                            </span>
                        </status-field>
                    </p>
                    <p>{{ buildMessage(stage.statusObj, stage) }}</p>
                </li>
            </ul>
        </template>
    </component>
    <span
        v-else-if="hasEmptySlot"
        class="status-empty">
        <slot name="empty" />
    </span>
</template>

<script>
import StatusField from './StatusField.vue';
import StyledTooltip from './StyledTooltip';
import stagesByStatus from '../../helpers/stagesByStatus';
import OnboardingStatusTranslator from '../../helpers/onboardingStatusTranslator';

export default {
    components: {
        StatusField,
        StyledTooltip
    },
    props: {
        showTooltip: {
            type: Boolean,
            default: false
        },
        emptyPlaceholder: {
            type: String,
            default: null
        },
        onboardingStatus: {
            type: Object,
            required: true
        },
        label: {
            type: String,
            default: null
        },
        statusKeys: {
            type: Array,
            required: true,
            validator(keys) {
                // Ensure every key is represented in the stagesByStatus mapping object
                const validKeys = stagesByStatus.map(status => status.statusKey);
                return keys.every(key => validKeys.includes(key));
            }
        }
    },
    data() {
        return {
            positionLeft: true,
            positionRight: false,
            onboardingStatusTranslator: null
        };
    },
    computed: {
        currentComponent() {
            return this.showTooltip ? 'styled-tooltip' : 'div';
        },
        statusData() {
            if (!this.onboardingStatusTranslator) {
                return null;
            }
            return this.onboardingStatusTranslator.getStatusDataForType(this.statusKeys);
        },
        hasEmptySlot() {
            return !!this.$slots['empty'];
        }
    },
    created() {
        // Initialize the onboarding status translator
        this.onboardingStatusTranslator = new OnboardingStatusTranslator(this.onboardingStatus);
        // console.log(this.statusKeys);
    },
    methods: {
        buildMessage(currentStatus, currentStage) {
            return this.onboardingStatusTranslator.buildMessage(currentStatus, currentStage);
        },
        getColorFromStatus(status) {
            return  this.onboardingStatusTranslator.getColorFromStatus(status);
        },
        getLabelFromStatus(status) {
            return this.onboardingStatusTranslator.getLabelFromStatus(status);
        }
    }

};
</script>

<style lang="scss">
.status-icon-only {
    padding: 5px;
}

/* Extra specificity */
.v-tooltip__content.status-tooltip.styled-tooltip {
    padding-left: 20px;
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
