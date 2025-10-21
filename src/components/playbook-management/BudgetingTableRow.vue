<template>
    <tbody>
        <tr>
            <td class="w5" />
            <td class="w25">
                <div
                    class="switcher-wrapper">
                    <v-switch
                        v-if="!loading"
                        :input-value="itemActiveStatus"
                        class="switcher"
                        color="primary"
                        :disabled="disabled"
                        @change="switchItem()" />
                    <template v-if="loading">
                        <action-button
                            class="loading"
                            icon="download"
                            :loading="loading" />
                    </template>
                    <span class="budgeting-name">{{ truncateString(item.name, 18) }}</span>
                </div>
            </td>
            <td
                class="centered w25">
                <div
                    class="budget-input flexed"
                    :class="{disabled: !itemActiveStatus}">
                    <span>$</span>
                    <v-text-field
                        v-model="item.budget.daily_spend"
                        class="styled-field budget-field"
                        label="BUDGET"
                        :disabled="!itemActiveStatus"
                        type="number" />
                    <span>/day</span>
                </div>
            </td>
            <td class="centered w15">
                {{ formatCurrency(item.budget.daily_spend, -3) }}
            </td>
            <td class="centered w15">
&nbsp;
            </td>
            <td class="centered w15">
                {{ formatCurrency(item.budget.daily_spend, -3) }}
            </td>
        </tr>
    </tbody>
</template>

<script>
import ActionButton from '@/components/globals/ActionButton';

export default {
    components: {
        ActionButton
    },
    props: {
        platformObject: {
            type: Object,
            required: true
        },
        rowFor: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            disabled: false,
            loading: false,
            item: {},
        };
    },
    computed: {
        itemActiveStatus() {
            return this.item.status === 'ACTIVE' ? true : false;
        },
    },
    watch: {
        platformObject: {
            immediate: true,
            deep: true,
            handler(newVal) {
                this.item = { ...newVal };
            },
        }
    },
    methods: {
        async switchItem() {
            this.disabled = true;
            this.loading = true;

            const params = {
                status: this.item.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE'
            };

            await this.update(params);

            this.disabled = false;
            this.loading = false;
        },
        async update(params, objectType = false) {
            let tab = this.rowFor;

            const payload = {
                currentDealer: this.currentDealer.id,
                platform: this.channelName,
                id: this.item.external_id,
                params
            };

            if(objectType === 'adSet') {
                tab = 'adSet';
                payload.id = this.item.ad_set_id;
            }

            if(tab === 'campaign') {
                await this.updateDealerCampaign(payload);
            }
            if(tab === 'adSet') {
                await this.updateDealerAdSet(payload);
            }
            if(tab === 'ad') {
                await this.updateDealerAd(payload);
            }
        },
        formatCurrency(currency, cut = -1) {
            return this.$root.$options.filters.formatCurrency(+currency).slice(0, cut);
        },
        truncateString(str, num) {
            if (str.length > num) {
                return str.slice(0, num) + '...';
            } else {
                return str;
            }
        }
    }
};
</script>

