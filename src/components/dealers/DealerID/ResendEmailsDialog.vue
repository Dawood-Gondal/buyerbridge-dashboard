<template>
    <v-dialog 
        v-model="active"
        persistent
        width="600">
        <v-card
            light>
            <v-card-title 
                class="d-block primary--text headline mx-3 text-xs-center pb-0 pt-5"
                color="white"
                primary-title>
                {{ complete ? 'Emails Successfully Sent!' : 'Resend Request Emails' }}
            </v-card-title>
            <v-card-text>
                <v-container 
                    fluid 
                    grid-list-md>
                    <template v-if="complete">
                        <div class="text-xs-center mb-4">
                            <p>
                                Your request has been successfully submitted and is currently processing.  
                                Once a page admin accepts the request this page will become the primary 
                                page for {{ dealer.name }}.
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
                            <template v-if="!errorMessage">
                                An error occurred.  Please try again or 
                                <a @click="$intercom.show()">contact us</a> 
                                for assistance.
                            </template>
                            <template v-else>
                                {{ errorMessage }}
                            </template>   
                        </v-alert>
                        <v-form
                            id="resend-emails-form"
                            ref="form"
                            v-model="valid" 
                            @submit.prevent="resendEmails">
                            <v-layout 
                                row 
                                class="px-3 py-1">
                                <v-flex xs12>
                                    <v-checkbox
                                        v-if="$dealerHasAdProduct(dealer)"
                                        v-model="resendGtm"
                                        label="Resend GTM Install Email" />
                                    <v-text-field
                                        v-if="resendGtm"
                                        v-model="gtmEmailTo"
                                        label="Recipient's Email Address"
                                        placeholder="Enter GTM Request Recipient"
                                        :rules="[...requiredRules, ...emailRules]"
                                        required
                                        class="ml-4" />
                                    <v-checkbox
                                        v-model="resendFeed"
                                        label="Resend Feed Request Email" />
                                    <v-text-field
                                        v-if="resendFeed"
                                        v-model="feedEmailTo"
                                        label="Recipient's Email Address"
                                        placeholder="Enter Feed Provider Request Recipient"
                                        :rules="[...requiredRules, ...emailRules]"
                                        required 
                                        class="ml-4" />
                                    <v-checkbox
                                        v-model="resendPage"
                                        label="Resend Page Request Email" />
                                    <v-text-field
                                        v-if="resendPage"
                                        v-model="pageEmailTo"
                                        label="Recipient's Email Address"
                                        placeholder="Enter Page Request Recipient"
                                        :rules="[...requiredRules, ...emailRules]"
                                        required
                                        class="ml-4" />
                                </v-flex>
                            </v-layout>
                            <v-layout 
                                class="py-3 ma-0 form-button" 
                                row 
                                justify-center 
                                align-center>
                                <v-flex xs12>
                                    <div class="text-xs-center">
                                        <v-btn 
                                            type="submit" 
                                            form="resend-emails-form"
                                            :loading="loading"
                                            depressed 
                                            outline 
                                            large
                                            color="primary"
                                            class="text-none font-weight-bold">
                                            Resend Emails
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
import { emailRules, requiredRules } from '../../../helpers/validationRules';

export default {
    props: {
        dealer: {
            type: Object,
            required: true
        },
        page: {
            type: Object,
            default: null
        },
        active: {
            type: Boolean,
            default: false
        }
    }, 
    data() {
        return {
            valid: false,
            error: false,
            errorMessage: null,
            loading: false,
            complete: false,
            resendGtm: false,
            gtmEmailTo: '',
            resendFeed: false,
            feedEmailTo: '',
            resendPage: false,
            pageEmailTo: '',
            emailRules,
            requiredRules
        };
    },
    watch: {
        active(newValue, oldValue) {
            // Reset every time the modal opens  
            if (oldValue == false && newValue == true) {
                this.reset();
            }
        }
    },
    created() {
        this.http = new HTTP();
    },
    methods: {
        async resendEmails() {

            this.error = false;
            this.errorMessage = null;

            this.$refs.form.validate();

            if (!this.valid) {
                this.error = true;
                this.errorMessage = 'Please provide all required data';
                return;
            }

            const requests = [];

            if (this.resendGtm) {
                let params = [`dealers/${this.dealer.id}/resend-site-provider-email`];
                if (this.gtmEmailTo) {
                    params.push({
                        email: this.gtmEmailTo
                    });
                }
                requests.push(params);
            }

            if (this.resendFeed) {
                let params = [`dealers/${this.dealer.id}/resend-feed-request-email`];
                if (this.feedEmailTo) {
                    params.push({
                        email: this.feedEmailTo
                    });
                }
                requests.push(params);
            }

            if (this.resendPage) {
                let params = [`dealers/${this.dealer.id}/resend-page-request-email`];
                if (this.pageEmailTo) {
                    params.push({
                        email: this.pageEmailTo,
                        facebookPageUrl: this.page.facebook_page_url || null
                    });
                }
                requests.push(params);
            }

            if (!requests.length) {
                this.error = true;
                this.errorMessage = 'Please choose at least one option';
                return;
            }

            this.loading = true;

            try {
                // Spread params array into args mapped into http promise
                // Wait until all are resolved prior to completion
                const response = await Promise.all(
                    requests.map(params => this.http.post(...params))
                );

                this.complete = true;
                this.$emit('complete', response);
            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Error adding lead destination:', error);
                this.error = true;
                this.$emit('error', error);
            } finally {
                this.loading = false;
            }
            
        },
        reset() {
            this.resendGtm = false;
            this.gtmEmailTo = '';
            this.resendFeed = false;
            this.feedEmailTo = '';
            this.resendPage = false;
            this.pageEmailTo = '';
            this.error = false;
            this.errorMessage = null;
            this.complete = false;
        }
    },
};
</script>