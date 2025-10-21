<template>
    <v-card
        v-if="(dealer.site_provider && dealer.site_provider.name)"
        light
        class="simple-card">
        <v-toolbar>
            <v-toolbar-title>Website</v-toolbar-title>
        </v-toolbar>
        <v-list
            two-line
            subheader>
            <v-list-tile
                avatar
                :href="dealer.site_base_url"
                target="_blank">
                <v-list-tile-avatar>
                    <v-icon>web</v-icon>
                </v-list-tile-avatar>
                <v-list-tile-content>
                    <v-list-tile-title>Website URL</v-list-tile-title>
                    <v-list-tile-sub-title>{{ dealer.site_base_url }}</v-list-tile-sub-title>
                </v-list-tile-content>
            </v-list-tile>
            <v-list-tile
                avatar
                @click="onSiteProviderClick">
                <v-list-tile-avatar>
                    <v-icon>build</v-icon>
                </v-list-tile-avatar>
                <v-list-tile-content>
                    <v-list-tile-title>Website Provider</v-list-tile-title>
                    <v-list-tile-sub-title>
                        {{ dealer.site_provider.name }} ({{ dealer.site_provider.id }})
                    </v-list-tile-sub-title>
                </v-list-tile-content>
            </v-list-tile>
        </v-list>
    </v-card>
</template>

<script>
export default {
    props: {
        dealer: {
            type: Object,
            required: true
        }
    },
    data() {
        return {};
    },
    methods: {
        onSiteProviderClick() {
            if (window.userHasRole(['admin', 'super_admin'])) {
                this.$router.push('/website-providers/' + this.dealer.site_provider.id);
            }
        }
    }
};
</script>