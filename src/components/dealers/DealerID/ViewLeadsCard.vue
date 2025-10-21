<template>
    <v-card
        light
        class="simple-card">
        <v-toolbar>
            <v-toolbar-title>Leads</v-toolbar-title>
            <v-spacer />
            <v-text-field
                v-model="search"
                append-icon="search"
                label="Search..."
                single-line
                hide-details
                light />
            <v-spacer />
            <template>
                <v-tooltip
                    v-model="shouldRefreshLeads"
                    top>
                    <v-btn
                        slot="activator"
                        icon
                        @click="refreshLeads()">
                        <v-icon>refresh</v-icon>
                    </v-btn>
                    <span>Refresh Leads</span>
                </v-tooltip>
            </template>
        </v-toolbar>
        <v-data-table
            :headers="headers"
            :items="leads"
            :search="search"
            :total-items="pagination.totalItems"
            :pagination.sync="pagination"
            :loading="(loadingLeads) ? 'primary' : false"
            hide-actions
            @update:pagination="onUpdatePagination">
            <template
                slot="items"
                slot-scope="props">
                <router-link
                    tag="tr"
                    :to="(toLink === null) ? /leads/+props.item.id : toLink">
                    <td>
                        <div class="d-flex align-center align-content-center">
                            <div>
                                <template v-if="props.item.customer_name !== null">
                                    {{ props.item.customer_name }}<br>
                                </template>
                            </div>
                            <div>
                                <v-btn
                                    v-if="props.item.call_recording !== null"
                                    slot="activator"
                                    :small="true"
                                    outline
                                    icon
                                    @mouseover="toLink = ''"
                                    @mouseout="toLink = /leads/+props.item.id"
                                    @click="audioModal = true; selectedRecording = props.item.call_recording.recording; selectedLead = props.item">
                                    <v-icon>play_arrow</v-icon>
                                </v-btn>
                            </div>
                        </div>
                    </td>
                    <td>{{ props.item.lead_created_at.date | localizeTimezone | moment("MMM Do YYYY, h:mm:ss a") }}</td>
                </router-link>
            </template>
        </v-data-table>
        <v-dialog
            v-model="audioModal"
            max-width="500px">
            <v-card>
                <v-card-title class="pa-0">
                    <v-spacer />
                    <v-btn
                        icon
                        @click="audioModal = false">
                        <v-icon>close</v-icon>
                    </v-btn>
                </v-card-title>
                <audio-player
                    :audio-modal="audioModal"
                    :auto-play="true"
                    :file="selectedRecording" />
                <v-card-text
                    v-if="selectedLead !== null"
                    class="text-xs-center">
                    <template v-if="selectedLead.customer_name !== null">
                        {{ selectedLead.customer_name }}<br>
                    </template>
                    <template v-if="selectedLead.customer_phone_number !== null">
                        {{ selectedLead.customer_phone_number }}<br>
                    </template>
                    <template v-if="selectedLead.customer_email !== null">
                        {{ selectedLead.customer_email }}<br>
                    </template>
                    <template v-if="selectedLead.lead_created_at !== null">
                        {{ selectedLead.lead_created_at.date | localizeTimezone | moment("MMM Do YYYY, h:mm:ss a") }}
                    </template>
                </v-card-text>
            </v-card>
        </v-dialog>
        <div class="text-xs-center mb-3">
            <template v-if="raw.meta">
                <v-pagination
                    v-model="pagination.page"
                    :length="raw.meta.last_page"
                    :total-visible="5"
                    prev-icon="mdi-menu-left"
                    next-icon="mdi-menu-right"
                    @input="onPaging" />
            </template>
        </div>
    </v-card>
</template>

<script>
    //todo localize timezone in moment
    // import moment from 'moment';
    import AudioPlayer from '../../globals/AudioPlayer.vue';
    import ApiQuery from '../../../api-query';

    export default {
        components: {
            AudioPlayer
        },
        props: {
            dealer: {
                type: Object,
                required: true
            }
        },
        data() {
            return {
                pagination: {
                    sortBy: 'lead_created_at',
                    descending: true,
                    rowsPerPage: 10,
                    totalItems: 0,
                    page: 1
                },
                search: '',
                raw: [],
                headers: [
                    { text: 'Name', value: 'customer_name', align: 'left' },
                    { text: 'Submitted', value: 'lead_created_at', align: 'left' }
                ],
                leads: [],
                loadingLeads: true,
                shouldRefreshLeads: false,
                selectedRecording: '',
                selectedLead: null,
                audioModal: false,
                toLink: null
            };
        },
        computed: {
            now() {
                return Date.now();
            }
        },
        watch: {
            search() {
                if(this.typingTimer) clearTimeout(this.typingTimer);

                this.typingTimer = setTimeout(() => {
                    this.getLeads();
                }, 2000);
            },
        },
        created() {
            this.getLeads();
        },
        methods: {
            getLeads() {
                this.loadingLeads = true;

                (new ApiQuery('dealers/' + this.dealer.id + '/stored_leads'))
                    .setPaginationOptionsFromVuetifyDataTable(this.pagination)
                    .setSearchQuery(this.search)
                    .withRelationships(
                        'stored_leads.dealer',
                        'stored_leads.call_recording',
                    )
                    .get()
                    .then(response => {
                        this.raw = response.data;
                        this.leads = response.data.data;
                        this.loadingLeads = false;
                        this.pagination.totalItems = this.raw.meta.total;
                    });
            },
            onPaging() {
                this.getLeads();
            },
            onUpdatePagination() {
                if (this.raw.meta)  {
                    this.$set(this.pagination, 'totalItems', this.raw.meta.total);
                    this.$set(this.pagination, 'page', this.raw.meta.current_page);
                }
            },
            refreshLeads() {
                this.getLeads();
            }
        }
    };
</script>