<template>
    <styled-slideout
        :value="value"
        :width="700"
        @input="toggle($event)">
        <div class="toolbar">
            <div class="px-4 py-2 layout justify-space-between row">
                <div>
                    <assign-permissions-button />
                </div>
                <div>
                    <b-m-access-status />
                </div>
            </div>
        </div>
        <div class="pa-5">
            <div>
                <ad-account-link-group />
            </div>
            <div>
                <pixel-link-group />
            </div>
            <div>
                <catalog-link-group />
            </div>
            <div>
                <page-link-group />
            </div>
            <div>
                <google-links />
            </div>
        </div>
    </styled-slideout>
</template>

<script>
import StyledSlideout from '@/components/globals/StyledSlideout';
import AdAccountLinkGroup from '@/components/dealers/DealerID/QuickLinks/AdAccountLinkGroup';
import PixelLinkGroup from '@/components/dealers/DealerID/QuickLinks/PixelLinkGroup';
import CatalogLinkGroup from '@/components/dealers/DealerID/QuickLinks/CatalogLinkGroup';
import PageLinkGroup from '@/components/dealers/DealerID/QuickLinks/PageLinkGroup';
import AssignPermissionsButton from '@/components/dealers/DealerID/QuickLinks/AssignPermissionsButton';
import BMAccessStatus from '@/components/dealers/DealerID/QuickLinks/BMAccessStatus';
import GoogleLinks from '@/components/dealers/DealerID/QuickLinks/GoogleLinks';
export default {
    components: {
        StyledSlideout,
        AdAccountLinkGroup,
        PixelLinkGroup,
        CatalogLinkGroup,
        PageLinkGroup,
        AssignPermissionsButton,
        BMAccessStatus,
        GoogleLinks
    },
    props: {
        value: {
            type: Boolean,
            required: true
        }
    },
    methods: {
        toggle(value) {
            this.$emit('input', value);
            // Reset the status when closed
            if (value === false) {
                this.agreementAccepted = false;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.toolbar {
    background-color: $bg-light-container;
}
</style>
