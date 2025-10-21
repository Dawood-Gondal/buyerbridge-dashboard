<template>
    <div>
        <button
            v-if="item.deleted_at"
            class="text-link"
            href="#"
            @click="$emit('callback')">
            Reactivate
        </button>
        <span v-else>Active</span>
    </div>
</template>

<script>

export default {
    props: {
        item: {
            type: Object,
            required: true
        }
    }
};
</script>
