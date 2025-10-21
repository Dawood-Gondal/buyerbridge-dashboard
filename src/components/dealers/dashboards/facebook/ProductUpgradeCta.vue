<template>
    <div
        id="product-upgrade-cta"
        class="cta">
        <div class="speech-bubble">
            {{ speechBubble }}
        </div>
        <div
            class="robot"
            :class="robotType">
            <img
                v-if="robotType == 'green'"
                src="./robots/green-robot.svg">
            <img
                v-else-if="robotType == 'teal'"
                src="./robots/teal-robot.svg">
            <img
                v-else-if="robotType == 'purple'"
                src="./robots/purple-robot.svg">
            <img
                v-else
                src="./robots/orange-robot.svg">
        </div>
        <upgrade-button
            class="upgrade-button"
            :dealer="currentDealer">
            {{ buttonText | uppercase }}
        </upgrade-button>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import UpgradeButton from '@/components/globals/UpgradeButton';
export default {
    name: 'ProductUpgradeCta',
    components: {
        UpgradeButton
    },
    props: {
        speechBubble: {
            type: String,
            default: 'Want more leads?',
        },
        buttonText: {
            type: String,
            default: 'Upgrade Now',
        },
        robotType: {
            type: String,
            default: 'orange'
        },
        route: {
            type: String,
            default: 'none'
        }
    },
    computed: {
        ...mapState({
            currentDealer: state => state.dealer.currentDealer,
        })
    }

};
</script>

<style lang="scss" scoped>
.cta {
    position: absolute;
    top: -40px;
    right: -50px;
    display: flex;
    align-items: center;
    .speech-bubble {
        font-family: "Menlo", sans-serif;
        position: relative;
        padding: 10px 15px 5px;
        background: #ffffff;
        border: 1px solid #e5e5e5;
        box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.15);
        text-transform: uppercase;
        font-size: 16px;
        &:after {
            position: absolute;
            top: 10px;
            right: -7px;
            display: block;
            content: "";
            width: 0;
            height: 0;
            border-style: solid;
            border-width: 5px 0 5px 7px;
            border-color: transparent transparent transparent #ffffff;
        }
    }
    .robot {
        z-index: 1;
        position: relative;
        height: 110px;
        pointer-events: none;
        background: transparent !important;
        overflow: hidden;

        &.green {
            top: 15px;
            left: 0;
        }
        &.teal {
            top: 10px;
            left: 0;
        }
        &.purple {
            top: 15px;
            left: 10px;
        }
        &.orange {
            top: 10px;
            left: 20px;
        }
    }
    .upgrade-button {
        position: relative;
        left: -30px;
        top: -10px;
    }
}
</style>