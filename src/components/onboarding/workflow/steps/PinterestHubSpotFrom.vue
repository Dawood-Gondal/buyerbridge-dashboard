<template>
    <div>
        <h2>Pinterest Build Details</h2>
        <p class="py-2">
            Pinterest playbooks within the dashboard are coming soon! In the meantime, please fill out the form below to specify how you'd like you Pinterest inventory ads to be deployed.
        </p>
        <div v-if="liteOnboarding">
            <hub-spot-form
                class="onboarding-form"
                form-id="6ba705af-6dde-4c2a-85ab-c93780fb7b9d"
                :field-values="fieldValues"
                @complete="handleFormSubmitted" />
        </div>
        <div v-else>
            <hub-spot-form
                class="onboarding-form"
                form-id="7ae56433-1ce1-426a-9dff-aaacd7442f93"
                :field-values="fieldValues"
                @complete="handleFormSubmitted" />
        </div>
    </div>
</template>

<script>
    import { mapState, mapGetters } from 'vuex';
    import HubSpotForm from '@/components/globals/HubSpotForm';
    export default {
        components: {
            HubSpotForm
        },
        computed: {
            ...mapState({
                user: (state) => state.user.user,
                currentDealer: (state) => state.dealer.currentDealer,
                currentAgency: (state) => state.agency.currentAgency
            }),
            ...mapGetters([
                'onboardingStatus',
                'dealerProducts'
            ]),
            fieldValues() {
                return {
                    ...{
                        'TICKET.dealer_id': this.currentDealer.id,
                        'TICKET.agency_id': this.currentAgency.id,
                        'TICKET.agency_name': this.currentAgency.name,
                        'TICKET.email': this.user.email,
                        'TICKET.form___dealer_name': this.currentDealer.name,
                        'TICKET.provider_name': this.user.name
                    }
                };
            },
            liteOnboarding() {
                let liteProduct = [];
                this.dealerProducts.forEach(p => {
                    if (p.display_name != 'Advertising' && p.display_name != 'Advertising+' && p.display_name != 'AdvertisingPLUS') {
                        liteProduct.push('AdvertisingLITE');
                    }
                });
                return liteProduct.length;
            }
        },
        methods: {
            async handleFormSubmitted() {
                // Update feature to complete in the DB
                await this.updateHubSpotFormSubmittedFeatureConfig();

                //Go to the next step
                this.$store.dispatch('goToNextStep');
            },
            async updateHubSpotFormSubmittedFeatureConfig() {
                const eventFlowDealerFeature = this.onboardingStatus.find(feature => feature.feature === 'pinterest_hub_spot_form');
                const config = {};
                config.pinterest_hub_spot_form_submitted = true;
                await this.$apiRepository.updateDealerFeatureConfiguration(eventFlowDealerFeature.dealer_feature_id, config);
                this.$store.dispatch('updateOnboardingStatus', {
                    features: ['pinterest_hub_spot_form']
                });
            }
        }
    };
</script>

<style>
.onboarding-form .hs-form .actions {
    text-align: right;
}
</style>