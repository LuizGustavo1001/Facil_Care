<template>
  <div class="horizontal-divider" />
</template>

<script setup lang="ts">
  import type { ComponentSize } from "../../../types/sysStylish"

  interface HorizontalDividerProps {
    thickness?: ComponentSize
  }

  const props = withDefaults(defineProps<HorizontalDividerProps>(), {
    thickness: "1px"
  })
</script>

<style scoped>
  .horizontal-divider {
    width: 100%;
    height: v-bind(thickness);

    background: var(--color-border-default-subtle);
  }
</style>