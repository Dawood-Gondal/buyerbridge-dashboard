<template>
    <div>
        <div ref="scrollTarget" />
        <styled-table
            :headers="headers"
            :items="dealerTasks"
            :rows-per-page="10"
            hide-header
            min-width="1100px">
            <template #items="{ item, index }">
                <tr
                    :class="[
                        index % 2 ? 'row-even' : 'row-odd'
                    ]">
                    <td class="py-2 px-4">
                        {{ item.dealer_name }}
                    </td>
                    <td class="py-2 text-xs-center">
                        <a
                            @click.prevent="$emit('start-posting', {
                                dealerId: item.dealer_id
                            })">
                            {{ item.operations.total }}
                        </a>
                    </td>
                    <td class="py-2 text-xs-center">
                        <a
                            @click.prevent="$emit('start-posting', {
                                dealerId: item.dealer_id,
                                operation: 'add'
                            })">
                            {{ item.operations.add }}
                        </a>
                    </td>
                    <td class="py-2 text-xs-center">
                        <a
                            @click.prevent="$emit('start-posting', {
                                dealerId: item.dealer_id,
                                operation: 'update'
                            })">
                            {{ item.operations.update }}
                        </a>
                    </td>
                    <td class="py-2 text-xs-center">
                        <a
                            @click.prevent="$emit('start-posting', {
                                dealerId: item.dealer_id,
                                operation: 'delete'
                            })">
                            {{ item.operations.delete }}
                        </a>
                    </td>
                    <td class="py-2 text-xs-right">
                        <div class="layout">
                            <action-button
                                icon="tool"
                                @click="$emit('start-posting', { dealerId: item.dealer_id })">
                                Posting Helper
                            </action-button>
                            <action-button
                                icon="marketplace"
                                class="ml-4"
                                :to="{
                                    name: 'facebook-marketplace',
                                    params: {
                                        dealer_id: item.dealer_id
                                    }
                                }">
                                Posting Details
                            </action-button>
                            <action-button
                                icon="dashboard"
                                class="ml-4"
                                :to="{
                                    name: 'dealer',
                                    params: {
                                        dealer_id: item.dealer_id
                                    }
                                }">
                                Dashboard
                            </action-button>
                        </div>
                    </td>
                </tr>
            </template>
        </styled-table>
    </div>
</template>

<script>

import ActionButton from '@/components/globals/ActionButton';
import StyledTable from '@/components/globals/StyledTable';


export default {
    components: {
        StyledTable,
        ActionButton,
    },
    props: {
        value: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            loading: true,
            error: null,
            updatedAt: new Date(),
            headers: [
                {
                    text: 'Dealer',
                    align: 'left',
                    sortable: true,
                    width: '20%',
                    value: 'dealer_name',
                },
                {
                    text: 'Total Tasks',
                    align: 'center',
                    sortable: true,
                    value:'operations.total'
                },
                {
                    text: 'Adds',
                    align: 'center',
                    sortable: true,
                    value:'operations.add'
                },
                {
                    text: 'Updates',
                    align: 'center',
                    sortable: true,
                    value:'operations.update'
                },
                {
                    text: 'Deletes',
                    align: 'center',
                    sortable: true,
                    value:'operations.delete'
                },
                {
                    text: '',
                    width: '300px',
                    align: 'right',
                    sortable: false
                },
            ],
        };
    },
    computed: {
        dealerTasks() {
            const dealers = this.value?.dealers || [];

            return dealers.map(dealer => {

                const { operations: ops } = dealer;

                dealer.operations.total = ops.add + ops.update + ops.delete;

                return dealer;
            });
        }
    }
};
</script>


