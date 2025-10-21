<template>
    <v-form
        class="layout"
        @submit.prevent="checkWebsite">
        <v-text-field
            v-model="website"
            label="Enter Website"
            :rules="websiteFieldRules"
            class="styled-field styled-field-large mr-3" />
        <styled-button
            :disabled="isDisabled"
            :loading="isLoading">
            Check {{ typeOfChecking }}
        </styled-button>
    </v-form>
</template>

<script>
import StyledButton from '@/components/globals/StyledButton';
import { requiredRules, domainRules } from '@/helpers/validationRules';

export default {
    components: {
        StyledButton
    },
    props: {
        isLoading: {
            type: Boolean,
            required: false,
            default: false
        },
        typeOfChecking: {
            type: String,
            required: false,
            default: ''
        }
    },
    data() {
        return {
            websiteFieldRules: [ ...requiredRules, ...domainRules ],
            website: ''
        };
    },
    computed: {
        isDisabled() {
            if (this.website !== '') {
                return false;
            }
            return true;
        }
    },
    methods: {
        checkWebsite() {
            this.trimUrl();
            this.$emit('check-website', this.website);
        },
        isValidUrl(string) {
            try {
                const url = new URL(string);
                return url;
            } catch (error) {
                return false;
            }
        },
        trimUrl() {
            const validUrl = this.isValidUrl(this.website);
            if (validUrl) {
                this.website = validUrl.hostname.replace('www.', '');
            }
        },
    }
};
</script>