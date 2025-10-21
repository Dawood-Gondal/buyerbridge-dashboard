<template>
    <v-dialog
        v-model="isActive"
        persistent
        width="500">
        <v-card
            light>
            <v-card-title
                class="d-block primary--text headline mx-3"
                color="white"
                primary-title>
                {{ complete ? 'Remote Dealer Identifier Deleted!' : 'Delete Remote Dealer Identifier' }}
            </v-card-title>
            <v-card-text>
                <v-container
                    fluid
                    grid-list-md>
                    <template v-if="complete">
                        <div class="text-xs-center">
                            <p>
                                The remote dealer identifier has been sucessfully deleted.  You can close this dialog to continue.
                            </p>
                            <v-btn
                                depressed
                                outline
                                large
                                color="primary"
                                class="text-none font-weight-bold"
                                @click="$emit('close')">
                                Close
                            </v-btn>
                        </div>
                    </template>

                    <template v-else>
                        <v-alert
                            :value="error"
                            type="error"
                            transition="fade-transition"
                            class="mt-2 mx-2">
                            An error occurred.  Please try again or
                            <a @click="$intercom.show()">contact us</a>
                            for assistance.
                        </v-alert>
                        <v-form
                            id="change-page-form"
                            ref="form"
                            v-model="valid"
                            @submit.prevent="deleteRemoteDealerIdentifier">
                            <v-layout
                                class="py-3 ma-0 form-button"
                                row
                                justify-center
                                align-center>
                                <v-flex xs12>
                                    <div class="text-xs-center">
                                        <v-btn
                                            type="submit"
                                            form="change-page-form"
                                            :loading="loading"
                                            depressed
                                            outline
                                            large
                                            color="primary"
                                            class="text-none font-weight-bold">
                                            Delete
                                        </v-btn>
                                    </div>
                                </v-flex>
                            </v-layout>
                        </v-form>
                    </template>
                </v-container>
            </v-card-text>
            <v-card-actions v-if="!complete">
                <v-spacer />
                <v-btn
                    color="error"
                    flat
                    @click="$emit('close')">
                    Cancel
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script>
import HTTP from '../../../http';
import { emailRules, requiredRules, radioRules } from '../../../helpers/validationRules';
import { setTimeout } from 'timers';

export default {
    props: {
        dealer: {
            type: Object,
            required: true
        },
        rdiId: {
            required: true
        },
        active: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            isActive: false,
            email: '',
            emailType: null,
            valid: false,
            loading: false,
            error: false,
            emailRules,
            requiredRules,
            radioRules,
            complete: false
        };
    },
    watch: {
        active(value) {
            this.isActive = value;
        }
    },
    created() {
        // Slightly delay in case we're activating when mounting to see animation
        setTimeout(() => {
            this.isActive = this.active;
        }, 200);
    },
    methods: {
        async deleteRemoteDealerIdentifier() {

            this.$refs.form.validate();

            if (!this.valid) {
                return;
            }

            this.loading = true;
            this.error = false;

            try {
                const url = `dealers/${this.dealer.id}/remote_dealer_identifiers/${this.rdiId}/delete`;

                const response = await (new HTTP).post(url);

                this.complete = true;

                // Combine the response and the params so consumers can
                // use the data (e.g. to update the UI)
                this.$emit('complete', {
                    ...response.data.data
                });
            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Error deleting remote dealer identifier:', error);
                this.error = true;
                this.$emit('error', error);
            } finally {
                this.loading = false;
            }
        }
    }
};
</script>
