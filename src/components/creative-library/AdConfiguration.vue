<template>
    <v-form
        ref="form"
        v-model="valid"
        class="settings">
        <p class="section-title">
            Ad
        </p>
        <div class="field mt-2">
            <v-text-field
                v-model="adName"
                required
                :rules="requiredRules"
                label="Ad Name"
                class="styled-field mb-3"
                @input="clearErrors" />
        </div>
        <div
            v-if="platform == 'tiktok'"
            class="field mt-5">
            <v-select
                v-model="identity"
                :items="identities"
                :rules="requiredRules"
                :loading="identityLoading"
                placeholder="Select identity"
                :item-text="'display_name'"
                :item-value="'id'"
                label="IDENTITY"
                class="styled-field mb-3" />
        </div>
    </v-form>
</template>

<script>
import { mapState } from 'vuex';
import validationRules from '@/helpers/validationRules';

export default {
    name: 'AdConfiguration',
    props: {
        platform: {
            type: String,
            required: true
        },
    },
    data() {
        return {
            valid: false,
            adName: '',
            requiredRules: validationRules.requiredRules,
            identityLoading: false,
            identity: '',
            identities: []
        };
    },
    computed: {
        ...mapState({
            currentDealer: (state) => state.dealer.currentDealer,
        }),
    },
    mounted() {
        if (this.platform == 'tiktok') {
            this.getIdentities();
        }
    },
    methods: {
        async getIdentities() {
            this.identityLoading = true;
            try {
                const response = await this.$http.get(`/dealers/${this.currentDealer.id}/platforms/tiktok/identities`);
                response.data.forEach(e => {
                    this.identities.push({
                        'display_name': e.display_name,
                        'id': e.identity_id,
                        'identity_type': e.identity_type
                    });
                });
            } catch(error) {
                this.identityLoading = false;
                console.log(error);
            } finally{
                this.identityLoading = false;
            }
        },
        submit() {
            this.$refs.form.validate();
            if (!this.valid) {
                return;
            }
            let formValues = {};
            if (this.platform == 'tiktok') {
                const currentIdentity = this.identities.filter(i => i.id == this.identity);
                formValues = {
                    channel: this.platform,
                    name: this.adName,
                    identity_id: currentIdentity[0].id,
                    identity_type: currentIdentity[0].identity_type
                };
            } else {
                formValues = {
                    channel: this.platform,
                    name: this.adName,
                };
            }
            this.$emit('provide-data', formValues, this.platform);
        },
        clearErrors() {
            this.$emit('clear-errors');
        },
    }
};
</script>

<style lang="scss" scoped>
.settings{
    padding: 0 30px 30px 30px;
}
.section-title {
    font-size: 16px;
    background: #f3f5f6;
    font-weight: 600;
    margin-left: -30px;
    margin-right: -30px;
    padding: 5px 0;
    padding-left: 30px;
}
.field{
    margin-top: 30px;
}
.type-title{
    display: block;
    margin-top: 30px;
}
.radius-wrapper{
    position: relative;
}
.coordinates{
    position: absolute;
    right:0;
    top:10px;
}
.radius{
    max-width: 200px;
}
</style>

<style lang="scss">
.v-autocomplete .v-label{
    text-transform: none;
}
.v-text-field__suffix {
    padding-right: 4px;
}
</style>