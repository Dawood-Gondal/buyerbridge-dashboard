<template>
    <!-- -->
    <v-treeview
        hoverable
        :items="items"
        expand-icon="expand_more">
        <template #prepend="{ item, open }">
            <v-icon v-if="!item.file">
                {{ open ? "folder_open" : "folder" }}
            </v-icon>
        </template>
        <template #label="{ item }">
            <v-hover v-slot="{ hover }">
                <div>
                    <span class="label">
                        {{ item.name }}
                    </span>
                    <v-icon
                        v-if="hover"
                        color="#00A2EA"
                        class="append-right"
                        @click="$emit('added-item', item)">
                        add_circle
                    </v-icon>
                </div>
            </v-hover>
        </template>
    </v-treeview>
</template>
<script>
export default {
  props: {
    items: {
      type: Array,
      required: true,
    },
  },
};
</script>
<style lang="scss" scoped>
.label {
  font-size: 11px;
  color: #4a4a4a;
}
.append-right {
  float: right;
}
</style>
