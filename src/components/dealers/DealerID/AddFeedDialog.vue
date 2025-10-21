<template>
    <styled-slideout
        :value="value"
        @input="$emit('input', $event)">
        <v-container
            fluid
            grid-list-md>
            <template v-if="complete">
                <div class="pa-5">
                    <div class="mb-4">
                        <h3 class="primary--text font-weight-regular">
                            Remote Dealer Identifier Successfully Activated!
                        </h3>
                    </div>
                    <div class="text-xs-center">
                        <v-btn
                            depressed
                            outline
                            color="primary"
                            class="text-none font-weight-bold"
                            @click="$emit('input', false)">
                            Close
                        </v-btn>
                    </div>
                </div>
            </template>

            <template v-else>
                <v-alert
                    :value="error"
                    type="error"
                    transition="fade-transition"
                    class="mt-2 mx-2">
                    An error occurred.  Please try again or <a @click="$intercom.show()">contact support</a>.
                </v-alert>
                <v-form
                    id="change-page-form"
                    ref="form"
                    v-model="valid"
                    class="px-3 py-1"
                    @submit.prevent="activateRemoteDealerIdentifier">
                    <h2 class="primary--text font-weight-regular">
                        Add Feed
                    </h2>
                    <p class="mb-5">
                        Use the form below to change feed provider to another.
                    </p>
                    <v-autocomplete
                        v-model="selectedFeedProviderId"
                        :items="feedProviders"
                        item-text="name"
                        item-value="id"
                        label="Feed Provider"
                        message="Select the provider who we need to request inventory from" />

                    <v-switch
                        v-model="rdiStringKnown"
                        label="RDI string is known"
                        color="light-blue"
                        class="justify-center pt-5 pb-3 my-0" />

                    <v-autocomplete
                        v-if="rdiStringKnown"
                        v-model="selectedRdiTypeId"
                        :items="rdiTypes"
                        item-text="name"
                        item-value="id"
                        label="RDI Type"
                        message="Select the provider who we need to request inventory from" />

                    <v-text-field
                        v-if="rdiStringKnown"
                        v-model="rdiString"
                        placeholder="ID String"
                        hint="Enter the ID of the dealer within the dealer column of the CSV"
                        required />

                    <v-btn
                        v-if="rdiStringKnown"
                        :loading="idStringLoading"
                        depressed
                        outline
                        large
                        color="primary"
                        class="text-none font-weight-bold"
                        @click="validateIdStringExists">
                        Validate Id String Exists
                    </v-btn>


                    <v-switch
                        v-if="rdiStringKnown"
                        v-model="processInventory"
                        label="Process new inventory once it's received"
                        color="light-blue"
                        class="justify-center pt-5 pb-3 my-0" />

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

                    <v-combobox
                        v-if="!rdiStringKnown"
                        v-model="ccEmails"
                        :items="availableEmails"
                        :search-input.sync="searchCcEmail"
                        :rules="[...emailComboboxRules]"
                        hide-selected
                        hint="Any other contacts who should be aware of the request including the dealer who needs to approve the request."
                        label="Cc"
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

                    <div class="mb-5">
                        <p>
                            <a @click.prevent="viewingMoreInfo = !viewingMoreInfo">
                                Questions about this process? Read more here.
                            </a>
                        </p>
                        <transition name="fade">
                            <div v-if="viewingMoreInfo">
                                <p>
                                    This tool is intended to send an email to {{ feedProvider.name }}
                                    requesting that the primary contact associated with {{ dealer.name }}
                                    ({{ dealerUserEmails[0].value.name }}) approve sending their inventory
                                    to BuyerBridge. You can change the contacts above but please ensure
                                    the original intention is followed to guarantee timely turnaround
                                    in inventory requisition.
                                </p>
                            </div>
                        </transition>
                    </div>

                    <div class="text-xs-center mb-5">
                        <v-btn
                            type="submit"
                            form="change-page-form"
                            :loading="loading"
                            depressed
                            outline
                            large
                            color="primary"
                            :disabled="!idStringExists && rdiStringKnown"
                            class="text-none font-weight-bold">
                            Submit
                        </v-btn>
                    </div>
                </v-form>
            </template>
        </v-container>
    </styled-slideout>
</template>

<script>
import HTTP from '../../../http';
import StyledSlideout from '../../globals/StyledSlideout';
import { uniqBy } from 'lodash';
import { getDealerUserEmails, getBuyerBridgeSupportEmails, getBuyerBridgeNoReplyEmails, getUserEmails, getDealerFeedProviderEmails } from '../../../helpers/emailAddresses';
import { requiredRules, requiredComboboxRules, emailComboboxRules } from '../../../helpers/validationRules';
import regexRules from '../../../helpers/regexRules';
import ApiRepository from '../../../api-repository';

export default {
    components: {
        StyledSlideout
    },
    props: {
        dealer: {
            type: Object,
            required: true
        },
        rdiId: {
            required: true
        },
        value: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            isActive: false,
            pageUrl: '',
            rdiString: null,
            valid: false,
            loading: false,
            idStringLoading: false,
            error: false,
            complete: false,
            toEmails: [],
            ccEmails: [],
            emailComboboxRules,
            requiredRules,
            requiredComboboxRules,
            searchToEmail: null,
            searchCcEmail: null,
            availableEmails: [],
            viewingMoreInfo: false,
            processInventory: false,
            dealerFeedProviderEmails: [],
            dealerUserEmails: [],
            supportEmails: [],
            noReplyEmails: [],
            feedProviders: [],
            selectedFeedProviderId: null,
            selectedRdiTypeId: null,
            rdiStringKnown: false,
            idStringExists: false,
            rdiTypes: [
                {
                    id: 1,
                    name: 'CSV ID String'
                },
                {
                    id: 2,
                    name: 'CSV File Name'
                }
            ]
        };
    },
    computed: {
        allEmails() {
            return [ ...this.toEmails, ...this.ccEmails ];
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
        rdiStringKnown() {
            this.setDefaultEmails();
        },
        value(newValue, oldValue) {
            // If we're transitioning to open and the form was previously
            // submitted reset it
            if (newValue === true
                && oldValue === false
                && this.complete === true) {
                this.complete = false;
            }
        },
        toEmails(newValue, oldValue) {
            if (newValue.length !== oldValue.length) {
                this.toEmails = newValue.map(this.reformatInput);
            }
        },
        ccEmails(newValue, oldValue) {
            if (newValue.length !== oldValue.length) {
                this.ccEmails = newValue.map(this.reformatInput);
            }
        }
    },
    mounted() {
        this.apiRepository
            .getFeedProviders()
            .then(response => {
                this.feedProviders = response.data.data;
                this.feedProviders.push({
                    'id': '0',
                    'name': '-- Provider Not Listed --'
                });
            });
    },
    created() {
        this.apiRepository = new ApiRepository();

        this.setDefaultEmails();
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
            this.noReplyEmails = getBuyerBridgeNoReplyEmails();

            const userEmails = getUserEmails();

            this.availableEmails = uniqBy([
                ...this.dealerFeedProviderEmails,
                ...this.dealerUserEmails,
                ...this.supportEmails,
                ...userEmails
            ], v => v.value.email);

            const primaryDealerUserEmails = this.dealerUserEmails.length ? [ this.dealerUserEmails[0] ] : [];

            if (this.rdiStringKnown) {
                this.toEmails = uniqBy([
                    ...primaryDealerUserEmails,
                    ...this.supportEmails,
                    ...userEmails
                ], v => v.value.email);
            } else {
                this.toEmails = this.dealerFeedProviderEmails;

                this.ccEmails = uniqBy([
                    ...primaryDealerUserEmails,
                    ...this.noReplyEmails,
                    ...userEmails
                ], v => v.value.email);
            }
        },
        async activateRemoteDealerIdentifier() {

            this.$refs.form.validate();

            if (!this.valid) {
                return;
            }

            /* this.loading = true;
            this.error = false;
            setTimeout(() => {
                this.complete = true;
                this.$emit('complete', {})
                this.loading = false;
            }, 2000) */

            this.loading = true;
            this.error = false;

            let emails = [];

            for (var i in this.toEmails) {
                emails.push(this.toEmails[i].value);
            }

            const data = {
                // To allow backwards compatibility the backend expects strings here :(
                feed_provider_id: this.selectedFeedProviderId,
                rdi_type: this.rdiStringKnown ? this.selectedRdiTypeId : null,
                id_string: this.rdiStringKnown ? this.rdiString : null,
                process_inventory: this.rdiStringKnown ? this.processInventory : false,
                upload_exports: this.rdiStringKnown ? this.processInventory : false,
                notification_email: emails,
            };

            try {
                const response = await (new HTTP).post(`dealers/${this.dealer.id}/remote_dealer_identifiers/create`, data);
                this.complete = true;
                this.$emit('complete', response.data.data);

            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Error changing page:', error);
                this.error = true;
                this.$emit('error', error);
            } finally {
                this.loading = false;
            }

            if (!this.rdiStringKnown) {
                const data2 = {
                    // To allow backwards compatibility the backend expects strings here :(
                    override_email_to: JSON.stringify(this.toEmails.map(item => item.value)),
                    override_email_cc: JSON.stringify(this.ccEmails.map(item => item.value)),
                };

                try {
                    const response = await (new HTTP).post(`dealers/${this.dealer.id}/resend-feed-request-email`, data2);
                    this.complete = true;
                    this.$emit('complete', response.data.data);

                } catch(error) {
                    // eslint-disable-next-line no-console
                    console.error('Error changing page:', error);
                    this.error = true;
                    this.$emit('error', error);
                } finally {
                    this.loading = false;
                }
            }
        },
        async validateIdStringExists() {
            this.idStringExists = false;
            this.idStringLoading = true;

            const data = {
                // To allow backwards compatibility the backend expects strings here :(
                id_string: this.rdiString,
                rdi_type: this.selectedRdiTypeId,
            };

            try {
                const response = await (new HTTP).post(`feed_providers/${this.selectedFeedProviderId}/validate-id-string`, data);
                this.complete = true;
                this.$emit('complete', response.data.data);

                if (response.data.in_feed) {
                    this.idStringExists = true;
                }

            } catch(error) {
                // eslint-disable-next-line no-console
                console.error('Error changing page:', error);
                this.error = true;
                this.$emit('error', error);
            } finally {
                this.idStringLoading = true;
            }

        },
    }
};
</script>