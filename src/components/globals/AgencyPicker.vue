<template>
    <v-autocomplete
        ref="selector"
        v-model="currentAgency"
        :items="agencies"
        item-text="name"
        item-value="id"
        return-object
        :loading="loading ? 'primary' : false"
        :disabled="disabled"
        class="dealerSelect dealer-select styled-select"
        append-icon="arrow_drop_down"
        light
        color="grey lighten-2"
        label="ORGANIZATION"
        placeholder="Select..."
        required
        @change="$emit('selection', currentAgency)">
        <template #no-data>
            <v-list-tile>
                <v-list-tile-title>
                    {{ (loading) ? 'Loading...' : 'No agencies found' }}
                </v-list-tile-title>
            </v-list-tile>
        </template>
    </v-autocomplete>
</template>

<script>
    export default {
        props: {
            agency: {
                validator(value) {
                    return (typeof value === 'number' || typeof value === 'object');
                }
            },
            disabled: {
                type: Boolean,
                default: false
            }
        },
        data() {
            return {
                user: window.getUser(),
                agencies: [],
                loading: false,
                currentAgency: null
            };
        },
        watch: {
            agency(value) {
                this.currentAgency = value;
            }
        },
        async created() {

            await this.getAgencies();

            // If the agency was provided as an ID find and set it
            if (typeof agency === 'number') {
                this.currentAgency = this.agencies.find(agency => agency.id == agency);
            } else {
                this.currentAgency = this.agency;
            }

        },
        methods: {
            async getAgencies() {
                this.loading = true;
                this.agencies = [];

                const response = await this.$apiRepository.getAgenciesNoRoot();
                this.agencies = response.data.data;
                this.loading = false;
            }
        }
    };
</script>

<style lang="scss">
.dealer-menu {
    .v-list > div {
        padding: 10px 0;
    }
}

</style>

