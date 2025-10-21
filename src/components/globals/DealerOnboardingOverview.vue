<template>
    <component
        :is="rootComponent"
        :class="wrapperClass"
        @click="$emit('click')">
        <slot name="before" />
        <template v-for="(group, groupName) in statusGroups">
            <slot
                name="status-groups"
                :group="group"
                :group-name="groupName"
                :status-keys="group.map(item => item.statusKey)"
                :onboarding-status="onboardingData" />
        </template>
        <slot name="after" />
    </component>
</template>


<script>
import stagesByStatus from '../../helpers/stagesByStatus';
import StatusIndicator from '../globals/StatusIndicator.vue';
import { groupBy } from 'lodash';

export default {
    components: {
        StatusIndicator
    },
    props: {
        rootComponent: {
            type: String,
            default: 'tr'
        },
        className: {
            type: String,
            default: ''
        },
        dealer: {
            type: Object,
            required: true
        },
        group: {
            type: Boolean,
            default: true,
        }
    },
    data() {
        return {
            loading: true,
            animateIn: false,
            onboardingData: null
        };
    },
    computed: {
        statusGroups() {
            let groupByKey = 'group';
            // If the component has been told not to group just return stages directly
            if (!this.group) {
                groupByKey = 'label';
            }
            return groupBy(stagesByStatus, groupByKey);
        },
        wrapperClass() {
            return 'status-icons ' + this.className + (this.animateIn ? ' loaded'  : '');
        }
    },
    watch: {
        onboardingData() {
            this.$emit('data-loaded', this.onboardingData, this.dealer.id);
        },
        loading() {
            if (!this.loading) {
                setTimeout(() => {
                    this.animateIn = true;
                }, 100);
            }
        }
    },
    created() {


        this.getOnboardingStatus();
    },
    methods: {
        getOnboardingStatus() {
            this.loading = true;
            this.$apiRepository.getDealerOnboardingStatus(this.dealer.id)
                .then(result => {
                    this.onboardingData = result.data;
                })
                .catch(e => {
                    console.error('Error retrieving onboarding status', e);
                })
                .then(() => {
                    this.loading = false;
                });
        },
        getGroupKeys() {
            return [];
        }
    }
};
</script>

<style lang="scss">

.status-icons {
    .status-field {
        opacity: 0;
        transition: opacity 0.3s ease-in;
    }
    &.loaded {
        .status-field {
            opacity: 1;
        }
    }
}

.status-empty {
    width: 25px;
    padding: 5px;
    display: inline-block;
    span {
        transform: rotate(38deg);
        display: block;
        font-size: 17px;
        font-weight: 300;
        color: $gray;
    }
}
</style>
