<template>
    <div>
        <div ref="scrollTarget" />
        <v-data-table
            :headers="headers"
            :items="tasks"
            :loading="loading"
            :pagination.sync="pagination"
            :total-items="totalItems"
            :rows-per-page-items="[5,10,25,50]"
            :style="{
                minWidth: '1000px'
            }"
            class="styled-table marketplace-tasks-table"
            must-sort
            @update:pagination="$emit('update:pagination', $event)">
            <template #items="{ item, index }">
                <tr
                    :class="[
                        index % 2 ? 'row-even' : 'row-odd'
                    ]">
                    <td class="py-2 px-4">
                        {{ item.operation | capitalize }}
                    </td>
                    <td class="py-2">
                        {{ $moment.utc(item.created_at.date).local().fromNow() }}
                    </td>
                    <td class="py-2">
                        {{ $moment.utc(item.updated_at.date).local().fromNow() }}
                    </td>
                    <td class="py-2">
                        {{ getVehicleValue(item, 'vin') }}
                    </td>
                    <td class="py-2">
                        {{ getVehicleValue(item, 'year') }}
                    </td>
                    <td class="py-2">
                        {{ getVehicleValue(item, 'make_name') }}
                    </td>
                    <td class="py-2">
                        {{ getVehicleValue(item, 'model_name') }}
                    </td>
                    <td class="py-2">
                        {{ getVehicleValue(item, 'trim_name') }}
                    </td>
                    <td class="py-2">
                        {{ getVehicleValue(item, 'price') | formatCurrency }}
                    </td>
                    <td class="py-2">
                        <action-button
                            icon="tool"
                            @click="$emit('add-task', ((pagination.page -1 )*pagination.rowsPerPage + index) +1 )">
                            POST
                        </action-button>
                    </td>
                    <!-- <td class="py-2 text-xs-right">
                        <div class="layout">
                            <action-button
                                icon="car"
                                class="mr-4"
                                @click="onPostingHelper(item)">
                                View Vehicle
                            </action-button>
                        </div>
                    </td> -->
                </tr>
            </template>
            <template slot="progress">
                <loader />
            </template>
        </v-data-table>
    </div>
</template>

<script>
import ActionButton from '@/components/globals/ActionButton';
import Loader from '@/components/globals/Loader';
import { mapState } from 'vuex';
import ApiQuery from '@/api-query';
import { isEqual } from 'lodash';

export default {
    name: 'PendingTasksTable',
    components: {
        Loader,
        ActionButton
    },
    data() {
        return {
            loading: true,
            error: null,
            pagination: {
                sortBy: 'created_at',
                descending: false,
                rowsPerPage: 10,
                page: 1,
                totalItems: 0
            },
            totalItems: 0,
            tasks: [],
            headers: [
                {
                    text: 'Action',
                    align: 'left',
                    width: '90px',
                    sortable: true,
                    value: 'operation',
                },
                {
                    text: 'Received',
                    align: 'left',
                    width: '140px',
                    sortable: true,
                    value: 'created_at',
                },
                {
                    text: 'Last Updated',
                    align: 'left',
                    width: '140px',
                    sortable: true,
                    value: 'updated_at',
                },
                {
                    text: 'VIN',
                    value: 'vin',
                    width: '165px',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Year',
                    width: '55px',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Make',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Model',
                    value: 'model_name',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Trim',
                    value: 'trim_name',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: 'Price',
                    value: 'price',
                    align: 'left',
                    sortable: false,
                },
                {
                    text: ' ',
                    align: 'left',
                    sortable: false,
                },
            ],
        };
    },
    computed: {
        ...mapState({
            currentDealerId: (state) => state.dealer.currentDealerId,
            currentDealer: (state) => state.dealer.currentDealer,
        }),
        displayedTasks() {
            return this.tasks.map(task => {

                const currentVehicle = {};

                return {
                    ...task,
                    currentVehicle
                };
            });
        }
    },
    watch: {
        pagination(newValue, oldValue) {
            if (!isEqual(newValue, oldValue)) {
                this.loadTasks();
                this.scrollToTop();
            }
        },
        currentDealerId() {
            this.loadTasks();
        }
    },
    created() {
        this.loadTasks();
    },
    methods: {
        scrollToTop() {
            this.$scrollTo(
                this.$refs.scrollTarget,
                500,
                {
                    offset: -150
                }
            );
        },
        async loadTasks() {
            try {
                this.loading = true;
                this.error = null;

                const apiQuery = new ApiQuery(`dealers/${this.currentDealerId}/facebook-marketplace-tasks`);

                apiQuery
                    .setPaginationOptionsFromVuetifyDataTable(this.pagination)
                    .withRelationships(
                        'marketplace_tasks.vehicle',
                    );

                const response = await apiQuery.get();
                this.tasks = response.data.data;
                this.totalItems = response.data.meta.total;


            } catch (error) {
                this.error = error;
            } finally {
                this.loading = false;
            }
        },
        // @todo drop this once the API works
        getVehicleValue(item, value) {
            return item.vehicle?.[value] || '';
        },
    },
};
</script>


<style lang="scss">
.marketplace-tasks-table {
    .v-table__overflow {
        margin: 0 auto 30px;
        padding: 0 5px;
        width: calc(100% - 70px);
    }
}
</style>
