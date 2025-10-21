<template>
    <div class="all-campaign-metrics">
        <p class="title">
            All campaign metrics({{ data.byCampaign.length }} campaigns)
        </p>
        <div class="metrics-container">
            <div class="metric">
                <p class="label">
                    Reach
                </p>
                <p class="value">
                    {{ data.byAccount.reach.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    Impressions
                </p>
                <p class="value">
                    {{ data.byAccount.impressions.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    Clicks
                </p>
                <p class="value">
                    {{ data.byAccount.clicks.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    Outbound Clicks
                </p>
                <p class="value">
                    {{ data.byAccount.outbound_clicks.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    Landing Page Views
                </p>
                <p class="value">
                    {{ data.byAccount.landing_page_views.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    Total Leads
                </p>
                <p class="value">
                    {{ data.byAccount.leads.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    Spend
                </p>
                <p class="value">
                    {{ data.byAccount.spend.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    CPM
                </p>
                <p class="value">
                    {{ data.byAccount.cpm.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    CPC
                </p>
                <p class="value">
                    {{ data.byAccount.cost_per_click.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    CPOC
                </p>
                <p class="value">
                    {{ data.byAccount.cost_per_outbound_click.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    CPLPV
                </p>
                <p class="value">
                    {{ data.byAccount.cost_per_landing_page_view.formatted }}
                </p>
            </div>
            <div class="metric">
                <p class="label">
                    CPL
                </p>
                <p class="value">
                    {{ data.byAccount.cost_per_lead.formatted }}
                </p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'AccountMetrics',
    props: {
        data: {
            type: Object,
            default: () => {}
        }
    }
};
</script>

<style lang="scss" scoped>
.title {
    margin-left: 15px;
    font-size: 18px !important;
    text-transform: uppercase;
}
.metrics-container {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    .metric {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 80px;
        width: calc(100%/6);
        border-right: 1px solid $gray-light;
        &:nth-of-type(6n) {
            border-right: none;
        }

        .label {
            font-size: 12px;
            text-transform: uppercase;
            line-height: 1;
        }
        .value {
            margin-top: -15px;
            font-size: 28px;
            font-weight: 600;
            color: #00A2EA;
        }
    }
}
</style>