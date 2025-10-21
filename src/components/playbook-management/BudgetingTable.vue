<template>
    <div>
        <v-data-table
            id="budgeting-table"
            ref="datatable"
            :items="consolidatedPlatformObject"
            :headers="campaignsHeaders"
            item-key="channel"
            :expand="true"
            hide-actions>
            <template #items="props">
                <tr class="blue-bg progress-tr">
                    <td class="w5" />
                    <td class="w25">
                        <icon
                            size="20"
                            :name="props.item.channel" />
                        <span class="channel-name">{{ capitalizeFirstLetter(props.item.channel) }}</span>
                        <span class="campaign-number">({{ noOfPlatformObjects(props.item.channel) }} {{ typeOfPlatformObject(props.item.channel) }})</span>
                    </td>
                    <td class="w25">
                        &nbsp;
                    </td>
                    <td class="centered w15">
                        <span class="bold">{{ formatCurrency(props.item.spend, -3) }}</span>
                    </td>
                    <td class="centered progress-holder w15">
                        <v-edit-dialog
                            :return-value.sync="props.item.target"
                            large>
                            <div class="flexed columned progress-wrapper">
                                <span class="bold">{{ formatCurrency(props.item.target, -3) }}</span>
                                <div class="progress">
                                    <v-progress-linear
                                        color="#42a5f5"
                                        height="8"
                                        :value="50"
                                        class="mt-1 mb-0" />
                                </div>
                            </div>
                            <icon
                                name="edit"
                                size="20px" />
                            <template #input>
                                <v-text-field
                                    v-model="props.item.target"
                                    label="Edit"
                                    type="number"
                                    single-line />
                            </template>
                        </v-edit-dialog>
                    </td>
                    <td class="centered w15">
                        <div class="budgeting-projection">
                            <span class="green-word bold">{{ formatCurrency(props.item.projection, -3) }}</span>
                            <span class="subover">
                                <span>OVER</span>
                                <span class="green-word bold">+.5%</span>
                            </span>
                        </div>
                    </td>
                </tr>
            </template>
            <template #expand="{ item }">
                <table class="expand-table budgeting-expand">
                    <!-- active campaigns -->
                    <budgeting-table-row
                        v-for="platformObject in getRows(item.channel, 'ACTIVE')"
                        :key="platformObject.external_id"
                        :platform-object="platformObject"
                        row-for="campaign"
                        @clear-filter="clearFilter()" />
                    <!-- inactive campaigns -->
                    <budgeting-table-row
                        v-for="platformObject in getRows(item.channel, 'PAUSED')"
                        :key="platformObject.external_id"
                        :platform-object="platformObject"
                        row-for="campaign"
                        @clear-filter="clearFilter()" />
                </table>
            </template>
            <template #no-data>
                <div class="py-5 text-xs-center">
                    No Available Data...
                </div>
            </template>
        </v-data-table>
    </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import Icon from '@/components/globals/Icon';
import BudgetingTableRow from '@/components/playbook-management/BudgetingTableRow';
import getPlatformBudgeting from '@/apis/global/budgeting/getPlatformBudgeting';
import { isEmpty } from 'lodash';

export default {
    components: {
        Icon,
        BudgetingTableRow
    },
    data() {
        return {
            campaignsHeaders: [
                {
                    text: '',
                    align: '',
                    sortable: false,
                    width: '5%',
                },
                {
                    text: 'CHANNEL/CAMPAIGN',
                    align: 'left',
                    sortable: false,
                    value: 'channel',
                    width: '25%',
                },
                {
                    text: 'BUDGET',
                    align: 'center',
                    sortable: false,
                    width: '25%',
                },
                {
                    text: 'SPEND',
                    align: 'center',
                    sortable: false,
                    width: '15%',
                },
                {
                    text: 'TARGET',
                    align: 'center',
                    sortable: false,
                    width: '15%',
                },
                {
                    text: 'PROJECTION',
                    align: 'center',
                    sortable: false,
                    width: '15%',
                },
            ]
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer,
            campaigns: (state) => state.playbookManagement.campaigns,
        }),
        ...mapGetters([
            'allCampaigns',
            'allAdSets',
            'allAdSetsFetched',
            'getAvailableChannels',
        ]),
        tabContent() {
            return this.$store.state.playbookManagement.allCampaigns;
        },
        consolidatedPlatformObject() {
            if(!isEmpty(this.getAvailableChannels) && !isEmpty(this.allCampaigns)) {
                var consolidatedObject = [];

                Object.keys(this.allCampaigns).forEach(channel => {
                    const data = {
                        projection: '3%',
                        target: 25000,
                        spend: this.allCampaigns[channel].reduce((sum, item) => {
                            return sum + (item.budget ? item.budget.daily_spend : 0);
                        }, 0),
                        channel
                    };

                    consolidatedObject.push(data);
                });

                return consolidatedObject;
            }

            return [];
        },
    },
    watch: {
        currentDealer() {
            this.init();
        }
    },
    mounted() {

        this.$refs.datatable.expanded = {
            'facebook': true,
            'pinterest': true,
            'snapchat': true,
            'tiktok': true
        };
    },
    methods: {
        formatCurrency(currency, num = -1) {
            return this.$root.$options.filters.formatCurrency(+currency).slice(0, num);
        },
        capitalizeFirstLetter(string) {
            return string.charAt(0).toUpperCase() + string.slice(1);
        },
        getRows(channel, isActive) {
            let platformObject = [];

            // if(this.tabContent[channel].budget.level === "CAMPAIGN") {
            //     platformObject = this.tabContent[channel]
            // } else {

            // }

            platformObject = this.tabContent[channel];

            if(!isActive) {
                return platformObject;
            }

            return platformObject.filter(item => item.status === isActive);
        },
        noOfPlatformObjects(channel) {
            return this.getRows(channel).length;
        },
        typeOfPlatformObject(channel) {
            let type = '';
            const items = this.getRows(channel);

            if(items[0].budget.level === 'CAMPAIGN') {
                type = 'Campaign';
            } else {
                type = 'Ad Set';
            }

            if(items.length > 1) {
                type = type + 's';
            }

            return type;
        },
        init() {

        },
        async getBudgetingData(platform) {
            const budgetingData = await getPlatformBudgeting({
                dealerId: this.currentDealer.id,
                platform,
                // adAccountId: adAccount.external_ad_account_id,
                // monthlyBudget: adAccount.monthly_budget
            });

            return budgetingData;
        }
    }
};
</script>

