<template>
    <v-tabs
        v-model="internalCurrentTab"
        color="transparent">
        <v-tabs-slider color="#00a2ea" />
        <v-tab
            v-for="(tab, index) in tabs"
            :key="index"
            style="text-transform: capitalize;">
            {{ tab.title }}
        </v-tab>
        <v-tab-item
            v-for="(tab, index) in tabs"
            :key="index">
            <slot :name="tab.title" />
        </v-tab-item>
    </v-tabs>
</template>

<script>
export default {
  props: {
      tabs: {
          type: Array,
          required:true
      },
      currentTab: {
          type: Number,
          required: true
      }
  },
  data() {
      return {
          internalCurrentTab: 0
      };
  },
  watch: {
      currentTab() {
          this.internalCurrentTab = this.currentTab;
      },
      internalCurrentTab(newValue) {
          this.$emit('tab-changed', newValue);
      }
  }
};
</script>
