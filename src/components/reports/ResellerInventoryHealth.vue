<template>
    <styled-interface hide-toolbar>
        <template #interface-heading>
            Reports
        </template>

        <styled-card>
            <template #heading>
                Inventory Health
            </template>

            <div class="pt-2 px-4 pb-2">
                <loader v-if="loading" />
                <metabase-embed
                    embed-key="agency-inventory-overview"
                    :agency-id="agency.id"
                    @load="loading = false"
                    @error="loading = false" />
            </div>
        </styled-card>
    </styled-interface>
</template>

<script>
import StyledInterface from '../globals/StyledInterface';
import StyledCard from '../globals/StyledCard';
import Loader from '../globals/Loader';
import MetabaseEmbed from '../globals/MetabaseEmbed';
import { mapGetters, mapState } from 'vuex';


export default {
    components: {
        Loader,
        MetabaseEmbed,
        StyledInterface,
        StyledCard
    },
    title: 'Inventory Report',
    data() {
        return {
            loading: true
        };
    },
    computed: {
        ...mapGetters([
            'userIsAdmin'
        ]),
        ...mapState({
            agency: (state) => state.agency.currentAgency
        })
    },
    watch: {
        agency() {
            this.loading = true;
        }
    }
};
</script>
