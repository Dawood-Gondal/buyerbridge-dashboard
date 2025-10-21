<template>
    <styled-card>
        <template #heading>
            Product
        </template>

        <dealer-product-update-dialog
            v-model="productDialogActive"
            :dealer="currentDealer"
            :product-ids="selectedProducts"
            @complete="onProductUpdateComplete()" />

        <div class="products-card-content">
            <div
                class="current-products"
                :class="{
                    'no-upsells': !upsellProducts.length
                }">
                <h3>Current Product</h3>
                <div
                    class="logos"
                    :class="{
                        'multiple-logos': products.length > 1
                    }">
                    <template v-for="(dealerProduct, index) in dealerProducts">
                        <span
                            v-if="index > 0"
                            :key="dealerProduct.id">
                            &amp;
                        </span>
                        <product-logo
                            :key="`product-${dealerProduct.id}`"
                            :value="dealerProduct.id"
                            height="30px"
                            :name="dealerProduct.display_name"
                            type="horizontal" />
                    </template>
                </div>
                <div class="links">
                    <a
                        href="#"
                        @click.prevent="$emit('show-subscription')">
                        Subscription
                    </a>
                </div>
            </div>

            <div
                v-if="upsellProducts.length"
                class="upsell-products">
                <h3>Take full advantage of your inventory</h3>
                <div class="upsell-row">
                    <div
                        v-for="upsellProduct in upsellProducts"
                        :key="upsellProduct.id"
                        class="upsell-product">
                        <product-logo
                            :value="upsellProduct.id"
                            height="70px"
                            :name="upsellProduct.display_name"
                            type="small" />
                        <p>
                            {{ upsellProduct.description }}
                        </p>
                        <styled-button
                            :outline="!selectedProducts.includes(upsellProduct.id)"
                            small
                            @click="selectProduct(upsellProduct.id)">
                            {{ selectedProducts.includes(upsellProduct.id) ? 'SELECTED' : 'CHOOSE' }}
                        </styled-button>
                    </div>
                </div>
                <div
                    v-if="selectedProducts.length"
                    class="upsell-continue">
                    <styled-button
                        @click="productDialogActive = true">
                        Let's go
                    </styled-button>
                </div>
            </div>
        </div>
    </styled-card>
</template>

<script>
import {
    PRODUCT_MARKETPLACE,
    PRODUCT_MARKETPLACE_PLUS,
    PRODUCT_ADVERTISING,
    PRODUCT_ADVERTISING_PLUS,
    // PRODUCT_REPORTING,
    PRODUCTS
} from '@/helpers/globals';
import DealerProductUpdateDialog from '@/components/globals/DealerProductUpdateDialog';
import ProductLogo from '@/components/globals/ProductLogo';
import StyledCard from '@/components/globals/StyledCard';
import StyledButton from '@/components/globals/StyledButton';
import { mapGetters, mapState } from 'vuex';

export default {
    components: {
        DealerProductUpdateDialog,
        ProductLogo,
        StyledCard,
        StyledButton
    },
    data() {
        return {
            productDialogActive: false,
            selectedProducts: [],
            products: PRODUCTS
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer
        }),
        ...mapGetters([
            'dealerProducts',
            'dealerProductIds'
        ]),
        upsellProducts() {
            // Find the products we have and collect their decendents
            // to ensure we don't promote them
            let dropProducts = [];
            this.products
                    .filter(product => {
                        return this.dealerProductIds.includes(product.id);
                    }).forEach(product => {
                        dropProducts = [ ...new Set([
                            ...dropProducts,
                            ...product.upgradeFrom
                        ]) ];
                    });

            return this.products.filter(product => {
                return !(
                    dropProducts.includes(product.id) ||
                    this.dealerProductIds.includes(product.id)
                );
            });
        }
    },
    methods: {
        selectProduct(product) {

            // Unselect what's already selected
            if (this.selectedProducts.includes(product)) {
                this.updateValue(null, product);
                return;
            }

            switch (product) {
                case PRODUCT_MARKETPLACE:
                    this.updateValue(PRODUCT_MARKETPLACE, PRODUCT_MARKETPLACE_PLUS);
                    break;
                case PRODUCT_MARKETPLACE_PLUS:
                    this.updateValue(PRODUCT_MARKETPLACE_PLUS, PRODUCT_MARKETPLACE);
                    break;
                case PRODUCT_ADVERTISING:
                    this.updateValue(PRODUCT_ADVERTISING, PRODUCT_ADVERTISING_PLUS);
                    break;
                case PRODUCT_ADVERTISING_PLUS:
                    this.updateValue(PRODUCT_ADVERTISING_PLUS, PRODUCT_ADVERTISING);
                    break;
            }
        },
        updateValue(add, remove) {
            const selectedProducts = [...this.selectedProducts];

            if (add && !selectedProducts.includes(add)) {
                selectedProducts.push(add);
            }

            const removeIndex = selectedProducts.indexOf(remove);
            if (removeIndex !== -1) {
                selectedProducts.splice(removeIndex, 1);
            }

            this.selectedProducts = selectedProducts;
        },
        onProductUpdateComplete() {
            this.selectedProducts = [];
        }
    }
};
</script>

<style lang="scss" scoped>
.products-card-content {
    display: flex;
    .current-products {
        padding: 2.3rem 2.3rem 3rem;
        width: 20%;
        min-width: 250px;
        border-right: 1px solid $alabaster-dark;
        display: flex;
        flex-direction: column;
        &.no-upsells {
            padding: 2rem 3rem 3rem;
            width: 100%;
            border-right: none;
            flex-wrap: wrap;
            flex-direction: row;
            align-items: center;
            h3 {
                width: 100%;
            }
            .logos {
                flex-direction: row;
                align-items: center;
                span {
                    margin: 0 1.5rem;
                }
            }
            .links {
                margin: 0 0 0 auto;
            }
        }
        h3 {
            margin-bottom: 1rem;
        }
        .logos {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
            .product-logo {
                height: 30px;
                width: auto;
            }
            span {
                margin: 0.6rem 0;
                font-size: 1.2rem;
                align-self: center;
            }
        }
        .links {
            text-align: center;
            margin-top: auto;
        }
    }
    .upsell-products {
        padding: 2.3rem 2.3rem 3rem;
        text-align: center;
        flex: 1;
        h3 {
            margin-bottom: 3rem;
        }
        .upsell-row {
            display: flex;
            justify-content: space-evenly;
        }
        .upsell-product {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            max-width: 200px;
            .product-logo {
                margin-bottom: 1rem;
            }
            p {
                color: $gray;
                margin-bottom: 2rem;
            }

            button {
                margin-top: auto;
            }
        }
        .upsell-continue {
            margin-top: 3rem;
            text-align: right;
            button {
                height: 40px;
                font-weight: 600;
                font-size: 1.2rem;
            }
        }
    }
}
</style>
