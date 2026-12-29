<template>
  <app-choice-input
    v-bind="baseProps"
    class="color-scheme-picker"
  >
    <template #choices>
        <div
            v-for="color in SYS_COLOR_THEME"
            :key="color"

            class="color-item pointer flex-shrink"

            :data-color="color"
            :data-selected="isSelected(color)"

            @click="toggleColorScheme(color)"
        />
    </template>

    <app-select
      model-value="selectedColor"
    />
  </app-choice-input>
</template>

<script setup lang="ts">
  import { computed } from "vue"

  import type { AppChoiceInputProps, ColorSchemePickerProps } from "../../../../interfaces/components/IInput"

  import { currentScheme, useColorScheme } from "../../../../composables/useColorScheme"

  import { SYS_COLOR_THEME } from "../../../../constants/sysColorSchemes"

  import type { ColorScheme } from "../../../../types/sysColorSchemes"

  import AppChoiceInput from "./AppChoiceInput.vue"
  import AppSelect from "../AppSelect.vue"

  // COMPOSABLES
  const colorScheme = useColorScheme()

  // BASE COMPONENT PROPS
  const baseProps = computed<AppChoiceInputProps>(() => ({
    label: props.label
  }))

 // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<ColorSchemePickerProps>(), {
    label: ""
  })

  const selectedColor = computed(() => currentScheme.value)

  const isSelected = (color: ColorScheme) => {
    return selectedColor.value === color
  }

  const toggleColorScheme = (nextColor: ColorScheme) => {
      if(selectedColor.value !== nextColor) {
        colorScheme.setColorScheme(nextColor)
      }
  }
</script>

<style scoped>
  .color-item {
    width: 30px;
    height: 30px;

    border-radius: var(--radius-full);

    outline: 3px dashed transparent;
    outline-offset: 3px;
  }

  .color-item[data-color="blue"] {
    background: var(--blue-500);
  }
  .color-item[data-color="red"] {
    background: var(--red-500);
  }
  .color-item[data-color="green"] {
    background: var(--green-500);
  }
  .color-item[data-color="yellow"] {
    background: var(--yellow-500);
  }
  .color-item[data-color="orange"] {
    background: var(--orange-500);
  }
  .color-item[data-color="purple"] {
    background: var(--purple-500);
  }
  .color-item[data-color="gray"] {
    background: var(--gray-500);
  }
  .color-item[data-color="cyan"] {
    background: var(--cyan-500);
  }

  .color-item[data-selected="true"] {
    outline-color: var(--color-bg-brand);
  }
</style>