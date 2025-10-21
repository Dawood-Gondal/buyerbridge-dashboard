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
                            RDI Activation Received!
                        </h3>
                        <p>
                            We are now attempting to process inventory for this RDI.
                            In several minutes you will receive an email confirming the result of this process.
                        </p>
                        <p>
                            If you receive any errors in the process please confirm the following with the feed provider:
                        </p>
                        <ul class="mb-3">
                            <li>That they have given you the right RDI (mistakes happen, trust us!)</li>
                            <li>That they have uploaded their data to BuyerBridge (some providers only upload daily so you may need to wait until tomorrow morning to process)</li>
                            <li>That they are sending the inventory to BuyerBridge (we have seen cases where the destination wasn't correct on the provider's end.</li>
                        </ul>
                        <p>
                            To continue learning about this process
                            <a
                                href="https://support.buyerbridge.com/knowledge/how-to-manage-the-inventory-request-process"
                                target="_blank"> click here to review our article on the inventory request process</a>.
                        </p>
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
                        Activate Remote Dealer Identifier (RDI)
                    </h2>
                    <p class="mb-5">
                        If you have confirmed that the provider has added the RDI to their feed you can enter it here and we will email you when your new inventory is ready to review.
                    </p>

                    <v-text-field
                        v-model="rdiString"
                        :rules="requiredRules"
                        label="Remote Dealer Identifier String"
                        placeholder="Enter RDI here"
                        hint="Enter the identifier you received from this dealer’s provider.
                        This is typically sent in email directly from the provider once the dealership approves
                        exporting their inventory to BuyerBridge.  Reference the thread we opened with the
                        provider during onboarding to determine if the ID is ready."
                        class="mb-5"
                        persistent-hint />

                    <v-btn
                        :disabled="!rdiString.length"
                        :loading="idStringLoading"
                        depressed
                        outline
                        large
                        color="primary"
                        class="text-none font-weight-bold mb-5"
                        @click="validateIdStringExists">
                        Validate Id String Exists
                    </v-btn>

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

                    <div class="mb-5">
                        <p>
                            <a
                                href="https://support.buyerbridge.com/knowledge/how-to-manage-the-inventory-request-process"
                                target="_blank">
                                Questions about this process? Read more here.
                            </a>
                        </p>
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
                            :disabled="!idStringExists"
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
import { getUserEmails } from '../../../helpers/emailAddresses';
import { requiredRules, requiredComboboxRules, emailComboboxRules } from '../../../helpers/validationRules';
import regexRules from '../../../helpers/regexRules';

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
        dataSourceId: {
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
            rdiString: '',
            valid: false,
            loading: false,
            idStringLoading: false,
            error: false,
            complete: false,
            toEmails: [],
            emailComboboxRules,
            requiredRules,
            requiredComboboxRules,
            searchToEmail: null,
            availableEmails: [],
            viewingMoreInfo: false,
            idStringExists: false,
        };
    },
    watch: {
        dealer() {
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
        }
    },
    created() {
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
            const userEmails = getUserEmails();
            this.availableEmails = userEmails;
            this.toEmails = userEmails;
        },
        async activateRemoteDealerIdentifier() {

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
                id_string: this.rdiString,
                process_inventory: true,
                upload_exports: true,
                notification_email: emails,
            };

            try {
                const response = await (new HTTP).post(`dealers/${this.dealer.id}/remote_dealer_identifiers/${this.rdiId}/activate`, data);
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

        },
        async validateIdStringExists() {
            this.idStringExists = false;
            this.idStringLoading = true;

            const data = {
                // To allow backwards compatibility the backend expects strings here :(
                id_string: this.rdiString,
                rdi_type: 1,
            };

            try {
                const response = await (new HTTP).post(`feed_providers/${this.dataSourceId}/validate-id-string`, data);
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
