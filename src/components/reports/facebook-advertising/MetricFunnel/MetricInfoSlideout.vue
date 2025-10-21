<template>
    <styled-slideout
        class=" mb-4 metric-info-slideout"
        :value="value"
        @input="$emit('input', $event)">
        <div class="pa-5">
            <h2>Facebook Funnel Types</h2>
            <p class="mb-3">
                In order to evaluate different types of campaigns &amp; ads we've created specific funnels catered
                to common needs. Read more about them below!
            </p>
            <p class="mb-1 grey--text">
                Global metrics:
            </p>
            <ul class="mb-4">
                <li class="caption mb-2">
                    <strong>Prospects (Reach)</strong>: The number of people who saw your ads at least
                    once. Reach is different from impressions, which may include multiple views of your ads by the same people.
                </li>
                <li class="caption mb-2">
                    <strong>On-Facebook Leads</strong>: Also known as "Web Leads" these are the total
                    number of combined phone clicks, email clicks, form submissions with contact information and widget
                    conversions on your website that were referred by Facebook ads. Note that widget conversions represent
                    people who used a chat/trade/finance widget for more than our defined conversion threshold for that widget.
                </li>
                <li class="caption mb-2">
                    <strong>Off-Facebook Leads (Website Leads)</strong>: Also known as "Web Leads" these
                    are the total number of combined phone clicks, email clicks, form submissions with contact information and
                    widget conversions on your website that were referred by Facebook ads. Note that widget conversions
                    represent people who used a chat/trade/finance widget for more than our defined conversion threshold for
                    that widget.
                </li>
                <li class="caption mb-2">
                    <strong>Total Leads</strong>: The sum of all Facebook form leads and website leads.
                </li>
            </ul>
            <div>
                <h3>Default Funnel</h3>
                <p class="mb-3">
                    A traditional attribution overview focused on website traffic mid-funnel. This funnel is
                    suggested for ad campaigns that dominantly link out to a website as their primary call-to-action.
                </p>
                <p class="mb-1 grey--text">
                    Funnel-specific metrics:
                </p>
                <ul class="mb-4">
                    <li class="caption mb-2">
                        <strong>Unique Landing Page Views</strong>: The number of unique people who clicked
                        on an ad link and then successfully loaded the destination webpage or Instant Experience. This metric is
                        in development as stated by Facebook.
                    </li>
                </ul>
            </div>
            <div>
                <h3>All Traffic Funnel</h3>
                <p class="mb-3">
                    A more modern attribution overview focused on unique-clicks to ensure all ad types are included
                    in the evaluation. Use this funnel if you are evaluating a wide array of campaigns and want to ensure all ad
                    types are being considered.
                </p>
                <p class="mb-1 grey--text">
                    Funnel-specific metrics:
                </p>
                <ul class="mb-4">
                    <li class="caption mb-2">
                        <strong>Unique Clicks</strong>: The number of unique people who clicked on an ad.
                        The metric counts multiple types of clicks on your ad, including certain types of interactions with the
                        ad container, links to other destinations, and links to expanded ad experiences.
                    </li>
                </ul>
            </div>
            <div>
                <h3>On-Facebook Listings Funnel</h3>
                <p class="mb-3">
                    A custom attribution overview design specifically for On-Facebook AIA playbooks. This funnel is
                    highly recommended when evaluation On-Facebook AIA specific campaigns.
                </p>
                <p class="mb-1 grey--text">
                    Funnel-specific metrics:
                </p>
                <ul class="mb-4">
                    <li class="caption mb-2">
                        <strong>Unique On-Facebook Content Views</strong>: The number of unique people who
                        clicked on an ad directed to an on-Facebook product display page and successfully loaded it.
                    </li>
                    <li class="caption mb-2">
                        <strong>On-Facebook Phone Clicks</strong>: The total number of times users clicked
                        a phone number on a Facebook product page. This does not include clicks on "Click-to-Call" ads.
                    </li>
                    <li class="caption mb-2">
                        <strong>On-Facebook Get Directions</strong>: The total number of times users
                        clicked the get directions button on a Facebook product page.
                    </li>
                </ul>
            </div>
        </div>
    </styled-slideout>
</template>

<script>
import StyledSlideout from '@/components/globals/StyledSlideout';

export default {
    name: 'AlertSlideOut',
    components: {
        StyledSlideout
    },
    props: {
        value: {
            type: Boolean,
            required: true
        }
    },
    data() {
        return {
            activeTab: 'opportunities',
            opportunityCount: 6,
            alertCount: 6,
            overallMetricDescriptions: [{
                metric: 'Prospects (Reach)',
                description: this.$t('metrics.reach')
            },{
                metric: 'On-Facebook Leads',
                description: this.$t('metrics.off_facebook_leads')
            },{
                metric: 'Off-Facebook Leads (Website Leads)',
                description: this.$t('metrics.off_facebook_leads')
            },{
                metric: 'Total Leads',
                description: this.$t('metrics.total_leads')
            }],
        };
    }
};
</script>