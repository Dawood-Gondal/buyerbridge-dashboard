<template>
    <styled-card>
        <template #heading>
            Call Tracking
        </template>

        <template
            v-if="twilioLeadSources.length"
            #action-buttons>
            <action-button
                class="mx-2"
                icon="graph"
                @click="goToLeads">
                See Leads
            </action-button>
            <styled-tooltip
                v-model="isConfirmingDisable"
                :open-on-click="true"
                :max-width="320"
                position="left">
                <action-button
                    class="mx-2"
                    icon="trash"
                    @click="isConfirmingDisable = !isConfirmingDisable">
                    Disable
                </action-button>
                <template #content>
                    <v-alert
                        :value="disableError"
                        type="error">
                        Error disabling call tracking.  Please try again or contact support if the problem persists.
                    </v-alert>
                    <v-alert
                        :value="showDisabledMessage"
                        type="success">
                        Call tracking successfully disabled!
                    </v-alert>
                    <div class="text-xs-center">
                        <h3 class="primary--text font-weight-regular mb-2">
                            Are you sure you want to disable call tracking?
                        </h3>
                        <p>
                            You will likely not be able to use the same numbers if you decide to re-enable this feature.
                        </p>
                        <v-btn
                            type="submit"
                            form="edit-phone-number-form"
                            :loading="loadingDisable"
                            depressed
                            outline
                            color="primary"
                            class="text-none font-weight-bold"
                            @click="disableCallTracking">
                            Yes, I understand
                        </v-btn>
                    </div>
                </template>
            </styled-tooltip>
        </template>


        <div class="call-tracking-card pa-5">
            <transition name="slide-out">
                <call-tracking-card-setup
                    v-if="!isActivatingCallTracking && !twilioLeadSources.length"
                    @click="isActivatingCallTracking = true" />
            </transition>


            <manage-dealer-call-tracking
                v-if="isActivatingCallTracking || twilioLeadSources.length"
                :dealer="dealer"
                :auto-start="!twilioLeadSources.length"
                @update="$store.dispatch('updateCurrentDealer')" />
        </div>
    </styled-card>
</template>

<script>
import { get } from 'lodash';
import ManageDealerCallTracking from '../../globals/ManageDealerCallTracking';
import ActionButton from '../../globals/ActionButton';
import StyledTooltip from '../../globals/StyledTooltip';
import StyledCard from '../../globals/StyledCard';
import CallTrackingCardSetup from './CallTrackingCardSetup';
import { mapState } from 'vuex';

export default {
    components: {
        ManageDealerCallTracking,
        ActionButton,
        StyledTooltip,
        StyledCard,
        CallTrackingCardSetup
    },
    data() {
        return {
            disableError: false,
            isConfirmingDisable: false,
            loadingDisable: false,
            openAdvertisingTooltip: false,
            openMarketplaceTooltip: false,
            showDisabledMessage: false,
            isActivatingCallTracking: false
        };
    },
    computed: {
        ...mapState({
            dealer: (state) => state.dealer.currentDealer
        }),
        twilioLeadSources() {
            return get(this.dealer, 'twilio_lead_sources.data', null) || [];
        }
    },
    methods: {
        goToLeads() {
            this.$router.push({
                name: 'leads-all',
                query : {
                    dealer_id: this.dealer.id
                }
            });
        },
        async disableCallTracking() {

            this.loadingDisable = true;
            this.disableError = false;

            try {
                await this.$http.delete(`/dealers/${this.dealer.id}/call-tracking`);

                this.showDisabledMessage = true;
                setTimeout(() => {
                    this.showDisabledMessage = false;
                    this.isConfirmingDisable = false;
                    this.isActivatingCallTracking = false;
                    this.$store.dispatch('updateCurrentDealer');
                }, 2000);

            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Error adding post twilio lead sources:', error);
                this.disableError = true;
            } finally {
                this.loadingDisable = false;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.call-tracking-card {
    position: relative;
    overflow: hidden;
    .slide-out-leave-active {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 2;
        background-color: white;
        h2.primary--text {
            opacity: 0;
        }
    }
}
</style>
