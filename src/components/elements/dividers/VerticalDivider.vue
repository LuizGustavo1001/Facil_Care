<template>
  <div class="vertical-line" />
</template>

<script setup lang="ts">
  import type { ComponentSize } from "../../../types/sysStylish"

  interface VerticalDividerProps {
    thickness?: ComponentSize
  }

  const props = withDefaults(defineProps<VerticalDividerProps>(), {
    thickness: "5px"
  })
</script>

<style scoped>
  .vertical-line {
    height: 25px;
    width: v-bind(thickness);

    background: var(--color-border-brand);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
  }
</style>
