<template>
  <div class="app-input-field week-days-input flex flex-column gap-03">

    <!-- Week Days Input -->
    <p
      v-if="label"
      class="input-label text-muted"
    >
      {{ label }}
    </p>

    <div class="week-days-wrapper flex gap-05">
      <button
          v-for="day in weekDaysFormat"
          :key="day.value"

          class="week-day-button flex align-center justify-center semi-bold-weight active-border active-border-fcs"
          :class="{ active: isSelected(day.value) }"

          type="button"

          @click="toggleDayBtn(day.value)"
      >
        {{ date.getDayLabel(day.value, "narrow") }}
      </button>
    </div>

    <!-- Selected days for FormData -->
    <input
        v-for="day in model"
        :key="day"

        type="hidden"
        :name="`${name}[]`"
        :value="day"
    >
  </div>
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
  import { weekDaysFormat } from "../../../locales/projectConfig"
  import { useDate } from "../../../composables/useDate"

  // COMPOSABLES
  const date = useDate()

  // OPTIONS
  defineOptions({
    inheritAttrs: false
  })

  // MODEL
  const model = defineModel<number[]>({ default: () => [] })

  // TYPES & INTERFACES
  interface WeekDaysInputProps {
    label?: string
    name?: string
  }

  // PROPS
  const props = defineProps<WeekDaysInputProps>()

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
  .app-input-field {
    padding-bottom: var(--spacing-md);
  }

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
    color: var(--color-text-brand);
    border-color: transparent;
  }

  .week-day-button:hover {
    background: var(--color-bg-hover);
  }
</style>
