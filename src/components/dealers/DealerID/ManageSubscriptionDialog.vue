<template>
    <styled-slideout
        :value="value"
        :width="700"
        :nested.sync="deactivateDealerDialogActive"
        @input="$emit('input', $event)">
        <div class="header">
            <h2>Manage Subscription</h2>
            <p>
                Below are your current products.  If you would like to
                cancel one or more please them below and hit "Remove Products".
            </p>
        </div>

        <div class="product-container">
            <div
                v-for="product in dealerProducts"
                :key="product.id"
                class="product-row">
                <div>
                    <product-logo
                        :value="product.id"
                        :name="product.display_name"
                        height="35px"
                        type="horizontal" />
                </div>
                <div>
                    <v-checkbox
                        v-model="productsToRemove"
                        class="styled-checkbox"
                        color="primary"
                        :value="product"
                        label="Remove"
                        multiple />
                </div>
            </div>
            <div
                v-if="!dealerProducts.length"
                class="no-products">
                There are no products assoicated with this account
            </div>
        </div>

        <div class="remove-button">
            <styled-button
                :disabled="!productsToRemove.length"
                :loading="loadingRemoveProducts"
                @click="onRemoveProducts()">
                REMOVE PRODUCTS
            </styled-button>
        </div>

        <div class="separator">
            OR
        </div>

        <div class="deactivate-account">
            <p>
                If you would like to deactivate this account
                entirely click the link below and follow the prompts
            </p>
            <a
                href="#"
                class=""
                @click.prevent="deactivateDealerDialogActive = true">
                Deactivate Account
            </a>
        </div>

        <template #nested>
            <deactivate-dealer
                class="ma-5" />
        </template>
    </styled-slideout>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
import ProductLogo from '@/components/globals/ProductLogo';
import DeactivateDealer from './DeactivateDealer';
import StyledSlideout from '@/components/globals/StyledSlideout';
import StyledButton from '@/components/globals/StyledButton';
import { MARKETPLACE_PRODUCTS, ADVERTISING_PRODUCTS } from '@/helpers/globals';


export default {
    components: {
        ProductLogo,
        DeactivateDealer,
        StyledSlideout,
        StyledButton
    },
    props: {
        value: {
            type: Boolean,
            required: true
        }
    },
    data() {
        return {
            deactivateDealerDialogActive: false,
            loadingRemoveProducts: false,
            productsToRemove: []
        };
    },
    computed: {
        ...mapGetters([
            'dealerProducts',
            'activeDealerOnboardings'
        ])
    },
    methods: {
        ...mapActions([
            'updateCurrentDealer'
        ]),
        async onRemoveProducts() {
            this.loadingRemoveProducts = true;

            // Remove associated onboardings, if applicable
            await this.removeAssociatedOnboardings();

            // Execute the initial requests to delete the products
            const removePromises = this.productsToRemove.map(product => {
                return this.$apiRepository.deleteDealerProduct(product.dealer_product.id);
            });

            await Promise.all(removePromises);

            this.productsToRemove = [];

            await this.updateCurrentDealer();

            this.loadingRemoveProducts = false;
        },
        async removeAssociatedOnboardings() {

            // If there's no onboardings there's nothing to do!
            if (!this.activeDealerOnboardings.length) {
                return;
            }

            const onboardingsToRemove = [];

            // Check what types of products we're removing here
            const removingMpProduct = this.productsToRemove.some(product => {
                return MARKETPLACE_PRODUCTS.includes(product.id);
            });
            const removingAdsProduct = this.productsToRemove.some(product => {
                return ADVERTISING_PRODUCTS.includes(product.id);
            });

            // Loop through all the active onboardings and determine
            // which to delete based on the product
            this.activeDealerOnboardings.forEach(onboarding => {
                if (removingMpProduct && onboarding.play_id == null) {
                    onboardingsToRemove.push(onboarding.id);
                }

                if (removingAdsProduct && onboarding.play_id != null) {
                    onboardingsToRemove.push(onboarding.id);
                }
            });

            // Execute the initial onboarding removal promises
            const removeObPromises = onboardingsToRemove.map(onboardingId => {
                return this.$apiRepository.deleteDealerProductOnboarding(onboardingId);
            });

            await Promise.all(removeObPromises);
        }
    }

};
</script>

<style lang="scss" scoped>
.header {
    margin: 3rem;
    h2 {
        margin-bottom: 1.5rem;
    }
    p {
        margin: 0 1.5rem;
    }
}

.product-container {
    border-bottom: 1px solid $loblolly;
    margin-bottom: 3rem;
    padding-bottom: 4rem;
    .product-row {
        display: flex;
        align-items: center;
        width: 60%;
        margin: 0 auto 2rem;
        &:last-child {
            margin-bottom: 0;
        }
        & > div {
            &:last-child {
                margin-left: auto;
                flex-shrink: 1;
            }
        }
    }
}

.remove-button {
    text-align: center;
}

.separator {
    margin: 4rem 0;
    font-size: 1.5rem;
    text-align: center;
}

.deactivate-account, .no-products {
    text-align: center;
    width: 50%;
    margin: 0 auto;
}
</style>