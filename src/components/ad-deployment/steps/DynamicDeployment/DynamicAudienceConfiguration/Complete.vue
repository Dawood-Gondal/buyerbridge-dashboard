<template>
    <div class="complete-container">
        <div class="header">
            <div class="step mr-2">
                <span class="step__title">AUDIENCE</span>
                <span class="step__info">{{ translateRadioGroupOption }}</span>
            </div>
            <edit-button step="dynamic_audience_configuration" />
        </div>
        <platform-dynamic-audience-exhibition
            v-for="(platform, index) in activePlatforms"
            v-show="!isDefaultRadioGroupOption"
            :key="index"
            :platform="platform" />
    </div>
</template>

<script>
import EditButton from '@/components/ad-deployment/components/EditButton.vue';
import { mapGetters, mapState } from 'vuex';
import PlatformDynamicAudienceExhibition
    from '@/components/ad-deployment/steps/DynamicDeployment/DynamicAudienceConfiguration/PlatformDynamicAudienceExhibition/index.vue';

export default {
    name: 'DynamicAudienceConfigurationComplete',
    components: {
        PlatformDynamicAudienceExhibition,
        EditButton
    },
    computed: {
        ...mapState({
            radioGroupOption: (state) => state.adDeployment.dynamic_audience_configuration.radio_group_option,
        }),
        ...mapGetters({
            activePlatforms: 'adDeployment/activePlatforms',
        }),
        isDefaultRadioGroupOption() {
            return this.radioGroupOption === 'default';
        },
        translateRadioGroupOption() {
            if (this.isDefaultRadioGroupOption) {
                return 'Automated by Channel(s)';
            }

            return 'Customize';
        }
    }
};
</script>

<style lang="scss" scoped>
.complete-container {
    .header {
        display: flex;

        .step {
            width: 350px;
            display: flex;
            justify-content: space-between;
            background: white;
            padding: 10px 20px 10px 15px;
            border: 1px solid #DFDFE0;
            margin-bottom: 26px;

            &__title {
                font-weight: 700;
                margin-right: 15px;
            }

            &__info {
                color: #03A2EA;
                font-style: italic;
            }
        }
    }

    .dynamic-audience-exhibition {
        margin-bottom: 7px;
    }
}
</style>
