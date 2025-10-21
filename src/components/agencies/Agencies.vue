<template>
    <v-layout>
        <v-flex xs12>
            <v-card class="wrap-content gray-icons agencies-table-wrapper">
                <div class="agencies-header">
                    <v-toolbar-title class="light-blue--text title-block">
                        Resellers
                    </v-toolbar-title>
                    <div>
                        <action-button
                            icon="refresh"
                            :disabled="loadingAgencies"
                            @click="onRefresh">
                            Refresh
                        </action-button>
                        <action-button
                            class="ml-3"
                            icon="add"
                            :disabled="loadingAgencies"
                            @click="$router.push({ name: 'agency-new' })">
                            Add Agency
                        </action-button>
                    </div>
                </div>
                <custom-table
                    ref="agenciesTable"
                    name="agencies"
                    min-width="1200px"
                    :items="agencies"
                    :fields="fields"
                    :loading="loadingAgencies"
                    :pagination="pagination"
                    :rows-per-page="pagination.rowsPerPage"
                    :total-items="pagination.meta.totalItems"
                    :notification="notification"
                    :notification-type="notificationType"
                    @update-pagination="updateAgencies"
                    @search="onSearch" />
            </v-card>
        </v-flex>
    </v-layout>
</template>

<script>
import ActionButton from '@/components/globals/ActionButton';
import CustomTable from '@/components/globals/CustomTable/index.vue';
import { debounce } from 'lodash';

export default {
    components: {
        CustomTable,
        ActionButton
    },
    title: 'Agencies',
    data() {
        return {
            raw: [],
            search: '',
            agencies: [],
            notification: '',
            notificationType: '',
            loadingAgencies: true,
            pagination: {
                rowsPerPage: 25,
                page: 1,
                sortBy: 'name',
                descending: false,
                meta: {
                    totalItems: 1,
                    current_page: 1,
                    last_page: 1,
                    to: 1,
                    from: 1
                }
            },
            fields: [
                {
                    id: 'id',
                    header: 'ID',
                    value: 'id',
                    align: 'left',
                    width: '15%',
                    sortable: true,
                    type: 'component',
                    component: () => import('@/components/agencies/AgencyLink.vue'),
                    props: {
                        type: 'id'
                    }
                },
                {
                    id: 'name',
                    header: 'Name',
                    value: 'name',
                    align: 'left',
                    width: '30%',
                    sortable: true,
                    type: 'component',
                    component: () => import('@/components/agencies/AgencyLink.vue'),
                    props: {
                        type: 'name'
                    }
                },
                {
                    id: 'url',
                    header: 'Website URL',
                    value: 'url',
                    align: 'left',
                    width: '30%',
                    type: 'component',
                    component: () => import('@/components/agencies/AgencyLink.vue'),
                },
                {
                    id: 'leads_from_email',
                    header: 'Leads From Email',
                    value: 'leads_from_email',
                    align: 'left',
                    width: '25%',
                    sortable: true,
                    type: 'single'
                }
            ]
        };
    },
    mounted() {
        this.getAgencies();
    },
    methods: {
        async onRefresh() {
            const restPagination = {
                rowsPerPage: 25,
                page: 1,
                sortBy: 'name',
                descending: true,
            };
            Object.assign(this.pagination, restPagination);
            this.$refs.agenciesTable.clearSearch();
            this.search = '';
            await this.getAgencies();
        },
        onSearch: debounce(async function(search) {
            if (search) {
                this.search = search;
            } else {
                this.search = '';
            }
            await this.getAgencies();
        }, 500),
        async updateAgencies(pagination) {
            Object.assign(this.pagination, pagination);
            await this.getAgencies();
        },
        async getAgencies() {
            try {
                this.loadingAgencies = true;
                const response = await this.$apiRepository.getAgencies(this.pagination, this.search);
                this.agencies = response.data.data;
                this.raw = response.data;
                // updating pagination
                const newpagination = { ...this.pagination };
                newpagination.meta.totalItems = this.raw.meta.total;
                newpagination.meta.current_page = this.raw.meta.current_page;
                newpagination.meta.last_page = this.raw.meta.last_page;
                newpagination.meta.to = this.raw.meta.to;
                newpagination.meta.from = this.raw.meta.from;
                this.pagination = newpagination;
            } catch (error) {
                console.log('Error retrieving agencies', error);
                this.notification = error + '!';
                this.notificationType = 'error';
            } finally {
                this.loadingAgencies = false;
            }
        }
    }
};
</script>

<style lang="scss">
.agencies-table-wrapper {
    .sort-by {
        .v-select__selection {
            max-width: 110px !important;
            text-overflow: ellipsis;
            overflow: hidden;
        }
    }
}
.agencies-header {
    padding: 15px 25px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid $alabaster-dark;
}
</style>
