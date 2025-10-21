<template>
    <v-layout>
        <v-flex
            xs12
            md8
            offset-md2
            mt-5>
            <v-card
                light
                class="wrap-content gray-icons">
                <v-toolbar
                    dark
                    color="white"
                    class="first-line-toolbar">
                    <h2 class="primary--text font-weight-regular mb-3 pl-2 pt-4">
                        Build Plays
                    </h2>
                    <v-spacer />
                </v-toolbar>
                <v-card-text>
                    <v-container
                        fluid
                        grid-list-md>
                        <v-stepper
                            v-model="e1"
                            light>
                            <v-stepper-header>
                                <v-stepper-step
                                    step="1"
                                    :complete="e1 > 1">
                                    Select dealer
                                </v-stepper-step>
                                <v-divider />
                                <v-stepper-step
                                    step="2"
                                    :complete="e1 > 2">
                                    Select play
                                </v-stepper-step>
                                <v-divider />
                                <v-stepper-step
                                    step="3"
                                    :complete="e1 > 3">
                                    Configure allocations
                                </v-stepper-step>
                            </v-stepper-header>
                            <v-stepper-items>
                                <v-stepper-content step="1">
                                    <v-form class="px-2">
                                        <v-layout
                                            row
                                            class="px-5 py-1">
                                            <v-flex xs12>
                                                <dealer-picker-global />
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            v-if="(!addressLoading) && (!addressValid) && (!addressFirstLoad)"
                                            row
                                            class="px-5 py-1">
                                            <v-flex xs12>
                                                <v-alert
                                                    :value="true"
                                                    color="error"
                                                    icon="warning"
                                                    outline>
                                                    We are having trouble decoding this dealers address. Please create a <a
                                                        class="red--text"
                                                        target="_blank"
                                                        href="https://support.buyerbridge.io/requests/new">support ticket</a> to get this fixed. The dealer Id is {{ currentDealer.id }}.
                                                </v-alert>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            v-if="(!leadsTOSLoading) && (!leadsTOSValid) && (!leadsTOSFirstLoad)"
                                            row
                                            class="px-5 py-1">
                                            <v-flex xs12>
                                                <v-alert
                                                    :value="true"
                                                    color="error"
                                                    icon="warning"
                                                    outline>
                                                    Please add your self to the page and go accept the <a
                                                        class="red--text"
                                                        target="_blank"
                                                        href="https://www.facebook.com/ads/leadgen/tos">Facebook leadgen terms of service</a> for {{ currentDealer.name }}.
                                                </v-alert>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            v-if="(!hasCompletedOnboarding())"
                                            row
                                            class="px-5 py-1">
                                            <v-flex xs12>
                                                <v-alert
                                                    :value="true"
                                                    color="orange"
                                                    icon="warning"
                                                    outline>
                                                    {{ currentDealer.name }} has not completed onboarding yet. Check out the  <a
                                                        class="orange--text"
                                                        target="_blank"
                                                        :href="'/dealers/' + currentDealer.id">onboarding status</a> of this dealer before proceeding.
                                                </v-alert>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            class="py-5 ma-0 form-button"
                                            row
                                            justify-center
                                            align-center>
                                            <v-flex xs12>
                                                <div class="text-xs-center">
                                                    <v-btn
                                                        flat
                                                        color="white"
                                                        large
                                                        :disabled="!(((!addressLoading) && addressValid) && ((!leadsTOSLoading) && leadsTOSValid))"
                                                        @click.native="e1++">
                                                        Continue
                                                    </v-btn>
                                                </div>
                                            </v-flex>
                                        </v-layout>
                                    </v-form>
                                </v-stepper-content>
                                <v-stepper-content step="2">
                                    <v-form class="px-2">
                                        <v-layout
                                            row
                                            class="px-5 py-1">
                                            <v-flex xs12>
                                                <v-autocomplete
                                                    v-model="selectedPlay"
                                                    :items="plays"
                                                    item-text="display_name"
                                                    :loading="loadingPlays"
                                                    label="Play"
                                                    return-object
                                                    light />
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            class="py-5 ma-0 form-button"
                                            row
                                            justify-center
                                            align-center>
                                            <v-flex xs12>
                                                <div class="text-xs-center">
                                                    <v-btn
                                                        flat
                                                        large
                                                        color="white"
                                                        @click.native="e1--">
                                                        Back
                                                    </v-btn>
                                                    <v-btn
                                                        flat
                                                        large
                                                        color="white"
                                                        @click.native="e1++">
                                                        Continue
                                                    </v-btn>
                                                </div>
                                            </v-flex>
                                        </v-layout>
                                    </v-form>
                                </v-stepper-content>
                                <v-stepper-content step="3">
                                    <v-form class="px-2">
                                        <h2 class="pt-4 pb-2 headline">
                                            Monthly Budget Allocations
                                        </h2>
                                        <v-layout
                                            v-for="campaign in campaigns"
                                            :key="campaign.remote_name"
                                            row
                                            class="px-5 py-3">
                                            <v-flex xs12>
                                                <v-text-field
                                                    v-model="campaign.allocation"
                                                    :label="campaign.name"
                                                    type="number"
                                                    :rules="[...requiredRules, v => v / 30 >= campaign.minimum_budget || 'More budget needed to build ads']"
                                                    light />
                                                <div>
                                                    Daily Budget: ${{ dailyBudget(campaign.allocation) }}
                                                </div>
                                            </v-flex>
                                        </v-layout>
                                        <h2 class="pt-4 pb-2 headline">
                                            Radius Allocations
                                        </h2>
                                        <v-switch
                                            v-model="singleRadius"
                                            label="Single Radius"
                                            color="light-blue"
                                            class="justify-center pt-5 pb-3 my-0" />
                                        <template v-if="!singleRadius">
                                            <v-layout
                                                v-for="adSet in adSets"
                                                :key="adSet.remote_name"
                                                row
                                                class="px-5 py-3">
                                                <v-flex xs12>
                                                    <v-text-field
                                                        v-model="adSet.allocation"
                                                        :label="adSet.name"
                                                        type="number"
                                                        :rules="[...requiredRules, v => v >= 15 || 'The radius needs to be larger', v => v <= 50 || 'The radius needs to be smaller']"
                                                        light />
                                                </v-flex>
                                            </v-layout>
                                        </template>
                                        <template v-if="singleRadius">
                                            <v-layout class="px-5 py-3">
                                                <v-flex
                                                    xs12>
                                                    <v-text-field
                                                        v-model="singleRadiusValue"
                                                        type="number"
                                                        label="Radius (mi)"
                                                        :rules="[...requiredRules, v => v >= 15 || 'The radius needs to be larger', v => v <= 50 || 'The radius needs to be smaller']"
                                                        light />
                                                </v-flex>
                                            </v-layout>
                                        </template>
                                        <h2 class="pt-4 pb-2 headline">
                                            Landing Page Urls
                                        </h2>
                                        <v-layout
                                            v-for="adCreative in adCreatives"
                                            :key="adCreative.remote_name"
                                            row
                                            class="px-5 py-3">
                                            <v-flex xs12>
                                                <v-text-field
                                                    v-model="adCreative.landing_page_url"
                                                    :label="adCreative.name"
                                                    light />
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            row
                                            class="px-5 py-1">
                                            <v-flex xs12>
                                                <v-list
                                                    v-for="update in updates.slice().reverse()"
                                                    :key="update.id"
                                                    light>
                                                    <v-list-tile
                                                        v-clipboard:copy="update.value"
                                                        v-clipboard:success="onCopy"
                                                        v-clipboard:error="onError"
                                                        avatar
                                                        @click.prevent>
                                                        <v-list-tile-content>
                                                            <v-list-tile-action-text>
                                                                {{ update.value }}...
                                                            </v-list-tile-action-text>
                                                        </v-list-tile-content>
                                                    </v-list-tile>
                                                </v-list>
                                            </v-flex>
                                        </v-layout>
                                        <v-layout
                                            class="py-5 ma-0 form-button"
                                            row
                                            justify-center
                                            align-center>
                                            <v-flex xs12>
                                                <div class="text-xs-center">
                                                    <v-btn
                                                        flat
                                                        large
                                                        color="white"
                                                        @click.native="e1--">
                                                        Back
                                                    </v-btn>
                                                    <v-btn
                                                        flat
                                                        large
                                                        color="white"
                                                        @click.native="buildAds()">
                                                        Build
                                                        Ads
                                                    </v-btn>
                                                </div>
                                            </v-flex>
                                        </v-layout>
                                    </v-form>
                                </v-stepper-content>
                            </v-stepper-items>
                        </v-stepper>
                    </v-container>
                </v-card-text>
            </v-card>
        </v-flex>
    </v-layout>
</template>

<script>
    import HTTP from '../../http';
    import DealerPickerGlobal from '../globals/DealerPickerGlobal';
    import { mapState } from 'vuex';
    import ApiQuery from '../../api-query';
    import validationRules from '../../helpers/validationRules';

    export default {
        components: {
            DealerPickerGlobal
        },
        data() {
            return {
                requiredRules: validationRules.requiredRules,
                valid: false,
                names: ['test', 'fname', 'lname'],
                e1: null,
                loadingPlays: true,
                selectedPlay: null,
                plays: [],
                campaigns: [],
                adSets: [],
                adCreatives: [],
                updates: [],
                count: 0,
                annotations: null,
                budgetTypeMonthly: true,
                singleRadius: true,
                singleRadiusValue: 15,
                addressValid: false,
                addressLoading: false,
                addressFirstLoad: true,
                leadsTOSValid: false,
                leadsTOSLoading: false,
                leadsTOSFirstLoad: true,
            };
        },
        computed: {
            ...mapState({
                currentDealer: (state) => state.dealer.currentDealer,
            }),
        },
        watch: {
            selectedPlay() {
                this.campaigns = [];
                this.adSets = [];
                this.adCreatives = [];

                (new ApiQuery('plays/' + this.selectedPlay.id + '/campaigns'))
                    .get()
                    .then(response => {
                        this.campaigns = response.data.campaigns;
                        this.adSets = response.data.ad_sets;
                        this.adCreatives = response.data.ad_creatives;
                    })
                    .catch(e => {
                        console.log(e);
                    });
            },
            currentDealer() {
                this.checkAddress();
                this.checkLeadsTOS();
            }
        },
        created() {
            this.checkAddress();
            this.checkLeadsTOS();
        },
        mounted() {
            (new ApiQuery('plays'))
                .setPageSize(1000)
                .get()
                .then(response => {
                    this.plays = response.data.data;
                    this.loadingPlays = false;
                })
                .catch(e => {
                    console.log(e);
                });
        },
        methods: {
            dailyBudget(allocation) {
                return allocation ? Math.round(allocation / 30) : 0.00;
            },
            buildAds() {
                let i;
                let budgetAllocations = [];
                let radiusAllocations = [];
                let landingPageUrls = [];

                for (i in this.campaigns) {

                    budgetAllocations.push({
                        'campaign': this.campaigns[i].remote_name,
                        'allocation': this.campaigns[i].allocation,
                    });
                }

                for (i in this.adSets) {
                    radiusAllocations.push({
                        'ad_set': this.adSets[i].remote_name,
                        'allocation': this.singleRadius ? this.singleRadiusValue : this.adSets[i].allocation,
                    });
                }

                for (i in this.adCreatives) {
                    landingPageUrls.push({
                        'ad_creative': this.adCreatives[i].remote_name,
                        'landing_page_url': this.adCreatives[i].landing_page_url,
                    });
                }

                (new HTTP)
                    .post(
                        '/dealers/' + this.currentDealer.id + '/build-ads',
                        {
                            play_id: this.selectedPlay.id,
                            activate_pusher: true,
                            budget_allocations: budgetAllocations,
                            radius_allocations: radiusAllocations,
                            landing_page_urls: landingPageUrls,
                            budget_type: this.budgetTypeMonthly ? 'monthly' : 'daily',
                            skip_validation: true
                        }
                    )
                    .then((response) => {
                        this.$flash('Play build started', 'green');
                        this.updates.push({ id: this.count, value: 'Play build started' });
                        this.count++;
                        this.$echo.channel('inventory-channel-' + response.data.data.uuid)
                            .listen('InventoryStatusUpdated', (e) => {
                                this.updates.push({ id: this.count, value: e.update });
                                this.count++;
                                console.log(e);
                            });
                    })
                    .catch((error) => {
                        console.log(error);
                        this.$flash(error.response.data.message, 'red');
                        this.updates.push(error.response.data.message);
                    });
            },
            onCopy(e) {
                this.$flash('\'' + e.text + '\' copied to clipboard!', 'green');
            },
            onError() {
                this.$flash('Failed to copy text.', 'red');
            },
            checkAddress() {
                if (!this.currentDealer) {
                    return;
                }


                this.addressValid = false;
                this.addressLoading = true;
                (new HTTP).post('dealers/' + this.currentDealer.id +  '/validate/address')
                    .then(() => {
                        //This means the address is valid
                        this.addressValid = true;
                        this.addressLoading = false;
                        this.addressFirstLoad = false;
                        console.log('Address is valid for Dealer Id:' + this.currentDealer.id);
                    })
                    .catch((error) => {
                        //The address is not valid
                        console.log(error);
                        this.addressValid = false;
                        this.addressLoading = false;
                        this.addressFirstLoad = false;
                    });
            },
            checkLeadsTOS() {
                if (!this.currentDealer) {
                    return;
                }

                this.leadsTOSValid = false;
                this.leadsTOSLoading = true;
                (new HTTP).post('dealers/' + this.currentDealer.id +  '/validate/leadgen-tos-accepted')
                    .then(() => {
                        //This means the address is valid
                        this.leadsTOSValid = true;
                        this.leadsTOSLoading = false;
                        this.leadsTOSFirstLoad = false;
                        console.log('Leads TOS is valid for Dealer Id:' + this.currentDealer.id);
                    })
                    .catch((error) => {
                        //The address is not valid
                        this.leadsTOSValid = false;
                        this.leadsTOSLoading = false;
                        this.leadsTOSFirstLoad = false;
                        console.log(error);
                    });
            },
            hasCompletedOnboarding() {
                if (!this.currentDealer) {
                    return false;
                }

                if (this.currentDealer.plumbing_request_state?.hasOwnProperty('plumbing_request_completed')) {
                    return true;
                }

                // Since the new onboarding doesn't use plumbing just return true for now
                return true;
            }
        }
    };
</script>

