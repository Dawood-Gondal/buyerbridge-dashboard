<template>
    <div
        v-if="currentOnboardingData"
        :class="`onboarding-details ${className}`">
        <div
            v-for="status in getActiveStatusLabels(currentOnboardingData)"
            :key="status.statusKey"
            class="pa-2">
            <status-indicator
                :label="status.label"
                :status-keys="[status.statusKey]"
                :onboarding-status="currentOnboardingData" />
        </div>
    </div>
</template>


<script>
import stagesByStatus from '../../helpers/stagesByStatus';
import StatusIndicator from '../globals/StatusIndicator.vue';

export default {
    components: {
        StatusIndicator
    },
    props: {
        onboardingData: {
            type: Object,
        },
        dealer: {
            type: Object
        },
        className: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            loading: false,
            currentOnboardingData: null
        };
    },
    created() {


        // If we've been passed onboarding data use it otherwise get it from the API
        if (this.onboardingData) {
            this.currentOnboardingData = this.onboardingData;
        } else {
            this.getOnboardingStatus();
        }

    },
    methods: {
        getActiveStatusLabels(onboarding) {
            return stagesByStatus.filter(status => onboarding.hasOwnProperty(status.statusKey));
        },
        getOnboardingStatus() {
            this.loading = true;
            this.$apiRepository.getDealerOnboardingStatus(this.dealer.id)
                .then(result => {
                    this.currentOnboardingData = result.data;
                })
                .catch(e => {
                    console.error('Error retrieving onboarding status', e);
                })
                .then(() => {
                    this.loading = false;
                });
        },
    }
};
</script>

<style lang="scss">

.onboarding-details {
    color: $gray;
    padding-left: 26px !important;
    .status-field {
        white-space: normal;
        i {
            margin-right: 5px;
            margin-left: -23px;
        }
    }
}
</style>
