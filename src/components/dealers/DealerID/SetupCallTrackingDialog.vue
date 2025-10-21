<template>
    <v-dialog
        v-model="isActive"
        width="900px"
        height="700px"
        persistent>
        <v-card>
            <v-card-title class="headline primary--text font-weight-regular">
                Setup Call Tracking
            </v-card-title>

            <v-card-text>
                <div class="ma-4">
                    Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec id elit non mi porta gravida at eget metus.
                </div>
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
                        xs12
                        class="ma-4">
                        <v-layout class="row mt-3">
                            <v-flex class="xs6 text-xs-left">
                                <call-tracking-number
                                    v-if="dealershipCountry"
                                    title="MarketPlace"
                                    :area-code-rules="areaCodeRules"
                                    :country="dealershipCountry"
                                    @onUpdate="updateCallTracking" />
                            </v-flex>
                            <v-flex class="xs6 text-xs-left">
                                <call-tracking-number
                                    v-if="dealershipCountry"
                                    title="Advertising"
                                    :area-code-rules="areaCodeRules"
                                    :country="dealershipCountry"
                                    @onUpdate="updateCallTracking" />
                            </v-flex>
                        </v-layout>
                    </v-flex>
                    <v-flex
                        xs12
                        class="ma-4 text-xs-center">
                        <v-btn
                            text
                            :loading="loading"
                            class="btn-bg"

                            @click="onComplete">
                            Next
                        </v-btn>
                        <v-btn
                            text
                            class="btn-bg"
                            :loading="loading"
                            @click="$emit('close')">
                            Close
                        </v-btn>
                    </v-flex>
                </v-layout>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script>
// import HTTP from '../../../http';
import validationRules from '../../../helpers/validationRules';
import CallTrackingNumber from '../../onboarding/CallTrackingNumber';

export default {
    components: {
        CallTrackingNumber,
    },
    props: {
        dealer: {
            type: Object,
            required: true
        },
        active: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            loading: false,
            isActive: true,
            error: false,
            advertisingPhoneNumber: '',
            advertisingAreaCode: '',

            marketplacePhoneNumber: '',
            marketplaceAreaCode: '',
            dealershipCountry: '',

            areaCodeRules: [],
        };
    },
    watch: {
        active(value) {
            this.isActive = value;
        }
    },
    mounted() {
        this.dealershipCountry = this.dealer.country_code;
        this.areaCodeRules = validationRules.areaCodeRules(this.dealershipCountry);
    },
    methods: {
        updateCallTracking(value) {
            if (value.title == 'MarketPlace') {
                this.marketplacePhoneNumber = value.number;
                this.marketplaceAreaCode = value.areacode;
            } else {
                this.advertisingPhoneNumber = value.number;
                this.advertisingAreaCode = value.areacode;
            }
        },

        async onComplete() {
            if  ((this.marketplacePhoneNumber === '') || (this.advertisingPhoneNumber === '')) {
                return;
            }


            let obj = { 'data': [] };

            obj['data'].push({
                'id': 123,
                'areaCode': this.marketplaceAreaCode,
                'remote_id': '083081093801238',
                'twilio_number': this.marketplacePhoneNumber,
                'source_name': this.type_phone_number.market,
            });

            obj['data'].push({
                'id': 123,
                'areaCode': this.advertisingAreaCode,
                'remote_id': '083081093801238',
                'twilio_number': this.advertisingPhoneNumber,
                'source_name': this.type_phone_number.ad,
            });

            this.$emit('complete', obj);

            return;

            // this.error = false;
            // this.loading = true;

            // try {
            //     const url = `/dealers/${this.dealer.id}/twillo_lead_sources`;
            //     const response = await (new HTTP).post(url, obj);
            //     this.loading = false;

            //     this.$emit('complete', obj);
            // } catch(error) {
            //     // eslint-disable-next-line no-console
            //     console.error('Error adding post twillo lead sources:', error);
            //     this.error = true;
            // } finally {
            //     this.loading = false;
            // }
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