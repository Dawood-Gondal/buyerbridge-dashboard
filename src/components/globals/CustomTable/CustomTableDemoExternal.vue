<template>
    <div class="users-table">
        <styled-interface hide-toolbar>
            <styled-card class="mb-4">
                <template #heading>
                    <div class="heading-wrapper">
                        <div>All Users</div>
                        <div
                            v-if="userIsAdmin"
                            class="admin-only pa-2 ml-4">
                            <v-checkbox
                                v-model="allAgencies"
                                label="All agencies"
                                color="primary"
                                class="styled-checkbox" />
                        </div>
                    </div>
                </template>
                <template #action-buttons>
                    <action-button
                        icon="refresh"
                        @click.prevent="onRefresh">
                        Refresh
                    </action-button>
                </template>
                <custom-table
                    ref="usersTable"
                    :items="users"
                    :fields="fields"
                    :reset="reset"
                    :loading="loading"
                    :pagination="pagination"
                    :rows-per-page="pagination.rowsPerPage"
                    :total-items="pagination.meta.totalItems"
                    :notification="notification"
                    :notification-type="notificationType"
                    name="users"
                    min-width="1200px"
                    @update-pagination="updatePagination"
                    @search="onSearch" />
            </styled-card>
        </styled-interface>
    </div>
</template>

<script>
import CustomTable from '@/components/globals/CustomTable/index.vue';
import StyledCard from '@/components/globals/StyledCard';
import StyledInterface from '@/components/globals/StyledInterface';
import ActionButton from '@/components/globals/ActionButton';
import ApiQuery from '@/api-query';
import { mapState, mapGetters } from 'vuex';
import { debounce } from 'lodash';

export default {
    name: 'CustomTableDemo',
    components: {
        CustomTable,
        StyledCard,
        StyledInterface,
        ActionButton,
    },
    data() {
        return {
            reset: false,
            loading: true,
            allAgencies: false,
            fields: [
                {
                    id: 'id',
                    header: 'ID',
                    value: 'id',
                    align: 'left',
                    width: '80px',
                    sortable: true,
                    type: 'single',
                },
                {
                    id: 'name',
                    header: 'Username',
                    value: 'name',
                    align: 'left',
                    width: '170px',
                    sortable: true,
                    type: 'single',
                },
                {
                    id: 'email',
                    header: 'Email',
                    value: 'email',
                    align: 'left',
                    width: '220px',
                    sortable: true,
                    type: 'single',
                },
                {
                    id: 'roles',
                    header: 'Role(s)',
                    value: 'roles.data.0.display_name',
                    align: 'left',
                    width: '110px',
                    type: 'single',
                },
                {
                    id: 'dealers',
                    header: 'Dealer(s)',
                    value: '',
                    align: 'left',
                    width: '170px',
                    type: 'component',
                    component: () => import('@/components/users/UserDealers.vue'),
                },
                {
                    id: 'car',
                    header: '',
                    value: '',
                    align: 'center',
                    width: '70px',
                    type: 'component',
                    component: () => import('@/components/users/UserActionButton.vue'),
                    callback: (value) => {
                        console.log(value);
                    },
                    props: {
                        icon: 'car',
                        message: 'Add Dealers'
                    }
                },
                {
                    id: 'mail',
                    header: '',
                    value: '',
                    align: 'center',
                    width: '70px',
                    type: 'component',
                    component: () => import('@/components/users/UserActionButton.vue'),
                    callback: (value) => {
                        console.log(value);
                    },
                    props: {
                        icon: 'mail',
                        message: 'Password Reset'
                    }
                },
                {
                    id: 'trash',
                    header: '',
                    value: '',
                    align: 'center',
                    width: '70px',
                    type: 'component',
                    component: () => import('@/components/users/UserActionButton.vue'),
                    callback: (value) => {
                        console.log(value);
                    },
                    props: {
                        icon: 'trash',
                        message: 'Delete'
                    }
                },
            ],
            users: [],
            raw: [],
            pagination: {
                rowsPerPage: 25,
                page: 1,
                sortBy: 'name',
                descending: true,
                meta: {
                    totalItems: null,
                    current_page: null,
                    last_page: null,
                    to: null,
                    from: null,
                }
            },
            search: '',
            notification: '',
            notificationType: ''
        };
    },
    watch: {
        allAgencies() {
            this.getUsers();
        }
    },
    computed: {
        ...mapState({
            currentAgency: (state) => state.agency.currentAgency
        }),
        ...mapGetters([
            'userIsAdmin'
        ]),
    },
    created() {
        this.$title = 'Users';
        this.getUsers();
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
            this.$refs.usersTable.clearSearch();
            this.search = '';
            await this.getUsers();
        },
        onSearch: debounce(async function(search) {
            if (search) {
                this.search = search;
            } else {
                this.search = '';
            }
            await this.getUsers();
        }, 300),
        async updatePagination(pagination) {
            Object.assign(this.pagination, pagination);
            await this.getUsers();
        },
        async getUsers() {
            try {
                this.loading = true;
                const apiQuery = new ApiQuery('users');
                apiQuery
                    .setPaginationOptionsFromVuetifyDataTable(this.pagination)
                    .withRelationships('users.dealers', 'users.roles', 'users.agency')
                    .setSearchQuery(this.search);

                // Unless the user is an admin and has requsted all agencies always scope the query
                if (!this.allAgencies) {
                    apiQuery.withScope('users.agency_equals', {
                        id: this.currentAgency.id
                    });
                }

                const response = await apiQuery.get();
                this.users = response.data.data;
                this.raw = response.data;

                // adding all pagination meta after we have response
                const newpagination = { ...this.pagination };
                newpagination.meta.totalItems = this.raw.meta.total;
                newpagination.meta.current_page = this.raw.meta.current_page;
                newpagination.meta.last_page = this.raw.meta.last_page;
                newpagination.meta.to = this.raw.meta.to;
                newpagination.meta.from = this.raw.meta.from;

                this.pagination = newpagination; // setting new pagination and triggering 'watch' to re-render table-component
                this.loading = false;
                this.scrollToTop();
            } catch (error) {
                console.log('Error retrieving users', error);
                this.loading = false;
                this.notification = error + '!';
                this.notificationType = 'error';
            }
        },
        scrollToTop() {
            this.$scrollTo(
                this.$refs.usersTable,
                500, { offset: 100 }
            );
        },
    },
};
</script>

<style lang="scss">
.users-table{
    .heading-wrapper{
        display: flex;
        align-items: center;
    }
}
</style>
