<template>
    <v-layout wrap>
        <v-flex class="md8 xs12">
            <v-layout
                wrap>
                <v-flex class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Dealer ID
                        </template>
                        <copy-text :value="dealer.id" />
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.address"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Address
                        </template>
                        {{ dealer.address }}
                        <br>
                        {{ dealer.city }}, {{ dealer.state }} {{ dealer.zip }}
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.phone"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Phone Number
                        </template>
                        {{ dealer.phone }}
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.site_base_url"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Website
                        </template>
                        <a
                            :href="dealer.site_base_url"
                            target="_blank">
                            {{ website }}
                        </a>
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.site_provider"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Site Provider
                        </template>
                        {{ dealer.site_provider.name }}
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.tag_manager_container_id"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            GTM Container
                        </template>
                        <div class="layout row align-center">
                            <span>{{ dealer.tag_manager_container_id }}</span>
                            <v-btn
                                class="ml-2 download-button"
                                text
                                icon
                                small
                                @click="onGtmDownloadClick">
                                <v-icon color="primary">
                                    download
                                </v-icon>
                            </v-btn>
                            <copy-text
                                show-icon-only
                                :value="dealer.tag_manager_container_id" />
                        </div>
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.uses_event_flow"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Event Flow
                        </template>
                        <div class="layout row align-center">
                            <v-btn
                                class="ml-2 download-button"
                                text
                                icon
                                small
                                @click="onEventFlowDownloadClick">
                                <v-icon color="primary">
                                    download
                                </v-icon>
                            </v-btn>
                            <copy-text
                                show-icon-only
                                :value="dealer.uuid" />
                        </div>
                    </data-field>
                </v-flex>
                <v-flex
                    v-if="dealer.created_at"
                    class="sm6 xs12 pa-3">
                    <data-field>
                        <template #label>
                            Created
                        </template>
                        {{ dealer.created_at.date | localizeTimezone | moment('MM/DD/YY @ h:mma') }}
                    </data-field>
                </v-flex>
            </v-layout>
        </v-flex>
        <v-flex
            v-if="coordinates"
            class="md4 xs12">
            <gmap-map
                :center="coordinates"
                :zoom="13"
                :options="{
                    zoomControl: true,
                    mapTypeControl: false,
                    scaleControl: false,
                    streetViewControl: false,
                    rotateControl: false,
                    fullscreenControl: false,
                    disableDefaultUi: true
                }"
                style="width: 100%; height: 100%; min-height: 200px;">
                <gmap-marker :position="coordinates" />
            </gmap-map>
        </v-flex>
    </v-layout>
</template>

<script>
import GmapMap from 'vue2-google-maps/src/components/map';
import GmapMarker from 'vue2-google-maps/src/components/marker';
import DataField from '../../globals/DataField';
import CopyText from '../../globals/CopyText';
import downloadGtmCode from '../../../helpers/gtmCode';
import downloadEventFlowCode from '../../../helpers/eventFlowCode';

export default {
    components: {
        CopyText,
        GmapMap,
        GmapMarker,
        DataField,
        
    },
    props: {
        dealer: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            yesterday: new Date(Date.now()-1*24*60*60*1000),
        };
    },
    computed: {
        coordinates() {
            if (!this.dealer.latitude || !this.dealer.longitude) {
                return null;
            }

            return {
                lat: parseFloat(this.dealer.latitude),
                lng: parseFloat(this.dealer.longitude)
            };
        },
        website() {
            if (!this.dealer.site_base_url) {
                return null;
            }
            const url = new URL(this.dealer.site_base_url);
            return url.hostname;
        }
    },
    methods: {
        onGtmDownloadClick() {
            downloadGtmCode(this.dealer.tag_manager_container_id);
        },
        onEventFlowDownloadClick() {
            downloadEventFlowCode(this.dealer.uuid);
        }
    }
};
</script>

<style lang="scss" scoped>
.download-button {
    margin: 0;
    i {
        font-size: 1.3rem;
    }
}
</style>
