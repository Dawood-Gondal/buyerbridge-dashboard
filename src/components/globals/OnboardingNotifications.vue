<template>
    <v-menu
        v-if="activeOnboardings.length"
        v-model="menuOpen"
        transition="slide-y-transition"
        bottom
        left
        nudge-right="16"
        nudge-bottom="3"
        min-width="400"
        max-width="420"
        offset-y
        allow-overflow
        :nudge-width="60"
        fixed>
        <template #activator="{ on }">
            <button
                class="icon-container"
                v-on="on">
                <div class="icon-indicator">
                    {{ activeOnboardingsCount }}
                </div>
                <action-button icon="handshake" />
            </button>
        </template>
        <div class="triangle">
            -
        </div>
        <div class="dropdown-menu">
            <div class="menu-heading">
                Active Onboardings
            </div>
            <div class="menu-body">
                <div
                    v-for="onboarding in activeOnboardings.slice(0, 5)"
                    :key="`onboarding-${onboarding.id}`"
                    class="onboarding-item layout align-center">
                    <div class="flex shrink mr-3">
                        <status-icon
                            size="20"
                            value="warning" />
                    </div>
                    <div class="flex">
                        <h3 class="mb-2">
                            {{ onboarding.label }} for {{ onboarding.dealer.name }}
                        </h3>
                        <div class="layout">
                            <div class="flex">
                                <p>
                                    Last updated
                                    {{ $moment.utc(onboarding.updated_at.date).local().format('MM/DD/YY @ h:mma') }}
                                    on step {{ onboarding.configuration.currentStep + 1 }}
                                </p>
                            </div>
                            <div class="ml-auto shrink flex">
                                <a
                                    href="#"
                                    @click.prevent="onContinueOnboarding(onboarding)">
                                    CONTINUE
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="menu-footer">
                <router-link :to="{ name: 'account-onboarding-status'}">
                    See All
                </router-link>
            </div>
        </div>
    </v-menu>
</template>

<script>
import StatusIcon from './StatusIcon';
import ActionButton from './ActionButton';
import { mapGetters } from 'vuex';

export default {
    components: {
        StatusIcon,
        ActionButton
    },
    data() {
        return {
            menuOpen: false
        };
    },
    computed: {
        ...mapGetters([
            'activeOnboardings',
            'activeOnboardingsCount'
        ])
    },
    created() {

    },
    methods: {
        onContinueOnboarding(onboarding) {
            this.$router.push({
                name: 'dealer-onboarding',
                params: {
                    dealer_id: onboarding.dealer_id,
                    onboarding_id: onboarding.id
                }
            });
        }
    }
};
</script>

<style lang="scss" scoped>

.icon-container {
    position: relative;
    .icon-indicator {
        position: absolute;
        right: -7px;
        top: -7px;
        min-width: 20px;
        height: 20px;
        padding: 0 3px;
        font-size: 12px;
        line-height: 12px;
        background-color: $carnation;
        border-radius: 20px;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 2px solid $gray-darkest;
        z-index: 1000;
    }
}

.dropdown-menu {
    background-color: $alabaster;
    border: 1px solid #50565b;
    .menu-heading,
    .menu-footer {
        background-color: #50565b;
        color: $white;
        //text-transform: uppercase;
        font-weight: bold;
        font-size: 13px;
        padding: 5px;
        a {
            text-decoration: none;
            color: $white;
        }
    }
    .menu-footer {
        text-align: right;
    }
    .onboarding-item {
        border-bottom: 1px solid #50565b;
        color: $gray;
        font-size: 12px;
        padding: 15px;
        &:last-child {
            border-bottom: none;
        }
        h3 {
            font-weight: 600;
            font-size: 12px;
            color: $gray;
        }
        p {
            font-style: italic;
        }
        a {
            text-decoration: none;
            font-weight: 600;
        }
    }
}

.v-menu__content, .v-card {
    -webkit-box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.2) !important;
    box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.2) !important;
    border-radius: 0px !important;
}

</style>
