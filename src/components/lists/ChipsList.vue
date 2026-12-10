<template>
  <div class="chips-list flex align-center gap-05 overflow-scroll ">
    <slot />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file ChipsList.vue
   * @author FacilCare Development Team
   *
   * @description
   * A component that is supose to group ONLY AppChips components.
   * List horizontally the chips aligned at the center of the box.
   *
   * @example
   *  <chips-list>
   *     <app-chips
   *         v-for="weekDay in weekScheculeView.weekDaysFormat"
   *         :label="date.getDayLabel(weekDay.value)"
   *         :isActive="weekDay.value === selectedDay"
   *         class="capitalize-words"
   *     />
   *   </chips-list>
   */
</script>

<style scoped></style>