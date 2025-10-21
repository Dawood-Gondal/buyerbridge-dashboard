<template>
    <styled-slideout
        :value="value"
        @input="$emit('input', $event)">
        <div class="call-tracking">
            <h2>Call Tracking</h2>
            <div class="features">
                <div class="feature">
                    <!--eslint-disable-next-line-->
                    <svg height="50" viewBox="0 0 63 50" width="63" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke-width="3" transform="translate(2 2)"><rect height="22" rx="1" stroke="#08c4ba" width="14" x="10" y="24"/><path d="m55 17v28.1266192c0 .4823549-.4151541.8733808-.9272727.8733808h-49.14545457c-.51211859 0-.92727273-.3910259-.92727273-.8733808v-28.1266192" stroke="#4a90e2"/><path d="m25.9151373 0h7.6605494l2.4243133 11h-12z" stroke="#08c4ba" stroke-linejoin="round"/><rect height="9" rx="1" stroke="#4a90e2" width="14" x="34" y="28"/><g stroke="#08c4ba" stroke-linejoin="round"><path d="m16.2325581 0h9.7674419l-1.627907 11h-12.372093z"/><path d="m6.3872679 0h9.6127321l-4.4420866 11h-11.5579134z"/><path d="m37.1176471 0h9.8823529l-2.3629557 11h-11.6370443z" transform="matrix(-1 0 0 1 80 0)"/><path d="m49.4324324 0h9.5675676l-4.3603604 11h-11.6396396z" transform="matrix(-1 0 0 1 102 0)"/><path d="m35.049505 11c0 3.3137085-2.484598 6-5.549505 6s-5.549505-2.6862915-5.549505-6zm11.9752475 0c0 3.3137085-2.484598 6-5.549505 6-3.0649069 0-5.5495049-2.6862915-5.5495049-6zm-23.9504951 0c0 3.3137085-2.484598 6-5.5495049 6-3.064907 0-5.549505-2.6862915-5.549505-6zm-11.9752475 0c0 3.3137085-2.484598 6-5.54950495 6s-5.54950495-2.6862915-5.54950495-6zm47.9009901 0c0 3.3137085-2.484598 6-5.549505 6-3.0649069 0-5.5495049-2.6862915-5.5495049-6z"/></g></g></svg>
                    <p class="label">
                        Campaigns
                    </p>
                </div>
                <div class="feature">
                    <!--eslint-disable-next-line-->
                    <svg height="50" viewBox="0 0 50 50" width="50" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke-width="3" transform="matrix(.70710678 .70710678 .70710678 -.70710678 -21.150376 25)"><path d="m32.6332438 46.7761009c7.8108843 0 14.1428571-6.3319728 14.1428571-14.1428571s-6.3319728-14.1428572-14.1428571-14.1428572-14.1428572 6.3319729-14.1428572 14.1428572c0 3.9054421 1.5829932 7.4411564 4.142347 10.0005102" stroke="#0ae1c0"/><g stroke="#4a90e2"><path d="m32.6332438 55.7084318c12.7440744 0 23.075188-10.3311136 23.075188-23.075188s-10.3311136-23.07518799-23.075188-23.07518799-23.07518799 10.33111359-23.07518799 23.07518799c0 6.3720372 2.58277839 12.1408342 6.75856609 16.3166219l13.3050133-13.3050133"/><circle cx="32.633244" cy="32.633244" r="4.218045"/></g></g></svg>
                    <p class="label">
                        Tracking
                    </p>
                </div>
                <div class="feature">
                    <!--eslint-disable-next-line-->
                    <svg height="51" viewBox="0 0 51 51" width="51" xmlns="http://www.w3.org/2000/svg"><g fill="none"><path d="m25.4999762 0c-14.2228524.11333333-25.61246725 11.6166667-25.49913775 25.67.1133295 13.94 11.50294435 25.33 25.49913775 25.33h.1699942c6.7997701-.0566667 13.2028869-2.72 17.9627259-7.5933333 4.7598391-4.8733334 7.4230824-11.2766667 7.3664176-18.0766667-.1133295-13.94-11.5029443-25.33-25.4991377-25.33zm15.6961359 41.0266667c-4.1365268 4.1933333-9.6896724 6.5166666-15.5828064 6.5733333h-.1133295c-12.0695919 0-21.98592322-9.86-22.04283239-21.93-.05642033-12.1833333 9.74658149-22.1 21.92950289-22.21333333 12.2395861 0 22.0992527 9.86000003 22.2125822 21.93000003 0 5.8933333-2.26659 11.4466666-6.4031168 15.64z" fill="#4a90e2"/><g fill="#0ae1c0"><path d="m25.5 11c-.8333333 0-1.5.6956522-1.5 1.5652174v24.8695652c0 .8695652.6666667 1.5652174 1.5 1.5652174s1.5-.6956522 1.5-1.5652174v-24.8695652c0-.8695652-.6666667-1.5652174-1.5-1.5652174z"/><path d="m29.5 16c-.8333333 0-1.5.6878981-1.5 1.5477707v14.9044586c0 .8598726.6666667 1.5477707 1.5 1.5477707s1.5-.6878981 1.5-1.5477707v-14.9044586c0-.8598726-.6666667-1.5477707-1.5-1.5477707z"/><path d="m34.5 19c-.8333333 0-1.5.6792453-1.5 1.5283019v8.9433962c0 .8490566.6666667 1.5283019 1.5 1.5283019s1.5-.6792453 1.5-1.5283019v-8.9433962c0-.8490566-.6666667-1.5283019-1.5-1.5283019z"/><path d="m38.5 16c-.8333333 0-1.5.6608696-1.5 1.4869565v16.026087c0 .8260869.6666667 1.4869565 1.5 1.4869565s1.5-.6608696 1.5-1.4869565v-16.026087c0-.8260869-.6666667-1.4869565-1.5-1.4869565z"/><path d="m43.5 21c-.8333333 0-1.5.6713287-1.5 1.5104895v4.979021c0 .8391608.6666667 1.5104895 1.5 1.5104895s1.5-.6713287 1.5-1.5104895v-4.979021c0-.8391608-.7222222-1.5104895-1.5-1.5104895z"/><path d="m20.5 9c-.8333333 0-1.5.68817204-1.5 1.5483871v28.9032258c0 .8602151.6666667 1.5483871 1.5 1.5483871s1.5-.688172 1.5-1.5483871v-28.9032258c0-.86021506-.6666667-1.5483871-1.5-1.5483871z"/><path d="m15.5 15c-.8333333 0-1.5.6792453-1.5 1.5283019v17.9433962c0 .8490566.6666667 1.5283019 1.5 1.5283019s1.5-.6792453 1.5-1.5283019v-17.9433962c0-.8490566-.6666667-1.5283019-1.5-1.5283019z"/><path d="m11.5 21c-.8333333 0-1.5.6713287-1.5 1.5104895v4.979021c0 .8391608.6666667 1.5104895 1.5 1.5104895s1.5-.6713287 1.5-1.5104895v-4.979021c0-.8391608-.6666667-1.5104895-1.5-1.5104895z"/><path d="m6.5 20c-.83333333 0-1.5.7017544-1.5 1.5789474v6.8421052c0 .877193.66666667 1.5789474 1.5 1.5789474s1.5-.7017544 1.5-1.5789474v-6.8421052c0-.877193-.66666667-1.5789474-1.5-1.5789474z"/></g></g></svg>
                    <p class="label">
                        Analyze
                    </p>
                </div>
            </div>
            <p class="label">
                Take full advantage of your data!
            </p>
            <p>
                Call Tracking will report the number of calls received and make a recording of the calls.
                You’ll be able to view call log summaries and see useful caller data like: call duration, caller name, and campaign type.
            </p>

            <div class="current number">
                <h3>Advertising</h3>
                <div
                    v-if="currentTrackingNumber"
                    class="input">
                    <v-text-field
                        class="styled-field main-number"
                        label="Tracking Number"
                        :value="currentTrackingNumber"
                        @click="showNumberSelection = true" />
                    <action-button
                        icon="edit"
                        @click="showNumberSelection = true">
                        Edit
                    </action-button>
                    <action-button
                        icon="close"
                        @click="disableCallTrackingForSingleNumber">
                        Remove
                    </action-button>
                </div>
                <div
                    v-else
                    class="setup">
                    <styled-button @click="showNumberSelection = true">
                        Setup
                    </styled-button>
                </div>
                <div
                    v-if="showNumberSelection"
                    class="number-selection">
                    <call-tracking-number
                        class="number-selection"
                        type="advertising"
                        @change="newTrackingNumber = $event" />
                </div>
            </div>
            <div class="main number">
                <h3>Main Number</h3>
                <v-text-field
                    class="styled-field main-number"
                    label="Forwarded To"
                    :value="dealer.phone"
                    @input="newMainNumber = $event" />
            </div>
        </div>
        <styled-button
            class="update-button"
            :loading="isUpdating"
            @click="updateCallTracking()">
            Update
        </styled-button>
    </styled-slideout>
</template>

<script>
import { mapActions, mapState } from 'vuex';
import StyledSlideout from '@/components/globals/StyledSlideout';
import StyledButton from '@/components/globals/StyledButton';
import ActionButton from '@/components/globals/ActionButton';
import CallTrackingNumber from './CallTrackingNumber';
import HTTP from '@/http';
export default {
    name: 'CallTracking',
    components: {
        StyledSlideout,
        StyledButton,
        ActionButton,
        CallTrackingNumber
    },
    props: {
        value: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            newTrackingNumber: '',
            newMainNumber: '',
            showNumberSelection: false,
            isUpdating: false,
        };
    },
    computed: {
        ...mapState({
            dealer: state => state.dealer.currentDealer
        }),
        currentTrackingNumber() {
            // Advertising
            return this.twilioLeadSources.find( source => source.twilio_lead_source_type_id == 1)?.twilio_number || '';
        },
        twilioLeadSources() {
            return this.dealer?.twilio_lead_sources.data || [];
        }
    },
    methods: {
        ...mapActions([
            'disableSingleCallTrackingNumber',
            'updateCurrentDealer'
        ]),
        async disableCallTrackingForSingleNumber() {
            this.isUpdating = true;

            try {
                await this.disableSingleCallTrackingNumber(this.currentTrackingNumber);
            } catch (error) {
                console.error('Unable to disable call tracking number:', error);
            } finally {
                this.isUpdating = false;
                this.$emit('input', false);
                await this.updateCurrentDealer();
            }
        },
        async updateCallTracking() {
            this.isUpdating = true;

            if(this.newMainNumber.length) {
                try {
                    await (new HTTP).patch(`/dealers/${this.dealer.id}`, { phone: this.newMainNumber });
                } catch(error) {
                    console.error('Unable to update dealer phone:', error);
                } finally {
                    await this.updateCurrentDealer();
                }
            }
            if(this.newTrackingNumber.length) {

                const data = {
                    phone_numbers: []
                };
                data.phone_numbers.push({
                    number: this.newTrackingNumber,
                    assignment: 'facebook_ads'
                });

                try {
                    await (new HTTP).post(`/dealers/${this.dealer.id}/setup-call-tracking`, data);
                } catch(error) {
                    console.error('Unable to purchase/update call tracking number:', error);
                } finally {
                    await this.updateCurrentDealer();
                }
            }

            this.isUpdating = false;
            this.$emit('input', false);
        }
    }
};
</script>

<style lang="scss" scoped>
.call-tracking {
    padding: 30px;
}
.features {
    display: flex;
    justify-content: space-between;
    margin: 45px 120px 15px;
}
.feature {
    text-align: center;
}
.number-selection {
    margin: 0 30px;
}
p {
    margin: 0;
    color: $gray;
    &.label {
        margin-bottom: 5px;
        font-size: 16px;
        color: $blue-primary;
    }
}
.number {
    margin-top: 15px;
    .input {
        display: flex;
        align-items: center;
    }
    .setup {
        margin: 30px;
    }
}
.main-number {
    margin: 15px !important;
}
.update-button {
    position: relative;
    margin-bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
}
</style>
