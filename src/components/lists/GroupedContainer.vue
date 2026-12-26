<template>
  <div class="grouped-container">
    <slot />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file GroupedContainer.vue
   * @author FacilCare Development Team
   *
   * @description
   * A component that is supose to group items with a
   * border only at the last and first item without gap
   * between the items.
   *
   * @example
   *  <grouped-container>
   *     <app-item-card // ... />
   *     <action-button // ... />
   *  </grouped-container>
   */
</script>

<style scoped>
  .grouped-container {
    display: flex;
    flex-direction: column;
    gap: 0.2em;

    border-radius: var(--radius-md);
  }
  .grouped-container > * {
    border-radius: var(--radius-2xs);
  }

  .grouped-container > *:first-child {
    border-radius: var(--radius-md) var(--radius-md) var(--spacing-2xs) var(--spacing-2xs);
  }
  .grouped-container > *:last-child {
    border-radius: var(--spacing-2xs) var(--spacing-2xs) var(--radius-md) var(--radius-md);
  }
</style>
