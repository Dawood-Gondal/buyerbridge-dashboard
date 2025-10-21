<template functional>
    <div class="stats-avg">
        <span class="text-uppercase caption">Title</span>
        <h6 class="font-weight-medium-bold">
            <span class="body-1">86.4%</span>
            <span
                v-if="positiveValue"
                class="up-low-stat down"><v-icon>mdi-chevron-down</v-icon>000</span>
            <span
                v-if="!positiveValue"
                class="up-low-stat up"><v-icon>mdi-chevron-up</v-icon>000</span>
        </h6>
    </div>
</template>

<script>
export default {
    props: {
        positiveValue: {
            type: Boolean,
            default: false
        }
    }
};
</script>
<style lang="scss" scoped>

.stats-avg {
    text-align: center;
    padding: 25px 0;
    background: $bg-light-container;
    &.dark {
        background: $gray-lightshade !important;
    }
    span {
        color: #b5b6b6;
    }
    h6 {
        span {
            color: $light-grey-title;
        }
        .up-low-stat {
            padding-left: 15px;
            &.down {
                color: $orange-dark;
                .v-icon {
                    color: $orange-dark;
                }
            }
            &.up {
                color: $green;
                .v-icon {
                    color: $green;
                }
            }
            .v-icon {
                top: 3px;
                position: relative;
                left: 5px;
            }
            font-size: 13px;
        }
    }
}
</style>
