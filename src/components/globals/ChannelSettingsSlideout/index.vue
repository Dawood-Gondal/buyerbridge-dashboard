<template>
    <styled-slideout
        class="alert-slideout"
        :value="value"
        :tabs="tabs"
        :width="875"
        label="Channel Settings"
        :active-tab="activeTab"
        @setActiveTab="activeTab = $event"
        @input="$emit('input', $event)">
        <template #facebook>
            <div class="facebook">
                <h2>
                    <icon
                        class="channel-icon"
                        color="blue"
                        name="facebook" />
                    Facebook Quicklinks and Settings
                </h2>
                <p class="channel-description">
                    Maecenas sed diam eget risus varius blandit sit amet non magna. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Etiam porta sem malesuada magna
                </p>
                <div class="fb-status-buttons button-group">
                    <b-m-access-status />
                    <assign-permissions-button />
                    <action-button
                        icon="indicator-warning"
                        @click="showAlerts">
                        Alerts
                    </action-button>
                    <action-button
                        icon="cog"
                        @click="gotoDealerSettings">
                        Account Settings
                    </action-button>
                    <action-button
                        icon="book"
                        @click="showSetup = true">
                        Setup Instructions
                    </action-button>
                </div>
                <div class="assets">
                    <ad-account-link-group />
                    <pixel-link-group />
                    <catalog-link-group />
                    <page-link-group />
                    <google-links />
                </div>
            </div>
        </template>
        <template #microsoft>
            <div class="microsoft">
                <h2>
                    <icon
                        class="channel-icon"
                        color="blue"
                        name="microsoft" />
                    Microsoft Settings
                </h2>
                <template v-if="dealerHasChannel('microsoft')">
                    <p class="channel-description">
                        Included in this panel you will find all your Dealers information related to your Microsoft Channel Settings. For Dealers enrolled in Microsoft Marketplace, you will find instructions on how to access your vehicles on MSN Autos Marketplace.
                    </p>
                    <div class="ms-status-buttons button-group">
                        <action-button
                            icon="cog"
                            @click="gotoDealerSettings">
                            Account Settings
                        </action-button>
                    </div>
                    <div class="assets">
                        <div class="marketplace-catalog-links">
                            <p class="section-title">
                                Marketplace Catalogs
                            </p>
                            <div class="catalog">
                                You are all set up on Microsoft Marketplace!
                                <ul>
                                    <li>To access your vehicles on MSN Autos Marketplace please visit the following <a href="https://www.msn.com/en-us/autos/marketplace">URL</a></li>
                                    <li>Type in the Zip Code of your Dealer into the Zip Code field and select search</li>
                                    <li>In the left hand navigation menu on the search results page you will see a filter option for Dealer Name</li>
                                    <li>Open this filtering option and select the Dealer's name that you are trying to find MSN Autos Marketplace Listings for</li>
                                    <li>You will now see all listings available in MSN Autos for that Dealer</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </template>
                <template v-else>
                    <p class="channel-description">
                        You are currently not enrolled in Microsoft Marketplace. To do so review the informational card below and select the Setup button below.
                    </p>
                    <div class="setup-card microsoft">
                        <div class="horizontal-badge">
                            <img src="/img/platforms/msn.svg">
                            <p class="name">
                                Microsoft
                            </p>
                        </div>
                        <p class="description">
                            Sync your Dealership’s pre-owned and new inventory to MSN Autos Marketplace where active auto shoppers can search and browse your inventory in realtime. To begin advertising your vehicles on MSN Autos Marketplace, click the setup button below to start the onboarding process. If you wish to learn more about advertising your vehicles on MSN Autos Marketplace select the Learn More link below.
                        </p>
                        <styled-button>
                            SETUP
                        </styled-button>
                    </div>
                </template>
            </div>
        </template>
    </styled-slideout>
</template>

<script>
import { mapGetters, mapState } from 'vuex';
import StyledSlideout from '@/components/globals/StyledSlideout';
import StyledButton from '@/components/globals/StyledButton';
import Icon from '@/components/globals/Icon';
import ActionButton from '@/components/globals/ActionButton';
import AssignPermissionsButton from '@/components/dealers/DealerID/QuickLinks/AssignPermissionsButton';
import BMAccessStatus from '@/components/dealers/DealerID/QuickLinks/BMAccessStatus';
import AdAccountLinkGroup from '@/components/dealers/DealerID/QuickLinks/AdAccountLinkGroup';
import PixelLinkGroup from '@/components/dealers/DealerID/QuickLinks/PixelLinkGroup';
import CatalogLinkGroup from '@/components/dealers/DealerID/QuickLinks/CatalogLinkGroup';
import PageLinkGroup from '@/components/dealers/DealerID/QuickLinks/PageLinkGroup';
import GoogleLinks from '@/components/dealers/DealerID/QuickLinks/GoogleLinks';
import { SET_CHANNEL_SETTINGS_TAB } from '@/store/mutation-types';
export default {
    name: 'ChannelSettingsSlideout',
    components: {
        StyledSlideout,
        StyledButton,
        Icon,
        ActionButton,
        AssignPermissionsButton,
        BMAccessStatus,
        AdAccountLinkGroup,
        PixelLinkGroup,
        CatalogLinkGroup,
        PageLinkGroup,
        GoogleLinks,

    },
    props: {
        value: {
            type: Boolean,
            required: true,
        }
    },

    data() {
        return {
            tabs: [
                { label: 'Facebook', icon: 'facebook', slot: 'facebook' },
                { label: 'Microsoft', icon: 'microsoft', slot: 'microsoft' },
            ],
        };
    },
    computed: {
        ...mapState({
            activeChannelSettingsTab: state => state.settings.activeChannelSettingsTab
        }),
        ...mapGetters([
            'dealerPlatforms'
        ]),
        activeTab: {
            set(value) {
                this.$store.commit(SET_CHANNEL_SETTINGS_TAB, value);
            },
            get() {
                return this.activeChannelSettingsTab;
            }
        }
    },
    methods: {
        showAlerts() {
            this.$emit('input', false);
            this.$emit('showAlerts');
        },
        dealerHasChannel(channel) {
            return this.dealerPlatforms.map(p => p.name).includes(channel);
        },
        gotoDealerSettings() {
            this.$emit('input', false);
            this.$router.push({ name: 'dealer', params: { dealer_id: this.$route.params.dealer_id } });
        }
    }
};
</script>

<style lang="scss" scoped>
.facebook,
.microsoft {
    padding: 20px 30px 35px;
    color: #3F4649;
}
.channel-icon {
    margin-right: 15px;
}
.channel-description {
    margin: 15px 0;
}
.fb-status-buttons {
    width: 420px;
}
.ms-status-buttons {
    width: 180px;
}
.assets {
    margin-top: 15px;
}
.button-group {
    display: flex;
    justify-content: space-between;
}
.section-title {
    font-size: 16px;
    background: #f3f5f6;
    margin-left: -30px;
    margin-right: -30px;
    padding: 5px 0;
    padding-left: 30px;
}
.setup-card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    box-shadow: 0 0 6px rgba(0,0,0,0.2);
    background-position: top left;
    overflow: hidden;

    &::before {
        position: absolute;
        content: '';
        top: -25px;
        left: -100px;
        height: 250px;
        width: 250px;
        background-size: cover;
        opacity: 0.1;
    }
    &.microsoft::before {
        background-image: url('/img/platforms/microsoft.svg');
    }
    .horizontal-badge {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
        .name {
            margin-left: 15px;
            color: $blue-primary;
            font-size: 24px;
            font-weight: 600;
        }
    }
}
</style>