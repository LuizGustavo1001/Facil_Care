<template>
  <toggle-wrapper
      v-model="model"
      :label="props.label"
      :options="props.options"
      class="toggle-input"
  />

  <!-- Selected toggle button for FormData -->
  <input
      type="hidden"
      :name="props.name"
      :value="model ?? ''"
  >
</template>

<script setup lang="ts">
  import type { ToggleInputProps } from "../../../interfaces/components/IInput"

  import ToggleWrapper from "../../buttons/toggle/ToggleWrapper.vue"

  const model = defineModel<string>({ default: "" })

  const props = defineProps<ToggleInputProps>()
</script>