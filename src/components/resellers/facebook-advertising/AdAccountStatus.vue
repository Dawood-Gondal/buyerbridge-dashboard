<template>
    <styled-tooltip
        position="top"
        :max-width="status.tooltipWidth">
        <status-field :color="status.color" />
        <template #content>
            <div v-html="status.tooltip" />
        </template>
    </styled-tooltip>
</template>

<script>
import StyledTooltip from '../../globals/StyledTooltip';
import StatusField from '../../globals/StatusField';

export default {
    components: {
        StyledTooltip,
        StatusField
    },
    props: {
        input: {
            type: Object,
            required: true
        }
    },
    computed: {
        status() {
            if (!this.budgetData.campaigns.length) {
                return {
                    color: 'red',
                    tooltipWidth: 300,
                    tooltip: 'There are currently no active campaigns matching the filters to budget'
                };
            }
            return {
                color: 'green',
                tooltipWidth: 400,
                tooltip: `
                    The following campaigns are active ${this.budgetData.campaigns.length} campaigns:
                    <ul>
                        ${this.budgetData.campaigns.map(campaign => `<li>${campaign.name}</li>`).join('')}
                    </ul>`
            };

        }
    }
};
</script>
