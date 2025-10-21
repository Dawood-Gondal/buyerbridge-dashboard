
<template>
    <span v-if="useStatusIndicator">
        <status-field
            :color="color">
            <span v-if="dealer.deleted_at">
                Inactive
            </span>
            <span v-else-if="dealer.plumbing_request_state">
                <template v-if="dealerLink && statusNeedsAttention(dealer.dealer_upgrades.length > 0 ? dealer.dealer_upgrades[0].plumbing_request_state : dealer.plumbing_request_state)">
                    <router-link :to="{ name: 'dealer', params: { dealer_id: dealer.id }}">
                        {{ (dealer.dealer_upgrades.length > 0 ? dealer.dealer_upgrades[0].plumbing_request_state : dealer.plumbing_request_state) | statusFromPlumbingState }}
                    </router-link>
                </template>
                <template v-else>
                    {{ (dealer.dealer_upgrades.length > 0 ? dealer.dealer_upgrades[0].plumbing_request_state : dealer.plumbing_request_state) | statusFromPlumbingState }}
                </template>
            </span>
        </status-field>
    </span>
    <span v-else>
        {{ (dealer.dealer_upgrades.length > 0 ? dealer.dealer_upgrades[0].plumbing_request_state : dealer.plumbing_request_state) | statusFromPlumbingState }}
    </span>
</template>


<script>
import StatusField from './StatusField.vue';

export default {
    components: {
        StatusField
    },
    filters: {
        statusFromPlumbingState(requestState) {

            // Request state won't be populated if it hasn't been picked up yet
            if (!requestState) {
                return 'Queued';
            }

            // If the request state contains the plumbing_request_completed property it's done
            if (requestState.hasOwnProperty('plumbing_request_completed')) {
                return 'Complete';
            }

            // If any if the properties contain the word detecting
            if (Object.keys(requestState).some(state => state.includes('detecting'))) {
                return 'Needs Attention';
            }

            // If any if the properties contain the word fail
            if (Object.keys(requestState).some(state => state.includes('fail'))) {
                return 'Stalled';
            }

            // Otherwise let's consider them in progress
            return 'In Progress';
        }
    },
    props: {
        dealer: {
            type: Object,
            required: true
        },
        dealerLink: {
            type: Boolean,
            default: false
        },
        useStatusIndicator: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            loading: false,
            currentOnboardingData: null
        };
    },
    computed: {
        color() {
            if (this.dealer.deleted_at) {
                return 'gray';
            }

            let state = this.dealer.plumbing_request_state;
            if (this.dealer.dealer_upgrades.length > 0) {
                state = this.dealer.dealer_upgrades[0].plumbing_request_state;
            }

            return this.colorFromPlumbingState(state);
        }
    },
    methods: {
        statusNeedsAttention(requestState) {
            return (
                Object.keys(requestState).some(state => state.includes('fail')) ||
                Object.keys(requestState).some(state => state.includes('detecting'))
            );
        },
        colorFromPlumbingState(requestState) {
            // Request state won't be populated if it hasn't been picked up yet
            if (!requestState) {
                return 'gray';
            }

            // If the request state contains the plumbing_request_completed property it's done
            if (requestState.hasOwnProperty('plumbing_request_completed')) {
                return 'green';
            }

            // If any if the properties contain the word fail
            if (Object.keys(requestState).some(state => state.includes('fail')) ||
                Object.keys(requestState).some(state => state.includes('detecting'))) {
                return 'red';
            }

            return 'orange';
        }
    }

};
</script>

<style lang="scss">

</style>


