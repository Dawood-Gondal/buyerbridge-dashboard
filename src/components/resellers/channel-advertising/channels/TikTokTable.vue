<template>
    <styled-table
        :headers="headers"
        :items="items"
        :rows-per-page="50"
        :footer-titles-colspan="3"
        min-width="1000px"
        fixed-totals
        has-search>
        <template #items="{ item, index }">
            <tr
                :class="[
                    (index % 2) ? 'row-even' : 'row-odd'
                ]">
                <td>
                    {{ item.dealer_id }}
                </td>
                <td>
                    {{ item.dealer_name }}
                </td>
                <td>
                    {{ item.ad_account_id }}
                </td>
                <table-cell
                    :is-null="!item.metrics.spend.value"
                    class="text-xs-center">
                    {{ item.metrics.spend.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.impressions.value"
                    class="text-xs-center">
                    {{ item.metrics.impressions.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.cpm.value"
                    class="text-xs-center">
                    {{ item.metrics.cpm.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.clicks.value"
                    class="text-xs-center">
                    {{ item.metrics.clicks.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.clicks_rate.value"
                    class="text-xs-center">
                    {{ item.metrics.clicks_rate.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.clicks_cost_per.value"
                    class="text-xs-center">
                    {{ item.metrics.clicks_cost_per.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.online_consult.value"
                    class="text-xs-center">
                    {{ item.metrics.online_consult.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.online_consult_rate.value"
                    class="text-xs-center">
                    {{ item.metrics.online_consult_rate.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.online_consult_cost_per.value"
                    class="text-xs-center">
                    {{ item.metrics.online_consult_cost_per.formatted }}
                </table-cell>
                <table-cell
                    :is-null="!item.metrics.offline_shopping_events.value"
                    class="text-xs-center">
                    {{ item.metrics.offline_shopping_events.formatted }}
                </table-cell>
            </tr>
        </template>
    </styled-table>
</template>

<script>
import StyledTable from '@/components/globals/StyledTable';
import TableCell from '@/components/globals/TableCell';

export default {
    components: {
        StyledTable,
        TableCell
    },
    props: {
        items: {
            type: Array,
            required: true
        }
    },
    data() {
        return {
            headers: [
                {
                  text: 'Dealer ID',
                  id: 'id',
                  value: 'dealer_id',
                  align: 'left',
                  width: '8%',
                  sortable: true,
                  cellAlign: 'left',
                },
                {
                    text: 'Dealer Name',
                    id: 'name',
                    value: 'dealer_name',
                    align: 'left',
                    width: '15%',
                    sortable: true,
                    cellAlign: 'left',
                },
                {
                    text: 'Ad Account Id',
                    id: 'ad_account_id',
                    value: 'ad_account_id',
                    align: 'left',
                    width: '10%',
                    sortable: true,
                    cellAlign: 'left',
                },
                {
                    text: 'Spend',
                    id: 'spend',
                    value: 'metrics.spend.value',
                    align: 'left',
                    width: '6%',
                    sortable: true,
                    tooltip: this.$t('metrics.spend'),
                    total: 'sum',
                    average: true,
                    format: 'currency',
                    cellAlign: 'center'
                },
                {
                    text: 'Impr.',
                    id: 'impressions',
                    value: 'metrics.impressions.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.impressions'),
                    total: 'sum',
                    average: true,
                    format: 'number',
                    cellAlign: 'center'
                },
                {
                    text: 'CPM',
                    id: 'cpm',
                    value: 'metrics.cpm.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.cpm'),
                    total: 'sum',
                    average: true,
                    calculated: (totals) => {
                        return totals.spend / ( totals.impressions / 1000 );
                    },
                    calculatedToolTip: {
                        title: 'CPM (Cost per 1,000 Impressions)',
                        details: [
                            {
                                item: 'spend',
                                value: null,
                            },
                            {
                                item: 'impressions',
                                value: null,
                            },
                            {
                                item: '1000',
                                value: 1000,
                            },
                        ]
                    },
                    format: 'currency',
                    cellAlign: 'center'
                },
                {
                    text: 'Clicks',
                    id: 'clicks',
                    value: 'metrics.clicks.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.clicks'),
                    total: 'sum',
                    average: true,
                    format: 'number',
                    cellAlign: 'center'
                },
                {
                    text: 'CTR',
                    id: 'clicks_rate',
                    value: 'metrics.clicks_rate.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.ctr'),
                    total: 'sum',
                    average: true,
                    calculated: (totals) => {
                        return totals.clicks / totals.impressions;
                    },
                    calculatedToolTip: {
                        title: 'CTR (Click Through Rate)',
                        details: [
                            {
                                item: null,
                                value: null,
                            },
                            {
                                item: 'clicks',
                                value: null,
                            },
                            {
                                item: 'impressions',
                                value: null,
                            },
                        ]
                    },
                    format: 'percent',
                    cellAlign: 'center'
                },
                {
                    text: 'CPC',
                    id: 'clicks_cost_per',
                    value: 'metrics.clicks_cost_per.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.cpc'),
                    total: 'sum',
                    average: true,
                    calculated: (totals) => {
                        return totals.spend / totals.clicks;
                    },
                    calculatedToolTip: {
                        title: 'CPC (Cost Per Click)',
                        details: [
                            {
                                item: null,
                                value: null,
                            },
                            {
                                item: 'spend',
                                value: null,
                            },
                            {
                                item: 'clicks',
                                value: null,
                            },
                        ]
                    },
                    format: 'currency',
                    cellAlign: 'center'
                },
                {
                    text: 'Leads',
                    id: 'online_consult',
                    value: 'metrics.online_consult.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.web_leads'),
                    total: 'sum',
                    average: true,
                    format: 'number',
                    cellAlign: 'center'
                },
                {
                    text: 'CR',
                    id: 'online_consult_rate',
                    value: 'metrics.online_consult_rate.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.lead_rate'),
                    total: 'sum',
                    average: true,
                    calculated: (totals) => {
                        return totals.online_consult / totals.clicks;
                    },
                    calculatedToolTip: {
                        title: 'CR (Lead Conversion Rate)',
                        details: [
                            {
                                item: null,
                                value: null,
                            },
                            {
                                item: 'online_consult',
                                value: null,
                            },
                            {
                                item: 'clicks',
                                value: null,
                            },
                        ]
                    },
                    format: 'percent',
                    cellAlign: 'center'
                },
                {
                    text: 'CPL',
                    id: 'online_consult_cost_per',
                    value: 'metrics.online_consult_cost_per.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.cpl'),
                    total: 'sum',
                    average: true,
                    calculated: (totals) => {
                        return totals.spend / totals.online_consult;
                    },
                    calculatedToolTip: {
                        title: 'CPL (Cost Per Lead)',
                        details: [
                            {
                                item: null,
                                value: null,
                            },
                            {
                                item: 'spend',
                                value: null,
                            },
                            {
                                item: 'online_consult',
                                value: null,
                            },
                        ]
                    },
                    format: 'currency',
                    cellAlign: 'center'
                },
                {
                    text: 'Sales',
                    id: 'sales',
                    value: 'metrics.offline_shopping_events.value',
                    align: 'left',
                    width: '4%',
                    sortable: true,
                    tooltip: this.$t('metrics.sales'),
                    total: 'sum',
                    average: true,
                    format: 'number',
                    cellAlign: 'center'
                },
            ]
        };
    }
};
</script>
