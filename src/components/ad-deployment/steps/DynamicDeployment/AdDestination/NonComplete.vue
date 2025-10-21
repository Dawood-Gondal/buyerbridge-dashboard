<template>
    <div class="wrapper">
        <div class="header">
            <p>Destination</p>
            <div class="radio-container">
                <div class="mr-4">
                    <styled-radio
                        class="mr-2"
                        :value="radioValue"
                        input-value="default"
                        label="Website VDPs"
                        name="defaultAdDestination"
                        dot-style
                        inline
                        @input="selectsRadioOption('default')" />
                    <ad-deployment-tooltip
                        content-path="adDeployment.dynamicAdDestination.tooltips.default"
                        :content-variables="{dealerName: deploymentDealerName}" />
                </div>
                <div class="mr-4">
                    <styled-radio
                        class="mr-2"
                        :value="radioValue"
                        input-value="custom"
                        label="Customize"
                        name="customAdDestination"
                        dot-style
                        inline
                        @input="selectsRadioOption('custom')" />
                    <ad-deployment-tooltip content-path="adDeployment.dynamicAdDestination.tooltips.custom" />
                </div>
                <div
                    class="show-hide"
                    @click="showContent = !showContent">
                    <icon
                        :name="icon"
                        size="20"
                        color="#8F9EA6" />
                </div>
            </div>
        </div>
        <div
            v-show="showContent"
            class="body">
            <platform-ad-destination-selector
                v-for="(platform, index) in activePlatforms"
                :key="index"
                :platform="platform"
                @set-radio-custom="selectsRadioOption('custom')" />
        </div>
    </div>
</template>

<script>
import AdDeploymentTooltip from '@/components/ad-deployment/components/AdDeploymentTooltip.vue';
import Icon from '@/components/globals/Icon.vue';
import StyledRadio from '@/components/globals/StyledRadio.vue';
import PlatformAdDestinationSelector
    from '@/components/ad-deployment/steps/DynamicDeployment/AdDestination/PlatformAdDestinationSelector/index.vue';
import { mapGetters, mapMutations, mapState } from 'vuex';

export default {
    name: 'DynamicAudienceConfigurationNonComplete',
    components: {
        AdDeploymentTooltip,
        Icon,
        StyledRadio,
        PlatformAdDestinationSelector,
    },
    data() {
        return {
            showContent: false
        };
    },
    computed: {
        ...mapState({
            deploymentDealerName: (state) => state.adDeployment.dealer_name
        }),
        ...mapGetters({
            activePlatforms: 'adDeployment/activePlatforms'
        }),
        radioValue: {
            get() {
                return this.$store.state.adDeployment.ad_destination.radio_group_option;
            },
            set(value) {
                this.setAdDeploymentValue({
                    key: 'ad_destination.radio_group_option',
                    value
                });
            }
        },
        icon() {
            return this.showContent ? 'chevron-up' : 'chevron-down';
        },
    },
    created() {
        if (this.radioValue === 'custom') {
            this.showContent = true;
        }
    },
    methods: {
        ...mapMutations({
            setAdDeploymentValue: 'adDeployment/setAdDeploymentValue'
        }),
        selectsRadioOption(option) {
            if (option === 'default') {
                this.$emit('show-default-product-group');
            }

            this.radioValue = option;
            this.showContent = true;
        }
    }
};
</script>

<style lang="scss" scoped>
.wrapper {
    background-color: $white;
    border: 1px solid #DEDEDE;

    .header {
        position: relative;
        padding: 26px 14px 26px 14px;
        border-bottom: 1px solid #DEDEDE;
        display: flex;
        flex-direction: row;
        align-items: center;

        p {
            font-size: 14px;
            color: #4A4A4A;
            font-weight: 600;
            margin: 0;
        }

        .radio-container {
            display: flex;
            margin-left: 78px;

            div {
                display: flex;
            }

            .default {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                margin-top: 11px;

                span {
                    font-size: 11px;
                    color: #9B9B9B;
                    margin-left: 20px;
                }
            }

            .inline {
                margin-bottom: 0;
            }
        }

        .show-hide {
            border-left: 1px solid #DEDEDE;
            top: 0;
            width: 71px;
            right: 0;
            bottom: 0;
            position:absolute;
            align-items: center;
            justify-content: center;

            &:hover {
                cursor: pointer;
            }
        }
    }

    .body {
        padding: 20px 23px 15px 23px;

        .dynamic-ad-destination {
            margin-bottom: 40px;
        }
    }
}
</style>
