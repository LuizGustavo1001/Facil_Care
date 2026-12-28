<template>
  <div class="app-choice-input app-input-field no-tap-highlight">
    <p
        v-if="label"
        class="input-label text-muted"
    >
      {{ label }}
    </p>

    <div class="choices-wrapper flex gap-1 overflow-scroll">
      <slot name="choices" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { AppChoiceInputProps } from "../../../../interfaces/components/IInput"

  const props = withDefaults(defineProps<AppChoiceInputProps>(), {
    label: ""
  })
</script>

<style scoped>
  .app-choice-input {
    cursor: pointer;

    padding-bottom: var(--spacing-md);
  }
</style>