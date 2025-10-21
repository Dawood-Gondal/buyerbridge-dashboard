<template>
    <v-text-field
        ref="field"
        v-model="emails"
        :label="label || 'Enter emails (separated by commas)'"
        :rules="activeRules"
        :disabled="disabled" />
</template>

<script>
import regexRules from '../../../helpers/regexRules';
import {
    requiredRules,
    multipleEmailRules
} from '../../../helpers/validationRules';

export default {
    props: {
        value: {
            type: Array,
            required: true
        },
        required: {
            type: Boolean,
            default: false
        },
        disabled: {
            type: Boolean,
            default: false
        },
        label: {
            type: String,
            default: null
        }
    },
    data() {
        return {
            emails: '',
        };
    },
    computed: {
        activeRules() {
            if (this.required) {
                return [
                    ...requiredRules,
                    ...multipleEmailRules
                ];
            }

            return multipleEmailRules;
        }
    },
    watch: {
        emails() {
            const emailArray = this.emails
                .split(',')
                .filter(email => regexRules.email.test(email))
                .map(email => {
                    return {
                        email: email.trim()
                    };
                });

            this.$emit('input', emailArray);
        },
        value(value) {
            this.emails = value.map(item => item.email).join(', ');
        }
    }
};
</script>
