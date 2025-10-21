<template>
    <div>
        <div
            v-if="feedProvider.support_phone || feedProvider.support_email"
            class="contact-panel">
            <p>
                {{ feedProvider.name }} Contact Information
            </p>
            <div class="layout wrap">
                <data-field
                    v-if="feedProvider.support_phone"
                    class="mr-3"
                    no-indent>
                    <template #label>
                        Phone
                    </template>
                    <a
                        :href="`tel:${feedProvider.support_phone}`"
                        target="_blank">
                        {{ feedProvider.support_phone }}
                    </a>
                </data-field>
                <data-field
                    v-if="feedProvider.support_email"
                    no-indent>
                    <template #label>
                        Email
                    </template>
                    <a
                        :href="`mailto:${feedProvider.support_email}`"
                        target="_blank">
                        {{ feedProvider.support_email }}
                    </a>
                </data-field>
            </div>
        </div>

        <styled-list class="my-4">
            <div>
                <h3>
                    Request for Approval
                </h3>
                <p>
                    Send this message to an authorized contact at {{ dealer.name }} that
                    authorizes {{ feedProvider.name }} to export their vehicle inventory to BuyerBridge.
                </p>
                <p>
                    <em>
                        Note: if you are already an authorized contact at {{ feedProvider.name }}
                        for {{ dealer.name }} you can skip this step
                    </em>
                </p>
                <copy-text-area
                    hide-download
                    :email-subject="`[APPROVAL REQ'D] ${feedProvider.name} <> ${dealer.name} request RE: ${dealer.agency.name} GTM`"
                    class="mb-4">
                    <p>
                        Greetings!
                    </p>
                    <p>
                        In order to activate inventory advertising solutions with us we need
                        access to your vehicle inventory through {{ feedProvider.name }}
                    </p>
                    <p>
                        To proceed with this process {{ feedProvider.name }} will need your
                        approval.
                    </p>
                    <p>
                        Please REPLY ALL with "Approved" so we can work with {{ feedProvider.name }}
                        to finalize the export of your inventory.
                    </p>
                    <p>
                        Thanks!<br>
                        The {{ dealer.agency.name }} Team
                    </p>
                </copy-text-area>
            </div>
            <div>
                <h3>Request for Inventory Export</h3>
                <p>
                    Forward the approval received from the previous message
                    to {{ feedProvider.name }} with the message below.
                </p>

                <copy-text-area
                    hide-download
                    :email-to="!!feedProvider.support_email ? feedProvider.support_email : ''"
                    :email-subject="`Tag Manager Install Request: ${dealer.name} (${dealerHostname})`"
                    class="mb-4">
                    <p>
                        Hello {{ feedProvider.name }}!
                    </p>
                    <p>
                        We're in the process of setting up our advertising system with {{ dealer.name }}.
                        To finalize the process we'd like to export their inventory to our technology partner BuyerBridge.
                    </p>
                    <p>
                        Please add the inventory for the dealership listed below to the existing feed for BuyerBridge and
                        let us know what the dealer ID will be.
                    </p>
                    <p>
                        <em>
                            if possible, please manually push an updated file with this dealer's inventory added**
                        </em>
                    </p>
                    <p>
                        <strong>Dealer:</strong> {{ dealer.name }}<br>
                        <strong>Website:</strong> {{ dealerHostname }}<br>
                        <strong>Phone:</strong> {{ dealer.phone }}<br>
                        <strong>Address:</strong> {{ dealer.address }}, {{ dealer.city }}, {{ dealer.state }} {{ dealer.zip }}<br>
                    </p>
                    <p>
                        Our contact at {{ dealer.name }} has approved this change in the thread below.
                    </p>
                    <p>
                        Thanks!<br>
                        The {{ dealer.agency.name }} Team
                    </p>
                </copy-text-area>
            </div>
            <div>
                <p>
                    Once the provider has confirmed that they’ve exported inventory to BuyerBridge
                    select “Enter Remote ID” below.  Please note that it may take up to 24 hours
                    for BuyerBridge to receive inventory from the provider.
                </p>
            </div>
        </styled-list>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import CopyTextArea from './CopyTextArea';
import StyledList from './StyledList';
import DataField from './DataField';

export default {
    components: {
        CopyTextArea,
        StyledList,
        DataField
    },
    props: {
        feedProvider: {
            type: Object,
            required: true
        },
        dealer: {
            type: Object,
            required: true
        },
    },
    computed: {
        ...mapGetters(['dealerHostname'])
    }
};
</script>

<style lang="scss" scoped>
.contact-panel {
    padding: 30px;
    background-color: rgba($gray, 0.05);
}
</style>