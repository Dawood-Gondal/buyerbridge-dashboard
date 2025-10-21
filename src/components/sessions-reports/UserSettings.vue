<template>
    <styled-interface hide-toolbar>
        <div
            v-if="loading"
            class="ma-5">
            <loader />
        </div>

        <!--End Head block-->
        <v-alert
            :value="alertMessage"
            :type="alertType"
            transition="fade-transition"
            class="mb-4">
            <span v-html="alertMessage" />
        </v-alert>
        <div
            v-if="!loading"
            class="layout">
            <styled-card
                centered
                hide-toggle
                class="user-settings flex md6 xs12">
                <template #heading>
                    User Settings
                </template>
                <template>
                    <div class="form">
                        <v-form
                            id="user-settings-form"
                            ref="form"
                            v-model="valid"
                            @submit.prevent="update">
                            <v-text-field
                                v-model="input.name"
                                name="name"
                                :rules="rules.name"
                                label="Full Name"
                                required />
                            <v-text-field
                                v-model="input.email"
                                autocomplete="off"
                                name="email"
                                :rules="rules.email"
                                label="Email Address"
                                required />
                            <v-switch
                                v-model="changePassword"
                                label="Change Password?" />
                            <template v-if="changePassword">
                                <v-text-field
                                    v-model="input.current_password"
                                    name="password"
                                    label="Current Password"
                                    :rules="rules.password"
                                    type="password"
                                    required />
                                <v-text-field
                                    v-model="input.password"
                                    name="new-password"
                                    label="New Password"
                                    autocomplete="new-password"
                                    :rules="rules.password"
                                    type="password"
                                    required />
                                <v-text-field
                                    v-model="input.password_confirmation"
                                    name="new-password-confirmation"
                                    label="New Password Confirmation"
                                    autocomplete="new-password"
                                    :rules="[input.password === input.password_confirmation || 'Password must match.']"
                                    type="password"
                                    required />
                            </template>


                            <styled-button
                                class="update-button"
                                :disabled="!valid || updating"
                                :loading="updating"
                                @click.prevent="update">
                                Update
                            </styled-button>
                        </v-form>
                    </div>
                </template>
            </styled-card>
        </div>
    </styled-interface>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import StyledInterface from '../globals/StyledInterface';
import StyledCard from '../globals/StyledCard';
import StyledButton from '../globals/StyledButton';
import Loader from '../globals/Loader';
import { requiredRules, passwordRules, emailRules } from '../../helpers/validationRules';

export default {
    name: 'UserSettings',
    title: 'User Settings',
    components: {
        StyledInterface,
        StyledCard,
        StyledButton,
        Loader,
    },
    data() {
        return {
            input: {
                name: '',
                email: '',
                current_password: '',
                password: '',
                password_confirmation: '',
            },
            alertType: 'success',
            alertMessage: '',
            loading: false,
            updating: false,
            valid: false,
            changePassword: false,
            rules: {
                name: [ ...requiredRules],
                email: [ ...emailRules, ...requiredRules],
                password: [ ...passwordRules, ...requiredRules]
            },
        };
    },
    created() {
        this.resetInput();
    },
    computed: {
        ...mapGetters([
            'currentUser',
        ])
    },
    methods: {
        showAlert(type, message) {
                this.alertType = type;
                this.alertMessage = message;
            },
        ...mapActions([
            'getUser',
        ]),
        resetInput() {
            this.input = {
                name: this.currentUser.name,
                email: this.currentUser.email,
                current_password: '',
                password: '',
                password_confirmation: ''
            };
        },
        async update() {
            this.alertMessage = '';
            this.updating = true;
            let data = {};
            if(!this.changePassword) {
                data = {
                    name: this.input.name,
                    email: this.input.email
                };
            } else {
                data = this.input;
            }
            try {
            //Update API
            await this.$http.put('/users/current/update', data);
            this.alertType='success';
            this.alertMessage = 'Successfully updated your settings';
            } catch(err) {
                this.alertType='error';
                this.alertMessage = err.response.data.error.messages[0];
            } finally {
                // Update Vuex Store
                await this.getUser();
                this.resetInput();
                this.updating = false;
                this.changePassword = false;

            }

        },
    }

};
</script>

<style lang="scss" scoped>
.form {
    padding: 50px;
}
</style>
