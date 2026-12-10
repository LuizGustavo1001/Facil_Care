<template>
  <div class="spinner" />
</template>

<script setup lang="ts">
  /**
   * @file AppSpinner.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable badge component.
   *
   * @example
   * <app-spinner
   *    size="50px"
   * />
   */

  import type { ComponentSize } from "../../types/sysStylish"

  // INTERFACE
  interface SpinnerProps {
    size?: ComponentSize
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<SpinnerProps>(), {
    size: "40px"
  })
</script>

<style scoped>
  .spinner {
    width: v-bind(size);
    height: v-bind(size);
    border: 4px solid var(--color-bg-subtle);
    border-top: 4px solid var(--color-border-brand);
    border-radius: var(--radius-full);
    animation: spin 1s linear infinite;
  }

  /* ANIMATIONS */
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
</style>
