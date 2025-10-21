<template>
    <div>
        <div class="">
            <styled-dialog v-model="disableGtmDetectionDisclaimerOpen">
                <template #heading>
                    <h3>Are You Sure You Override Detection</h3>
                </template>

                <p class="mb-4">
                    Only use this feature if you are <strong>certain</strong>
                    that GTM is installed properly and just cannot be detected.
                    Failing to install GTM correctly can result in inability to
                    track results and build retargeting audiences.
                </p>

                <div class="text-xs-center mb-4">
                    <styled-button
                        outline
                        @click="onDisableGtmDetectionDisclaimerApproval">
                        Yes, I Understand
                    </styled-button>
                </div>

                <a
                    href="#"
                    class="red--text"
                    @click.prevent="onDisableGtmDetectionDisclaimerDisapproval">
                    Cancel
                </a>
            </styled-dialog>

            <v-alert
                :value="error"
                class="mb-4">
                {{ error }}
            </v-alert>
            <div
                v-if="detectedGtm && !disableGtmDetection"
                class="py-5 layout justify-center">
                <p>
                    <status-icon size="25" /> Successfully detected GTM on {{ dealerHostname }}!
                </p>
            </div>
            <template v-else>
                <div
                    v-if="disableGtmDetection"
                    class="py-5 layout justify-center">
                    <p>
                        <status-icon
                            value="warning"
                            size="25" />
                        GTM detection on {{ dealerHostname }} has been overridden.
                    </p>
                </div>
                <div
                    v-else-if="detectionTimeout"
                    class="py-5 layout justify-center">
                    <p>
                        <status-icon
                            value="warning"
                            size="25" />
                        GTM couldn't be detected on {{ dealerHostname }}.
                        <a
                            href="#"
                            @click.prevent="initiateDetection">
                            Retry
                        </a>
                    </p>
                </div>
                <div
                    v-else
                    class="layout column align-center">
                    <p
                        class="mb-4 mt-5">
                        Detecting GTM on {{ dealerHostname }}
                        <animated-dots />
                    </p>
                    <div class="mb-5">
                        <styled-pulse-loader v-model="detectingGtm" />
                    </div>
                    <div class="mb-5">
                        <styled-tooltip position="top">
                            <template #content>
                                You can skip this step for now but GTM is required to deploy
                                this {{ onboardingType }} so you will need to get GTM installed soon!
                            </template>
                            <a
                                href="#"
                                @click.prevent="$store.dispatch('handleSkipStepRequest')">
                                Skip detection &amp; install later
                            </a>
                        </styled-tooltip>
                    </div>
                </div>
                <div class="text-xs-center mb-5">
                    <p class="mb-0">
                        <strong>Having trouble?</strong><br>
                        Please note that sometimes our system fails to detect these scripts on
                        certain websites. Check the box below if you are certain the script is
                        installed to skip this validation entirely.
                    </p>
                    <div class="layout row justify-center">
                        <div>
                            <v-checkbox
                                v-model="disableGtmDetection"
                                color="primary"
                                label="Override GTM Detection"
                                class="styled-checkbox"
                                :disabled="disableGtmDetectionLoading"
                                @change="onUpdateDisableGtmDetection" />
                        </div>
                    </div>
                </div>
            </template>
        </div>
        <div class="layout align-center">
            <back-button
                @click="$store.dispatch('goToPreviousStep')" />
            <styled-button
                class="ml-auto"
                :disabled="disableGtmDetection ? false : !detectedGtm"
                @click="$store.dispatch('goToNextStep')">
                CONTINUE
            </styled-button>
        </div>
    </div>
</template>

<script>
import BackButton from '../../../globals/BackButton';
import StatusIcon from '../../../globals/StatusIcon';
import AnimatedDots from '../../../globals/AnimatedDots';
import StyledDialog from '../../../globals/StyledDialog';
import StyledTooltip from '../../../globals/StyledTooltip';
import StyledPulseLoader from '../../../globals/StyledPulseLoader';
import StyledButton from '../../../globals/StyledButton';
import { mapGetters, mapState } from 'vuex';
import { UPDATE_ONBOARDING_DATA } from '../../../../store/mutation-types';

export default {
    name: 'OnboardingTagManagerDetection',
    components: {
        BackButton,
        AnimatedDots,
        StyledDialog,
        StyledTooltip,
        StatusIcon,
        StyledPulseLoader,
        StyledButton,
    },
    data() {
      return {
          error: null,
          detectingGtm: true,
          detectionTimeout: false,
          detectionTries: 0,
          disableGtmDetection: false,
          disableGtmDetectionLoading: false,
          disableGtmDetectionDisclaimerOpen: false
      };
    },
    computed: {
        ...mapState({
            onboardingType: (state) => state.onboarding.type,
            currentDealer: (state) => state.dealer.currentDealer,
            onboardingData: (state) => state.onboarding.data
        }),
        ...mapGetters([
            'dealerHostname',
            'dealerConfiguration',
            'onboardingStatus'
        ]),
        gtmStatus() {
            return this.onboardingStatus.find(feature => feature.feature === 'google_tag_manager');
        },
        detectedGtm() {
            return (this.gtmStatus?.status === 'complete');
        },
        disableGtmDetectionDisclaimerApproved: {
            get() {
                return this.onboardingData.disableGtmDetectionDisclaimerApproved || false;
            },
            set(isApproved) {
                this.$store.commit(UPDATE_ONBOARDING_DATA, {
                    disableGtmDetectionDisclaimerApproved: isApproved
                });
            }
        },
    },
    watch: {
        detectedGtm(isDetected) {
            if (isDetected) {
                clearInterval(this.interval);
            }
        }
    },
    created() {
        // Use the dealer's existing configuration to start
        this.disableGtmDetection = this.dealerConfiguration.disable_gtm_detection || false;


        if (!this.disableGtmDetection) {
            this.initiateDetection();
        }
    },
    destroyed() {
        clearInterval(this.interval);
    },
    methods: {
        onUpdateDisableGtmDetection() {
            // If the user is disabling detection and they haven't approved the
            // disclaimer yet show it to them and exit
            if (this.disableGtmDetection && !this.disableGtmDetectionDisclaimerApproved) {
                this.disableGtmDetectionDisclaimerOpen = true;
                return;
            }


            // If detection has been disabled stop checking
            if (this.disableGtmDetection) {
                clearInterval(this.interval);
            }

            // Otherwise if it's been re-enabled initiate the detection system
            else {
                this.initiateDetection();
            }

            // Send update to the backend
            this.updateDisableGtmDetectionField();
        },
        async updateDisableGtmDetectionField() {
            try {
                this.error = null;
                this.disableGtmDetectionLoading = true;

                // Build the new data and apply it to the server
                const data = {
                    disable_gtm_detection: this.disableGtmDetection
                };
                await this.$apiRepository.updateDealerConfiguration(this.currentDealer.id, data);

                // Now refresh the dealer so all future calls have the update
                await this.$store.dispatch('updateCurrentDealer');
            } catch (error) {
                this.error = 'Error applying GTM detection override';
                console.error('Error applying GTM detection override', error);
            } finally {
                this.disableGtmDetectionLoading = false;
            }
        },
        onDisableGtmDetectionDisclaimerApproval() {
            this.disableGtmDetectionDisclaimerOpen = false;
            this.disableGtmDetectionDisclaimerApproved = true;
            clearInterval(this.interval);
            this.updateDisableGtmDetectionField();
        },
        onDisableGtmDetectionDisclaimerDisapproval() {
            this.disableGtmDetectionDisclaimerOpen = false;
            this.disableGtmDetection = false;
        },
        initiateDetection() {
            // Reset initial data
            this.detectionTimeout = false;
            this.detectionTries = 0;

            // Start the interval
            this.interval = setInterval(() => {
                this.detectionTries++;
                // When the tries reach their threshold stop
                if (this.detectionTries > 5) {
                    this.detectionTimeout = true;
                    return clearInterval(this.interval);
                }
                this.detectGtm();
            }, 5000);
        },
        async detectGtm() {
            try {
                await this.$store.dispatch('updateDealerFeatureStatus', {
                    features: ['google_tag_manager']
                });
            } catch (error) {
                console.error('Error detecting GTM status', error);
            }
        }
    }
};
</script>
