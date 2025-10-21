<template>
    <styled-tooltip v-if="products.length > 1">
        <template #content>
            <span>
                <ul class="text-uppercase">
                    <li 
                        v-for="product in products"
                        :key="product">
                        {{ product }}
                    </li>
                </ul>
                <span class="styled-tooltip--arrow" />
            </span>
        </template>
        <span class="text-link">Multiple</span>
    </styled-tooltip>
    <span v-else>
        {{ (products[0]) ? products[0] : null }}
    </span>
</template>

<script>
import StyledTooltip from '@/components/globals/StyledTooltip';
import { getProductsFromDealer } from '@/helpers';

export default {
    components: {
        StyledTooltip
    },
    props: {
        dealer: {
            type: Object,
            required: true
        }
    }, 
    data() {
        return {};
    },
    computed: {
        products() {
            // Retrieve the normalized list of dealer products
            const dealerProducts = getProductsFromDealer(this.dealer);
            // Map the products array to an array of names
            return dealerProducts.map(product => product.name);
        }
    }
};
</script>