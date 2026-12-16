<template>
  <div class="grid-list flex gap-1 width-full">
    <slot />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file MoodList.vue
   * @author FacilCare Development Team
   *
   * @description
   * A component that is supose to group ONLY MoodCard.
   *
   * @example
   *  <MoodList>
   *     <MoodCard //... />
   *  </MoodList>
   */
</script>

<style scoped>
  .grid-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  }

  .grid-list > :deep(*) {
    min-width: 0;
    width: 100%;
  }
</style>