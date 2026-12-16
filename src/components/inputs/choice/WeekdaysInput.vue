<template>
  <app-choice-input
      v-bind="baseProps"
      class="week-days-input"
  >
    <template #choices>
      <div class="wrapper overflow-scroll flex gap-1 tap-highlight">
        <button
            v-for="day in weekDaysFormat"
            :key="day.value"

            class="week-day-button flex align-center justify-center semi-bold-weight active-border active-border-fcs flex-shrink"
            :class="{ active: isSelected(day.value) }"

            type="button"

            @click="toggleDayBtn(day.value)"
        >
          {{ date.getDayLabel(day.value, "narrow") }}
        </button>
      </div>
    </template>

  </app-choice-input>

  <!-- Selected days for FormData -->
  <input
      v-for="day in model"
      :key="day"

      type="hidden"
      :name="`${name}[]`"
      :value="day"
  >
</template>

<script setup lang="ts">
  /**
   * @file RegularInput.vue
   * @author FacilCare Development Team
   *
   * @description
   * Row selectable input that represents the week days.
   * Can have multiple input selected.
   */

  import { computed } from "vue"
  import { weekDaysFormat } from "../../../locales/projectConfig"

  import { useDate } from "../../../composables/useDate"

  import type { AppChoiceInputProps, WeekDaysInputProps } from "../../../interfaces/components/IInput"

  import AppChoiceInput from "./AppChoiceInput.vue"

  // COMPOSABLES
  const date = useDate()

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  // MODEL
  const model = defineModel<number[]>({ default: () => [] })

  // PROPS
  // BASE COMPONENT PROPS
  const baseProps = computed<AppChoiceInputProps>(() => ({
    label: props.label
  }))

  const props = withDefaults(defineProps<WeekDaysInputProps>(), {
    label: "-"
  })

  // FUNCTIONS
  function isSelected (dayValue: number): boolean {
    return model.value.includes(dayValue)
  }

  function toggleDayBtn(day: number): void {
    if(isSelected(day)) {
      model.value = model.value.filter(item => item !== day)
      return
    }

    model.value = [...model.value, day].sort((a, b) => a - b)
  }
</script>

<style scoped>
  .week-day-button {
    display: inline-flex;
    align-content: center;
    justify-content: center;

    width: 35px;
    height: 35px;

    color: var(--color-text-primary-muted);

    background: none;
    border: 2px solid var(--color-border-default);
    border-radius: var(--radius-full);

    cursor: pointer;

    transition: all 0.2s ease;
  }
  .week-day-button.active,
  .week-day-button:hover {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand);
    border-color: transparent;
  }

  .week-day-button:hover {
    background: var(--color-bg-hover);
    color: inherit;
  }
</style>
