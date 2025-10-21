<template>
    <styled-slideout
        :value="value"
        @input="$emit('input', $event)">
        <div class="pa-5">
            <v-alert
                v-model="complete"
                type="success"
                class="mb-4">
                You have successfully updated the analytic settings
                for {{ currentDealer.name }}
            </v-alert>
            <v-alert
                v-model="error"
                type="error"
                class="mb-4">
                {{ error }}
            </v-alert>
            <h2>Manage Settings</h2>
            <p class="mb-4">
                Use the form below to manage analytics
                settings for {{ currentDealer.name }}.
            </p>
            <v-form
                ref="form"
                @submit.prevent="handleSubmit">
                <v-autocomplete
                    v-model="selectedAccount"
                    :items="gaAccountIds()"
                    label="Google Analytics Accounts"
                    class="styled-field mb-4"
                    :loading="false"
                    persistent-hint
                    @change="loadGaProperties($event)" />
                <v-autocomplete
                    v-model="selectedProperty"
                    :items="propertyIds"
                    item-text="label"
                    item-value="id"
                    label="Google Analytics Properties"
                    class="styled-field mb-4"
                    :loading="loadingProperties"
                    persistent-hint
                    @change="loadGaViews" />
                <v-autocomplete
                    v-model="selectedView"
                    :items="viewIds"
                    label="Google Analytics Views"
                    item-text="label"
                    item-value="id"
                    class="styled-field mb-4"
                    :loading="loadingViews"
                    persistent-hint />
                <v-autocomplete
                    v-model="selectedGoal"
                    :items="goalIds"
                    label="Google Analytics Goals"
                    item-text="label"
                    item-value="id"
                    class="styled-field mb-4"
                    :loading="loadingGoals"
                    persistent-hint />

                <div class="text-xs-center mt-5">
                    <styled-button>
                        UPDATE SETTINGS
                    </styled-button>
                </div>
            </v-form>
        </div>
    </styled-slideout>
</template>

<script>
import StyledButton from '@/components/globals/StyledButton';
import StyledSlideout from '@/components/globals/StyledSlideout';
import { mapActions, mapState } from 'vuex';
import { isEmpty } from 'lodash';
import HTTP from '@/http';

export default {
    components: {
        StyledButton,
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
            loadingProperties: false,
            loadingViews: false,
            loadingGoals: false,
            error: null,
            complete: false,
            valid: false,
            selectedAccount: null,
            selectedProperty: null,
            selectedView: null,
            selectedGoal: null,
            propertyIds: [],
            viewIds: [],
            goalIds: [],
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer
        })
    },
    mounted() {
       this.setDefaultValues();
    },
    methods: {
        setDefaultValues() {
            this.selectedAccount = isEmpty(this.currentDealer.ga_account_id) ? this.currentDealer.agency.ga_account_id : this.currentDealer.ga_account_id;
            this.selectedProperty = this.currentDealer.ua_code;
            this.selectedView = this.currentDealer.ga_view_id;
            this.selectedGoal = this.currentDealer.ga_goal_id;
            this.loadGaProperties(this.selectedAccount);
        },
        gaAccountIds() {
            return [this.currentDealer.agency.ga_account_id, this.currentDealer.ga_account_id];
        },
        async loadGaProperties(account) {
            try {
                this.error = null;
                this.loadingProperties = true;

                const response = await this.$http.get(`dealers/${this.currentDealer.id}/ga/properties/${account}`);

                this.propertyIds = response.data.map(property => {
                    return { 'label': property.name, 'id': property.id };
                });
            } catch(error) {
                console.error('Could not retrieve views for this account', error.response || error);
                this.error = 'There was an error retrieving ga properties';
            } finally {
                this.loadingProperties = false;
                if(this.selectedProperty) {
                    await this.loadGaViews();
                }
            }
        },
        async loadGaViews() {
            try {
                this.error = null;
                this.loadingViews = true;

                const response = await this.$http.get(`dealers/${this.currentDealer.id}/ga/account/${this.selectedAccount}/views/${this.selectedProperty}`);

                this.viewIds = response.data.map(view => {
                    return { 'label': view.name, 'id': view.id };
                });
            } catch(error) {
                console.error('Could not retrieve views for this account', error.response || error);
                this.error = 'There was an error retrieving ga views';
            } finally {
                this.loadingViews = false;
                if(this.selectedView) {
                    await this.loadGaGoals();
                }
            }
        },
        async loadGaGoals() {
            try {
                this.error = null;
                this.loadingViews = true;

                const response = await this.$http.get(`dealers/${this.currentDealer.id}/ga/account/${this.selectedAccount}/property/${this.selectedProperty}/view/${this.selectedView}`);

                this.goalIds = response.data.items.map(goal => {
                    return { 'label': goal.name, 'id': goal.id };
                });
            } catch(error) {
                console.error('Could not retrieve goals for this account', error.response || error);
                this.error = 'There was an error retrieving ga goals';
            } finally {
                this.loadingGoals = false;
            }
        },
        ...mapActions(['updateCurrentDealer']),
        async handleSubmit() {
            (new HTTP)
                .put(
                    '/dealers/' + this.$route.params.dealer_id,
                    {
                        ga_account_id: this.selectedAccount,
                        ua_code: this.selectedProperty,
                        ga_view_id: this.selectedView,
                        ga_goal_id: this.selectedGoal
                    }
                )
                .then(() => {
                    this.complete = true;
                })
                .catch(error => {
                    console.error('Could not retrieve views for this account', error.response || error);
                    this.error = 'There was an error updating the settings.  Please try again or contact support';
                });
        }
    }
};
</script>
