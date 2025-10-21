<template>
    <styled-interface>
        <template #interface-toolbar>
            <dealer-picker-global class="flex md3 xs12 mr-5" />

            <div class="flex md3 xs12 mt-4">
                <v-tooltip
                    bottom
                    nudge-top="20">
                    <template #activator="{ on }">
                        <div v-on="!dealerId ? on : null">
                            <v-text-field
                                ref="vinSearch"
                                v-model="vin"
                                :disabled="!dealerId"
                                append-icon="search"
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
            </div>
        </template>

        <template #interface-heading>
            Reports
        </template>

        <styled-card>
            <template #heading>
                Inventory Health
            </template>

            <template #action-buttons>
                <action-button
                    icon="refresh"
                    :loading="loading"
                    @click="vin = ''">
                    Reset
                </action-button>
            </template>

            <div class="pt-2 px-4 pb-2">
                <loader v-if="loading" />
                <metabase-embed
                    v-bind="embedProps"
                    @load="loading = false"
                    @error="loading = false" />
            </div>
        </styled-card>
    </styled-interface>
</template>

<script>
import ActionButton from '../globals/ActionButton.vue';
import DealerPickerGlobal from '../globals/DealerPickerGlobal.vue';
import StyledInterface from '../globals/StyledInterface.vue';
import StyledCard from '../globals/StyledCard.vue';
import Loader from '../globals/Loader.vue';
import MetabaseEmbed from '../globals/MetabaseEmbed.vue';
import debounce from 'debounce';
import { mapState } from 'vuex';


export default {
    components: {
        ActionButton,
        DealerPickerGlobal,
        Loader,
        MetabaseEmbed,
        StyledInterface,
        StyledCard
    },
    title: 'Inventory Report',
    data() {
        return {
            loading: true,
            vin: '',
            vinRules: [
                v =>
                    !v.length ? true :
                    (/[A-HJ-NPR-Z\d]{8}[\dX][A-HJ-NPR-Z\d]{3}[\dA-Z]\d{4}/i.test(v)
                    || 'Must be a valid vin'),
            ]
        };
    },
    computed: {
        ...mapState({
            dealerId: (state) => state.dealer.currentDealerId
        }),
        embedProps() {

            if (this.vin.length) {
                return {
                    embedKey: 'dealer-inventory-vin-detail',
                    dealerId: this.dealerId,
                    vin: this.vin
                };
            }

            return {
                embedKey: 'dealer-inventory-overview',
                dealerId: this.dealerId
            };
        },
    },
    watch: {
        embedProps(value) {
            this.loading = (value) ? true : false;
        }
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
    }
};
</script>
