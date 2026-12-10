<template>
  <div class="number-picker-container flex flex-column align-center gap-05">
    <!-- Number Picker Component -->

    <!-- Label -->
    <p
        v-if="label"
        class="input-label text-muted"
    >
      {{ label }}
    </p>

    <!-- Number Picker Container -->
    <div class="number-picker relative width-fit flex align-center justify-center gap-1" style="flex-wrap: wrap">
      <template
          v-for="(digit, index) in digits"
          :key="index"
      >
        <!-- Decimal Separator -->
        <span
            v-if="index === computedIntegerDigits"
            class="decimal-separator"
        >●
        </span>

        <!-- Digit Picker -->
        <number-digit-picker
            :model-value="digit"
            class="picker"
            :min="DIGIT_MIN"
            :max="maxVisibleNumber[index]"
            :step="DIGIT_STEP"
            :orientation="props.orientation"
            @update:model-value="value => updateDigit(index, value)"
        />
      </template>
    </div>

    <!-- Hidden Input -->
    <input
        type="number"
        tabindex="-1"
        aria-hidden="true"
        :required="required"
        :name="name"
        :min="numericMin"
        :max="numericMax"
        :step="numericStep"
        :value="numericValue"
        class="sr-only-input"
    />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file NumberDigitPicker.vue
   * @author FacilCare Development Team
   *
   * @description
   * Number picker wrapper to select a specific number interval.
   * Includes support to decimal numbers.
   *
   */

  import { computed, ref, watch } from "vue"

  import type { NumberPickerOrientation } from "../../../types/components/inputs"

  import { PICKER_ORIENTATION, DIGIT_MIN, DIGIT_STEP } from "../../../constants/components/inputs"

  import NumberDigitPicker from "./NumberDigitPicker.vue"

  // INTERFACES
  interface NumberPickerProps {
    modelValue: number | string | null

    label?: string
    name?: string
    required?: boolean

    orientation?: NumberPickerOrientation

    maxVisibleNumber?: number[]

    integerDigits?: number
    decimalDigits?: number
  }

  // PROPS DEFAULTS
  const props = withDefaults(defineProps<NumberPickerProps>(), {
    modelValue: undefined,

    name: "",
    required: false,

    orientation: PICKER_ORIENTATION.VERTICAL,

    maxVisibleNumber: () => [9, 9, 9],

    integerDigits: 1,
    decimalDigits: 0,
  })

  // EMITS
  const emit = defineEmits<{
    "update:modelValue": [value: number]
  }>()

  // COMPUTED
  const computedIntegerDigits = computed(() =>
      Math.max(1, Math.trunc(props.integerDigits))
  )
  const computedDecimalDigits = computed(() =>
      Math.max(0, Math.trunc(props.decimalDigits))
  )

  const computedTotalDigits = computed(() =>
      computedIntegerDigits.value + computedDecimalDigits.value
  )

  const decimalFactor = computed(() =>
      Math.pow(10, computedDecimalDigits.value)
  )

  const numericMin = computed(() => DIGIT_MIN)

  const numericMax = computed(() => {
    const maxScaled = Math.pow(10, computedTotalDigits.value) - 1
    return maxScaled / decimalFactor.value
  })

  const numericStep = computed(() => {
    return DIGIT_STEP / decimalFactor.value

  })

  // Split the number digits based on the integerDigits value
  const digits = computed<number[]>(() => {
    const scaledValue = Math.round(numericValue.value * decimalFactor.value)

    return String(scaledValue)
        .padStart(computedTotalDigits.value, "0")
        .slice(-computedTotalDigits.value)
        .split("")
        .map(Number)
  })

  const numericValue = computed(() => internalValue.value)

  // STATES
  const internalValue = ref(numericMin.value)

  // FUNCTIONS
  function updateDigit(index: number, newDigit: number) {
    const currentDigit = digits.value[index] ?? 0

    // Decimal case of the number
    const positionWeight = Math.pow(10, computedTotalDigits.value - index - 1)

    // Number without decimal cases
    const currentScaledValue = Math.round(numericValue.value * decimalFactor.value)

    // Updates the current digit value
    const newScaledValue = currentScaledValue + (newDigit - currentDigit) * positionWeight
    const newValue = Number((newScaledValue / decimalFactor.value).toFixed(computedDecimalDigits.value))

    // avoid invalid number (bellow min)
    const safeValue = Math.max(numericMin.value, Math.min(numericMax.value, newValue))

    // Updates the internal value
    internalValue.value = safeValue
    emit("update:modelValue", safeValue)
  }

  // WATCHERS
  watch(() => props.modelValue, (val) => {
        const value = Number(val)

        if(val === "" || val == null || Number.isNaN(value)) {
          internalValue.value = numericMin.value
          return
        }

        internalValue.value = Math.max(numericMin.value, Math.min(numericMax.value, value))
      },
      { immediate: true }
  )
</script>

<style scoped>
  .sr-only-input {
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
  }

  .decimal-separator {
    align-self: flex-end;
  }
</style>
