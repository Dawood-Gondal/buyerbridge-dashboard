<template>
    <v-container
        fluid
        class="gray-icons pa-0 onboarding-status">
        <!--Head block-->
        <v-container
            pa-0
            ma-0
            grid-list-xl
            pt-3
            fluid>
            <v-layout
                row
                class="toolbar-panel gray-icons">
                <v-flex
                    md8
                    xs12
                    class="top-dashboard-box">
                    <v-form class="form-filter">
                        <v-layout
                            row
                            align-center>
                            <v-flex
                                v-if="$userIsInternal()"
                                md4
                                xs12>
                                <agency-picker
                                    :agency="agencyId"
                                    @selection="onAgencySelection" />
                            </v-flex>
                            <v-flex
                                md4
                                sm4
                                xs12>
                                <dealer-picker
                                    :dealer="dealerId"
                                    :agency-id="agencyId"
                                    @selection="onDealerSelection"
                                    @dealer-load="onDefaultDealerLoaded" />
                            </v-flex>

                            <v-flex
                                md4
                                xs12>
                                <v-tooltip
                                    bottom
                                    nudge-top="20">
                                    <template #activator="{ on }">
                                        <div v-on="!dealerId ? on : null">
                                            <v-text-field 
                                                ref="vinSearch"
                                                :disabled="!dealerId"
                                                append-icon="search"
                                                :value="vin"
                                                :rules="vinRules"
                                                class="search body-2 mt-0 pt-0"
                                                placeholder="Search by VIN" 
                                                color="grey lighten-1"
                                                single-line 
                                                light
                                                @input="onVinSearch" />
                                        </div>
                                    </template>
                                    <span>Select a dealer to search by VIN</span>
                                </v-tooltip>
                            </v-flex>   
                        </v-layout>
                    </v-form>
                </v-flex>
            </v-layout>
        </v-container>
        <!--End Head block-->
        <v-layout>
            <v-flex xs12>
                <v-toolbar class="title-toolbar mt-4 mb-2">
                    <h2>Reports</h2>
                </v-toolbar>

                <!--Card block-->
                <div class="wrap-content gray-icons pt-3 pb-0 px-4">
                    <!--Title block-->
                    <v-toolbar
                        height="50"
                        light
                        color="white"
                        class="px-2 py-0">
                        <v-toolbar-title class="light-blue--text title-block">
                            Inventory Overview {{ dealer ? `- ${dealer.name}` : null }} {{ vin ? `- ${vin}` : null }}
                        </v-toolbar-title>
                        <v-spacer />
                        <v-toolbar-items>
                            <div class="btn-box mb-0 ml-3">
                                <v-btn
                                    icon
                                    @click="reset">
                                    <v-icon>refresh</v-icon>
                                </v-btn>
                                <span>Reset Report</span>
                            </div>
                        </v-toolbar-items>
                    </v-toolbar>
                    <!--Title block-->


                    <loader
                        v-if="loading"
                        class="mb-5" />
                    
                    <metabase-embed 
                        v-if="embedProps"
                        v-bind="embedProps"
                        @load="loading = false"
                        @error="loading = false" />

                    <div v-else>
                        <p class="my-5 text-md-center">
                            {{ noResultsMessage }}
                        </p>
                    </div>
                </div>
            </v-flex>
        </v-layout>
    </v-container>
</template>

<script>
import DealerPicker from '../globals/DealerPicker.vue';
import AgencyPicker from '../globals/AgencyPicker.vue';
import Loader from '../globals/Loader.vue';
import MetabaseEmbed from '../globals/MetabaseEmbed.vue';
import syncQuery from '../../mixins/sync-query';
import debounce from 'debounce';



export default {
    components: {
        AgencyPicker,
        DealerPicker,
        Loader,
        MetabaseEmbed
    },
    mixins: [
        syncQuery
    ],
    title: 'Inventory Report',
    data() {
        return {
            agencyId: null,
            dealerId: null,
            dealer: null,
            vin: '',
            loading: false,
            vinRules: [
                v =>
                    !v.length ? true :
                    (/[A-HJ-NPR-Z\d]{8}[\dX][A-HJ-NPR-Z\d]{3}[\dA-Z]\d{4}/i.test(v) 
                    || 'Must be a valid vin'),
            ]
        };
    },
    computed: {
        embedProps() {

            if (this.dealerId && this.vin.length) {
                return {
                    embedKey: 'dealer-inventory-vin-detail',
                    dealerId: this.dealerId,
                    vin: this.vin
                };
            }

            if (this.dealerId) {
                return {
                    embedKey: 'dealer-inventory-overview',
                    dealerId: this.dealerId
                };
            }

            if (this.agencyId) {
                return {
                    embedKey: 'agency-inventory-overview',
                    agencyId: this.agencyId
                };
            }

            return null;
        },
        noResultsMessage() {

            if (this.$userIsInternal()) {
                return 'Please select an agency to view these reports';
            }
            
            return 'Your user account is not associated with an agency so these reports cannot be accessed';
        }
    },
    watch: {
        embedProps(value) {
            this.loading = (value) ? true : false;
        }
    },
    created() {
        this.agencyId = window.userHasAgency() ? window.getUserAgencyId() : null;

        this.loading = (this.agencyId) ? true : false;

        this.syncQuery([
           'vin',
           {
                localField: 'dealerId',
                queryField: 'dealerId',
                query2local: v => +v
            },
            {
                localField: 'agencyId',
                queryField: 'agencyId',
                query2local: v => +v
            }
        ]);
    },
    methods: {
        onVinSearch: debounce(function(value) {
            // If there's a value and the field is valid set the vin
            if (value.length && this.$refs.vinSearch.valid) {
                this.vin = value;
            }
            // Allow the user to reset the field by removing the vin
            if (!value.length) {
                this.vin = value;
            }
        }, 300),
        onAgencySelection(agency) {
            this.agencyId = agency.id;
        },
        onDealerSelection(dealer) {
            if (this.$userIsInternal()) {
                this.agencyId = dealer.agency.id;
            }
            this.dealerId = dealer.id;
            this.dealer = dealer;
            this.vin = '';
        },
        onDefaultDealerLoaded(dealer) {
            this.dealer = dealer;
        },
        reset() {
            this.agencyId = null;
            this.dealerId = null;
            this.dealer = null;
            this.vin = '';
        }
    }
};
</script>