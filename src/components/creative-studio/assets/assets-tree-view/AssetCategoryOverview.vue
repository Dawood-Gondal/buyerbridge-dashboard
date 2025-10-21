<template>
    <div v-if="uniqueCategories.length">
        <div class="divider" />
        <div class="section-title">
            <div>Tags</div>
            <div
                v-if="uniqueCategories.length > 0"
                class="clear-link"
                @click="$emit('clear-all')">
                Clear all
            </div>
        </div>
        <div
            v-if="uniqueCategories"
            class="selection">
            <div
                v-for="uniqueCategory in uniqueCategories"
                :key="uniqueCategory.id"
                class="chip">
                <div class="chip-content">
                    {{ uniqueCategory.name }}
                </div>
                <div
                    class="chip-close"
                    @click="$emit('clear-item', uniqueCategory)">
                    <v-icon color="#8F9EA6">
                        cancel
                    </v-icon>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
  props: {
    categories: {
      type: Array,
      required: true,
    },
    selectedCategoryIds: {
      required: true,
      type: Object
    },
  },
  data() {
    return {
      test: null,
    };
  },
  computed: {
    uniqueCategories() {
      const crategoriesArray = Object.values(this.selectedCategoryIds);
      return crategoriesArray.filter((element) => {
        return element !== null;
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.section-title {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #00a2ea;
  margin-bottom: 20px;
}

.clear-link {
  margin-left: 10px;
  text-decoration: underline;
  cursor: pointer;
}

.chip {
  margin: 3px;
  display: inline-flex;
  flex-direction: row;
  background-color: #d7f0fb;
  border: none;
  height: 30px;
  outline: none;
  font-size: 12px;
  font-family: "Open Sans", sans-serif;
  white-space: nowrap;
  align-items: center;
  border-radius: 16px;
  justify-content: center;
}
.chip-content {
  display: flex;
  align-items: center;
  white-space: nowrap;
  padding-left: 10px;
  padding-right: 10px;
}

.chip-close {
  cursor: pointer;
  margin-right: 3px;
}
</style>
