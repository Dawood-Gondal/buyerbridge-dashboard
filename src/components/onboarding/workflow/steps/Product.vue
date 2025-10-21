<template>
    <div class="product-container layout">
        <div class="flex xs12 md7">
            <div
                v-if="dealerHasOnboardingProduct"
                class="full-height layout column align-center justify-center pa-5">
                <p class="mb-5">
                    <status-icon
                        size="25"
                        class="mr-3" />
                    The {{ onboardingProduct.display_name }} product is setup for this account!
                </p>
                <styled-button
                    @click="$store.dispatch('goToNextStep')">
                    CONTINUE
                </styled-button>
            </div>
            <div
                v-else
                class="pa-5 full-height layout align-center">
                <div>
                    <h1>Let’s do this!</h1>
                    <h3 class="mb-5">
                        Currently Onboarding {{ currentDealer.name }}!
                    </h3>

                    <!-- Upgrade start -->
                    <template v-if="onboardingProductToRemove">
                        <h2>First Things First, Upgrade Your Plan!</h2>
                        <p v-if="onboardingType == 'play'">
                            In order to deploy the {{ onboardingPlay.display_name }} playbook you will need to
                            upgrade your BuyerBridge plan for {{ currentDealer.name }}
                            from {{ onboardingProductToRemove.name }} to {{ onboardingProduct.display_name }}.
                        </p>
                        <p v-else>
                            In order to deploy {{ onboardingProduct.display_name }} you will need to
                            update your BuyerBridge plan for {{ currentDealer.name }}
                            from {{ onboardingProductToRemove.name }} to {{ onboardingProduct.display_name }}.
                        </p>
                    </template>
                    <!-- Upgrade end -->

                    <!-- Standard start -->
                    <template v-else>
                        <h2>First Things First, Update Your Plan!</h2>
                        <p v-if="onboardingType == 'play'">
                            In order to deploy the {{ onboardingPlay.display_name }} playbook you will need to
                            update your BuyerBridge plan for {{ currentDealer.name }}
                            to include our "{{ onboardingProduct.display_name }}" product.
                        </p>
                        <p v-else>
                            In order to deploy {{ onboardingProduct.display_name }} you will need to
                            update your BuyerBridge plan for {{ currentDealer.name }}.
                        </p>
                    </template>
                    <!-- Standard end -->

                    <p class="mb-5">
                        Check the box below if you agree to be billed for the {{ onboardingProduct.display_name }}
                        product under this account in accordance with the agreed upon price between your company
                        and your Account Representative.
                    </p>

                    <div class="layout justify-center align-center">
                        <div>
                            <v-checkbox
                                v-model="productAgreementVerified"
                                color="primary"
                                label="I agree to the increased fees"
                                class="styled-checkbox" />
                        </div>

                        <styled-button
                            class="ml-5"
                            :disabled="!productAgreementVerified"
                            :loading="loadingProductRelationships"
                            @click="onContinue">
                            CONTINUE
                        </styled-button>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex md5 hidden-sm-and-down">
            <img src="/img/onboarding-intro-banner.svg">
        </div>
    </div>
</template>

<script>
import StatusIcon from '../../../globals/StatusIcon';
import StyledButton from '../../../globals/StyledButton';
import { mapState, mapGetters } from 'vuex';
import { UPDATE_ONBOARDING_DATA } from '../../../../store/mutation-types';

export default {
    name: 'OnboardingProduct',
    components: {
        StatusIcon,
        StyledButton
    },
    data() {
        return {
            productAgreementVerified: false,
            loadingProductRelationships: false
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer,
            onboardingProduct: (state) => state.onboarding.product,
            onboardingPlay: (state) => state.onboarding.play,
            onboardingType: (state) => state.onboarding.type,
            onboardings: (state) => state.onboarding.onboardings
        }),
        ...mapGetters([
            'dealerHasOnboardingProduct',
            'dealerProducts',
            'onboardingProductToRemove'
        ]),
    },
    methods: {
        async onContinue() {

            if (this.dealerHasOnboardingProduct) {
                return this.$store.dispatch('goToNextStep');
            }

            try {
                this.error = null;
                this.loadingProductRelationships = true;

                if (this.onboardingProductToRemove) {
                    const { id } = this.onboardingProductToRemove.dealer_product;

                    // Keep track of the product we removed so it can be easily restored
                    // if this onboarding is cancelled
                    this.$store.commit(UPDATE_ONBOARDING_DATA, {
                        removedProduct: this.onboardingProductToRemove.id
                    });

                    // Determine if the removed product was still in onboarding
                    const orphanedOnboarding = this.onboardings.find(onboarding => {
                        return onboarding.product_id === this.onboardingProductToRemove.id;
                    });

                    // If an orphaned onboarding was found remove it which will also
                    // drop the product
                    if (orphanedOnboarding) {
                        await this.$store.dispatch('cancelOnboarding', orphanedOnboarding);
                    }
                    // Otherwise just drop the product
                    else {
                        await this.$apiRepository.deleteDealerProduct(id);
                    }
                }

                // @todo is this still being used?
                await this.$apiRepository.createDealerProduct(
                    this.currentDealer.id,
                    this.onboardingProduct.id
                );

                // Refresh the current dealer to register new relationships
                this.$store.dispatch('updateCurrentDealer');

                this.$store.dispatch('goToNextStep');

            } catch (error) {
                this.error = `Error associating product: ${this.onboardingProduct.display_name}`;
                console.error('Error associating product', error);
            } finally {
                this.loadingProductRelationships = false;
            }
        },
    }
};
</script>

<style lang="scss" scoped>

.product-container {
    @media (min-width: $bp-lg) {
        min-height: 600px;
    }
}

img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

h1 {
    font-size: 5rem;
    line-height: 5rem;
    color: $blue-btn;
}

h3 {
    font-weight: 600;
    color: $gray-dark;
}

</style>
