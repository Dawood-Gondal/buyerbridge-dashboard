<template>
    <v-menu
        ref="menu"
        v-model="menu"
        :close-on-content-click="false"
        :nudge-right="40"
        :return-value.sync="time"
        lazy
        transition="scale-transition"
        offset-y
        full-width
        max-width="290px"
        min-width="290px">
        <template #activator="{ on }">
            <v-text-field
                :value="displayedTime"
                :label="label"
                :rules="rules"
                class="styled-field"
                readonly
                v-on="on" />
        </template>
        <v-time-picker
            v-if="menu"
            v-model="time"
            full-width
            @click:minute="$refs.menu.save(time)" />
    </v-menu>
</template>

<script>
export default {
    props: {
        value: {
            type: String,
            required: true
        },
        label: {
            type: String,
            default: 'Time'
        },
        rules: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    data() {
        return {
            menu: false,
            time: ''
        };
    },
    computed: {
        displayedTime() {
            if (!this.time) {
                return '';
            }

            return this.$moment(this.time, 'HH:mm').format('hh:mm A');
        }
    },
    watch: {
        value() {
            if (this.time != this.value) {
                this.time = this.value;
            }
        },
        time() {
            this.$emit('input', this.time);
        }
    },
    created() {
        this.time = this.value;
    }
};
</script>
