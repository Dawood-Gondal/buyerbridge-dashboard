<template>
    <div>
        <div>
            <v-alert
                :value="error"
                class="mb-4">
                {{ error }}
            </v-alert>
            <manage-dealer-location
                v-model="newDealer"
                :facebook-validated.sync="facebookValidated"
                location-only />
        </div>
        <div class="layout align-center">
            <back-button
                @click="$store.dispatch('goToPreviousStep')" />
            <styled-button
                :disabled="!facebookValidated"
                :loading="loading"
                class="ml-auto"
                @click="updateDealer">
                CONTINUE
            </styled-button>
        </div>
    </div>
</template>

<script>
import BackButton from '../../../globals/BackButton';
import StyledButton from '../../../globals/StyledButton';
import ManageDealerLocation from '../../../globals/ManageDealerLocation';
import { mapState } from 'vuex';
import { UPDATE_DEALER } from '../../../../store/mutation-types';

export default {
    name: 'OnboardingLocation',
    components: {
        BackButton,
        StyledButton,
        ManageDealerLocation
    },
    data() {
      return {
          facebookValidated: false,
          newDealer: null,
          loading: false,
          error: null
      };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer
        })
    },
    created() {
        this.newDealer = { ...this.currentDealer };
    },
    methods: {
        async updateDealer() {
            try {
                this.loading = true;
                this.error = null;
                const data = {
                    address: this.newDealer.address,
                    city: this.newDealer.city,
                    state: this.newDealer.state,
                    zip: this.newDealer.zip,
                    country_code: this.newDealer.country_code,
                    latitude: this.newDealer.latitude,
                    longitude: this.newDealer.longitude
                };
                await this.$http.patch(`/dealers/${this.currentDealer.id}`, data);
                // Apply the new data to the current dealer
                this.$store.commit(UPDATE_DEALER, { ...this.currentDealer, ...data });
                // Continue to the next step once the operation is complete
                this.$store.dispatch('goToNextStep');
            } catch (error) {
                console.error('Error patching dealer record', error);
                this.error = 'There was an error updating this account';
            } finally {
                this.loading = false;
            }
        }
    }
};
</script>
