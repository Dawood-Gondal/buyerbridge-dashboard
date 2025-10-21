<template>
    <v-menu
        ref="startDateMenu"
        v-model="startDateMenu"
        lazy
        :close-on-content-click="false"
        transition="scale-transition"
        :return-value.sync="startDate"
        class="custom-select">
        <v-autocomplete
            slot="activator"
            label="timeframe"
            :placeholder="startDate"
            light
            color="grey lighten-2"
            readonly />
        <v-date-picker
            v-model="startDate"
            :max="maxMonth"
            type="month"
            width="337"
            @input="$refs.startDateMenu.save(startDate)" />
    </v-menu>
</template>

<script>
import moment from 'moment';
import { mapGetters } from 'vuex';
export default {
    data() {
        return {
            startDate: null,
            startDateMenu: null,
            maxMonth: moment().format('YYYY-MM'),
            activator: null,
        };
    },
    watch: {
        startDate() {
            this.$store.commit('updateStartDate', this.startDate);
        },
    },
    computed: {
        ...mapGetters({
            initialStartDate: 'getStartDate',
        }),
    },
    mounted() {
        this.startDate = this.initialStartDate;
    },
};
</script>

<style scoped>
</style>
