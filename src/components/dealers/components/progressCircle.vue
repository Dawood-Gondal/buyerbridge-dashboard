<template>
    <div class="text-xs-center">
        <v-progress-circular
            :rotate="-90"
            :size="size"
            :width="+width"
            :value="value"
            :color="color">
            <span class="ttl">{{ value }} %</span>
        </v-progress-circular>
    </div>
</template>

<script>
export default {
    props:{
        value: {
            default: 0,
            type: Number
        },
        color: {
            default: 'teal',
            type: String
        },
        size: {
            default: 100,
            type: Number
        },
        width: {
            default: 15,
            type: Number
        }
    },
    data() {
        return {
            interval: {},
        };
    }
};
</script>

<style scoped>
.ttl {
    min-width: 80px;
}
</style>
