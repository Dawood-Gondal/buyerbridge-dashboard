<template>
    <v-dialog
        v-model="isActive"
        width="900px"
        height="700px"
        persistent>
        <v-card>
            <v-card-title class="headline primary--text font-weight-regular">
                Edit {{ dealer.name }}
            </v-card-title>

            <v-card-text>
                <v-alert
                    :value="error"
                    type="error"
                    transition="fade-transition"
                    class="mt-2 mx-2">
                    An error occurred.  Please try again or
                    <a @click="$intercom.show()">contact us</a>
                    for assistance.
                </v-alert>
            </v-card-text>

            <v-card-actions>
                <v-layout
                    row
                    wrap>
                    <v-flex
                        xs4
                        mb-3
                        offset-xs1>
                        <v-form
                            ref="form"
                            v-model="valid">
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.name"
                                        name="name"
                                        label="Dealer Name"
                                        prepend-icon="business"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.address"
                                        label="Dealer Address"
                                        prepend-icon="business"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.city"
                                        label="City"
                                        prepend-icon="business"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.state"
                                        label="State"
                                        prepend-icon="business"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.zip"
                                        label="Zip"
                                        prepend-icon="business"
                                        required />
                                </v-flex>
                            </v-layout>
                        </v-form>
                    </v-flex>
                    <v-flex
                        xs4
                        mb-3
                        offset-xs1>
                        <v-form
                            ref="form"
                            v-model="valid">
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.country_code"
                                        label="Country Code"
                                        prepend-icon="business"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.site_base_url"
                                        name="homepage URL"
                                        label="Homepage URL"
                                        prepend-icon="home"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-text-field
                                        v-model="dealer.phone"
                                        name="phone"
                                        label="Phone"
                                        prepend-icon="home"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-autocomplete
                                        v-model="dealer.agency_id"
                                        :items="agencies"
                                        item-text="name"
                                        item-value="id"
                                        :loading="loadingAgencies"
                                        label="Agency"
                                        prepend-icon="web"
                                        required />
                                </v-flex>
                            </v-layout>
                            <v-layout row>
                                <v-flex xs12>
                                    <v-autocomplete
                                        v-model="dealer.site_provider_id"
                                        :items="siteProviders"
                                        item-text="name"
                                        item-value="id"
                                        :loading="loadingSiteProviders"
                                        label="Website Provider"
                                        prepend-icon="web"
                                        required />
                                </v-flex>
                            </v-layout>
                        </v-form>
                    </v-flex>
                    <v-flex
                        xs12
                        mb-1
                        text-xs-center>
                        <v-btn
                            class="btn-bg"
                            :disabled="!valid"
                            @click="submit()">
                            Submit
                        </v-btn>
                        <v-btn
                            class="btn-bg"
                            @click="$emit('close')">
                            Cancel
                        </v-btn>
                    </v-flex>
                </v-layout>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script>
import HTTP from '../../../http';
import ApiQuery from '../../../api-query';
import disableAutofill from '../../../mixins/disable-autofill';

export default {
    mixins: [
        disableAutofill,
    ],
    props: [
        'dealerId',
    ],
    data() {
      return {
        isActive: true,
        error: false,
        loading: false,

        dealer: [],
        valid: false,
        siteProviders: [],
        agencies: [],
        loadingSiteProviders: true,
        loadingAgencies: true,
      };
    },
    mounted() {
        this.getDealerData();

        (new ApiQuery('site_providers'))
            .setPageSize(1000)
            .get()
            .then(response => {
                this.siteProviders = response.data.data;
                this.loadingSiteProviders = false;
            })
            .catch(e => {
                console.log(e);
            });

        (new ApiQuery('agencies'))
            .setPageSize(1000)
            .get()
            .then(response => {
                this.agencies = response.data.data;
                this.loadingAgencies = false;
            })
            .catch(e => {
                console.log(e);
            });
    },

    methods: {
        getDealerData() {
            this.dealer = [];

            (new ApiQuery('dealers/' + this.dealerId))
                .get()
                .then(response => {
                    this.dealer = response.data.data;
                })
                .catch(e => {
                    console.log(e);
                });
        },
        submit() {
            this.error = false;
            this.loading = true;

            const payload = {
                agency_id: this.dealer.agency_id,
                name: this.dealer.name,
                site_base_url: this.dealer.site_base_url,
                site_provider_id: this.dealer.site_provider_id,
                address: this.dealer.address,
                city: this.dealer.city,
                state: this.dealer.state,
                zip: this.dealer.zip,
                country_code: this.dealer.country_code,
                phone: this.dealer.phone
            };

            (new HTTP)
                .put(
                    '/dealers/' + this.$route.params.dealer_id,
                    payload
                )
                .then(() => {
                    this.loading = false;
                    this.$emit('update', payload);
                })
                .catch(e => {
                    console.log(e);
                    this.error = true;
                    this.loading = false;
                });
        },
    },
};
</script>
<style scoped>
.btn-bg {
  background-color: #42a5f5!important;
  font-size: 20px;
  font-weight: 600;
  text-transform: none;
  color:#fff!important;
}
</style>
