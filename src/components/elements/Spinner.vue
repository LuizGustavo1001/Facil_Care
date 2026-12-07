<template>
  <div class="spinner" />
</template>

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

<script setup lang="ts">
  import type { ComponentSize } from "../../types/sysStyling"

  interface SpinnerProps {
    size?: ComponentSize
  }

  const props = withDefaults(defineProps<SpinnerProps>(), {
    size: "40px"
  })
</script>
