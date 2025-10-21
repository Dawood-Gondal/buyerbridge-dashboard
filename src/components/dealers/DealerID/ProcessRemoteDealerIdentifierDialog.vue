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
                {{ complete ? 'Remote Dealer Identifier Processing Initiated!' : 'Process Remote Dealer Identifier' }}
            </v-card-title>
            <v-card-text>
                <v-container
                    fluid
                    grid-list-md>
                    <template v-if="complete">
                        <div class="text-xs-center">
                            <p>
                                The remote dealer identifier has successfully began processing.  You can close this dialog to continue.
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
                            @submit.prevent="processRemoteDealerIdentifier">
                            <v-layout
                                row
                                class="px-3 py-1">
                                <v-flex xs12>
                                    <v-combobox
                                        v-model="toEmails"
                                        :items="availableEmails"
                                        :search-input.sync="searchToEmail"
                                        :rules="[...requiredComboboxRules, ...emailComboboxRules]"
                                        hide-selected
                                        hint="Enter the email(s) that you want to be notified when the inventory is ready for review.
                        If there are issues processing the inventory we will also use this address."
                                        label="Notification Email(s)"
                                        multiple
                                        persistent-hint
                                        small-chips
                                        return-object
                                        item-text="label"
                                        item-value="value.email"
                                        class="mb-4">
                                        <template #selection="{ attrs, item, parent, selected }">
                                            <v-chip
                                                v-if="item === Object(item)"
                                                v-bind="attrs"
                                                :color="emailIsValid(item.value.email) ? '' : 'red lighten-4'"
                                                :input-value="selected"
                                                small>
                                                <span class="pr-2">
                                                    {{ item.label }}
                                                </span>
                                                <v-icon
                                                    small
                                                    @click="parent.selectItem(item)">
                                                    close
                                                </v-icon>
                                            </v-chip>
                                        </template>
                                    </v-combobox>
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
                                            form="change-page-form"
                                            :loading="loading"
                                            depressed
                                            outline
                                            large
                                            color="primary"
                                            class="text-none font-weight-bold">
                                            Process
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
import { uniqBy } from 'lodash';
import regexRules from '../../../helpers/regexRules';
import { getDealerUserEmails, getBuyerBridgeSupportEmails, getUserEmails, getDealerFeedProviderEmails } from '../../../helpers/emailAddresses';
import { emailRules, requiredRules, radioRules, requiredComboboxRules, emailComboboxRules } from '../../../helpers/validationRules';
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
            toEmails: [],
            searchToEmail: null,
            availableEmails: [],
            dealerFeedProviderEmails: [],
            dealerUserEmails: [],
            supportEmails: [],
            valid: false,
            loading: false,
            error: false,
            emailRules,
            requiredRules,
            radioRules,
            emailComboboxRules,
            requiredComboboxRules,
            complete: false
        };
    },
    computed: {
        allEmails() {
            return [ ...this.toEmails ];
        },
        hasDealerUserEmail() {
            return this.allEmails.some(item => {
                return (item.value.email === this.dealerUserEmails[0].value.email);
            });
        },
        hasBuyerBridgeEmail() {
            return this.allEmails.some(item => {
                return (item.value.email === this.supportEmails[0].value.email);
            });
        },
        hasDealerFeedProviderEmail() {
            if (!this.dealerFeedProviderEmails.length) {
                return null;
            }

            return this.allEmails.some(item => {
                return (item.value.email === this.dealerFeedProviderEmails[0].value.email);
            });
        }
    },
    watch: {
        dealer() {
            this.setDefaultEmails();
        },
        active(value) {
            this.isActive = value;
        },
        toEmails(newValue, oldValue) {
            if (newValue.length !== oldValue.length) {
                this.toEmails = newValue.map(this.reformatInput);
            }
        },
    },
    created() {
        this.setDefaultEmails();
        // Slightly delay in case we're activating when mounting to see animation
        setTimeout(() => {
            this.isActive = this.active;
        }, 200);
    },
    methods: {
        emailIsValid(email) {
            return regexRules.email.test(email);
        },
        reformatInput(value) {
            if (typeof value === 'string') {
                value = {
                    label: value,
                    value: {
                        email: value
                    }
                };

                if (!this.availableEmails.some(item => item.email === value)
                    && regexRules.email.test(value.value.email)) {
                    this.availableEmails.push(value);
                }
            }

            return value;
        },
        setDefaultEmails() {
            this.dealerFeedProviderEmails = getDealerFeedProviderEmails(this.dealer);
            this.dealerUserEmails = getDealerUserEmails(this.dealer);
            this.supportEmails = getBuyerBridgeSupportEmails();

            const userEmails = getUserEmails();

            this.availableEmails = uniqBy([
                ...this.dealerFeedProviderEmails,
                ...this.dealerUserEmails,
                ...this.supportEmails,
                ...userEmails
            ], v => v.value.email);

            const primaryDealerUserEmails = this.dealerUserEmails.length ? [ this.dealerUserEmails[0] ] : [];

            this.toEmails = uniqBy([
                ...primaryDealerUserEmails,
                ...this.supportEmails,
                ...userEmails
            ], v => v.value.email);
        },
        async processRemoteDealerIdentifier() {

            this.$refs.form.validate();

            if (!this.valid) {
                return;
            }

            this.loading = true;
            this.error = false;

            let emails = [];

            for (var i in this.toEmails) {
                emails.push(this.toEmails[i].value);
            }

            const data = {
                // To allow backwards compatibility the backend expects strings here :(
                upload_exports: true,
                upload_to_facebook: true,
                notification_email: emails,
            };

            try {
                const url = `dealers/${this.dealer.id}/remote_dealer_identifiers/${this.rdiId}/process-inventory`;

                const response = await (new HTTP).post(url, data);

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
