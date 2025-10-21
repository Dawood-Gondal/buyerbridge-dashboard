<template>
    <div
        v-if="value.marketing_assets"
        :class="{
            'layout product': true,
            'product-unsupported': value.unsupported
        }">
        <div
            class="flex xs2 product-image"
            :style="{
                backgroundImage: `url(${heroImage})`,
            }" />
        <div class="flex xs10 layout pa-4">
            <div class="flex xs7 layout column justify-center pl-2 pr-4 border-right">
                <div class="layout shrink align-center mb-4">
                    <img
                        v-if="value.marketing_assets.product_icon_url"
                        :src="value.marketing_assets.product_icon_url"
                        class="product-logo mr-3">
                    <h1
                        class="product-title font-weight-bold"
                        :style="{
                            color: value.marketing_assets.color || '#51c1f7'
                        }">
                        {{ value.display_name }}
                    </h1>
                </div>
                <div
                    v-if="value.marketing_assets.description"
                    class="shrink">
                    <truncate-text
                        :value="value.marketing_assets.description"
                        :characters="115" />
                </div>
            </div>

            <div
                class="flex xs5 layout align-center justify-center pl-4 product-button-container">
                <styled-button
                    v-if="value.onboarding"
                    class="product-button continue-onboarding-button"
                    @click="$emit('select', value)">
                    CONTINUE ONBOARDING
                </styled-button>

                <div
                    v-else-if="value.unsupported"
                    class="status-unsupported">
                    {{ value.error }}
                </div>

                <div
                    v-else-if="value.deployed"
                    class="status-deployed">
                    CURRENTLY<br>
                    DEPLOYED
                </div>

                <styled-button
                    v-else
                    class="product-button"
                    :loading="loading"
                    @click="onDeploy()">
                    DEPLOY
                </styled-button>
            </div>
        </div>
    </div>
</template>

<script>
import TruncateText from '../globals/TruncateText';
import StyledButton from '../globals/StyledButton';
import { get } from 'lodash';

export default {
    components: {
        TruncateText,
        StyledButton
    },
    props: {
        value: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            loading: false
        };
    },
    computed: {
        heroImage() {
            const image = get(this.value, 'marketing_assets.hero_image_url', null);
            return image || '/img/plays/hero/generic-pb-bkgd.jpg';
        }
    },
    methods: {
        onDeploy() {
            this.loading = true;
            this.$emit('select', this.value);
            // Even though we navigate away since the components
            // are cached we need to stop the loader
            setTimeout(() => {
                this.loading = false;
            }, 2000);
        }
    }
};
</script>

<style lang="scss" scoped>

.product {
    box-shadow: 0 0 10px rgba($black, 0.1);
    background: $white;
    min-height: 190px;
    &.product-unsupported {
        color: $gray;
        a {
            color: $gray;
        }
        .product-image {
            filter: grayscale(1);
        }
        .product-logo {
            filter: grayscale(1);
        }
        .product-title {
            color: $gray !important;
        }
        .status-unsupported {
            color: $carnation;
            text-transform: uppercase;
            max-width: 200px;
            text-align: center;
        }
    }
    .product-image {
        width: 200px;
        background-position: center center;
        background-size: cover;
    }
    .product-logo {
        max-width: 60px;
        max-height: 60px;
        height: auto;
    }
    .product-title {
        font-size: 1.8rem;
    }
    .product-button-container {
        min-width: 150px;
    }
    .product-button {
        font-size: 18px;
        font-weight: bold;
    }
    .continue-onboarding-button {
        padding: 1rem;
        font-size: 12px;
        line-height: 14px;
    }
    .border-right {
        border-right: 1px solid $alabaster-dark;
    }
    .status-deployed {
        color: $blue-primary;
    }
}
</style>
