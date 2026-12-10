<template>
  <div
      class="number-input relative overflow-hidden"
      :class="{ dragging }"
      role="spinbutton"
      tabindex="0"
      :aria-valuemin="props.min"
      :aria-valuemax="props.max"
      :aria-valuenow="numericValue"
      :aria-valuetext="String(numericValue)"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @wheel.prevent="onWheel"
      @keydown="onKeyDown"
  >
    <!-- Visual Selector -->
    <div
        v-for="item in visibleNumbers"
        :key="item.offset"
        class="picker-item medium-weight flex align-center justify-center absolute flex-grow-1 width-full"
        :class="{
              selected: item.offset === 0 && Math.abs(remainder) < ITEM_STEP / 2,
              hidden: !item.visible
            }"
        :style="{
              transform: `translate${componentAxisConfig.axisLabel}(${item.offset * ITEM_STEP + remainder}px)`
            }"
    >
      {{ item.value }}
    </div>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file NumberDigitPicker.vue
   * @author FacilCare Development Team
   *
   * @description
   * Number picker digit to select a specific number.
   *
   * @example
   * <number-digit-picker
   *    :model-value="digit"
   *    class="picker"
   *    :min="DIGIT_MIN"
   *    :max="maxVisibleNumber[index]"
   *    :step="DIGIT_STEP"
   *    :orientation="props.orientation"
   *    !@update:model-value="value => updateDigit(index, value)"
   * />
   */

  import { computed, ref, watch } from "vue"

  import {PICKER_ORIENTATION, ITEM_HEIGHT, ITEM_STEP, DIGIT_MIN, DIGIT_STEP} from "../../../constants/components/inputs"
  import type { NumberPickerOrientation } from "../../../types/components/inputs"

  const emit = defineEmits<{
    "update:modelValue": [value: number]
  }>()

  // INTERFACES
  interface NumberDigitPickerProps {
    modelValue: number

    min: number
    max: number
    step: number

    orientation?: NumberPickerOrientation
  }

  // PROPS DEFAULTS
  const props = withDefaults(defineProps<NumberDigitPickerProps>(), {
    modelValue: undefined,
    orientation: "vertical"
  })

  // STATES
  const dragging = ref(false)
  const dragOffset = ref(0)
  const startAxis = ref(0)
  const internalValue = ref(props.min)

  // COMPUTED
  const numericValue = computed(() => internalValue.value)
  const isHorizontal = computed(() => props.orientation === PICKER_ORIENTATION.HORIZONTAL)

  const componentAxisConfig = computed(() => {
    if(isHorizontal.value) {
      return {
        axisLabel: "X",
        viewportHeight: ITEM_HEIGHT * 1.5,
        viewportWidth: ITEM_HEIGHT * 2
      }
    }

    // VERTICAL
    return {
      axisLabel: "Y",
      viewportHeight: ITEM_HEIGHT * 2,
      viewportWidth: ITEM_HEIGHT * 1.5
    }
  })

  const itemHeightStyle = computed(() => `${ITEM_HEIGHT}px`)
  const viewportHeightStyle = computed(() => `${componentAxisConfig.value.viewportHeight}px`)
  const viewportWidthStyle = computed(() => `${componentAxisConfig.value.viewportWidth}px`)

  // current display number
  const currentIndex = computed(() =>
      Math.round((numericValue.value - props.min) / props.step)
  )

  // Max value that a number pick is supose to have
  const maxIndex = computed(() =>
      Math.max(0, Math.floor((props.max - props.min) / props.step))
  )

  const displayIndex = computed(() => {
    const steps = Math.trunc(dragOffset.value / ITEM_STEP)
    return Math.max(0, Math.min(maxIndex.value, currentIndex.value - steps))
  })

  const remainder = computed(() => {
    const steps = Math.trunc(dragOffset.value / ITEM_STEP)
    const offset = dragOffset.value - (steps * ITEM_STEP)

    const isAtMin = displayIndex.value === 0 && dragOffset.value > 0
    const isAtMax = displayIndex.value === maxIndex.value && dragOffset.value < 0

    return isAtMin || isAtMax
        ? 0
        : offset
  })

  const visibleNumbers = computed(() =>
      [-2, -1, 0, 1, 2].map(offset => {
        const index = displayIndex.value + offset

        return {
          offset,
          value: formatValue(props.min + index * props.step),
          visible: (index >= 0) && (index <= maxIndex.value)
        }
      })
  )

  // FUNCTIONS
  function formatValue(val: number): number {
    return Number(val.toFixed(8))
  }


  function updateValue(value: number) {
    const safeValue = Math.max(props.min, Math.min(props.max, value))
    const formattedValue = formatValue(safeValue)

    internalValue.value = formattedValue
    emit("update:modelValue", formattedValue)
  }

  function selectIndex(index: number) {
    const safeIndex = Math.max(0, Math.min(maxIndex.value, index))
    updateValue(props.min + safeIndex * props.step)
  }

  const getClientAxis = (event: PointerEvent): number => {
    return isHorizontal.value
        ? event.clientX
        : event.clientY
  }

  const getDeltaAxis = (event: WheelEvent): number => {
    return isHorizontal.value
        ? event.deltaX
        : event.deltaY
  }

  // EVENTS HANDLERS
  function onPointerDown(event: PointerEvent) {
    if(event.button !== 0) return

    dragging.value = true
    startAxis.value = getClientAxis(event)
    dragOffset.value = 0

    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent) {
    if(!dragging.value) return
    dragOffset.value = getClientAxis(event) - startAxis.value
  }

  function onPointerUp() {
    if(!dragging.value) return

    const steps = Math.round(dragOffset.value / ITEM_STEP)
    selectIndex(currentIndex.value - steps)

    dragging.value = false
    dragOffset.value = 0
  }

  function onPointerCancel() {
    dragging.value = false
    dragOffset.value = 0
  }

  function onWheel(event: WheelEvent) {
    const delta = getDeltaAxis(event)
    if(delta === 0) return

    selectIndex(currentIndex.value + (delta > 0 ? 1 : -1))
  }

  function onKeyDown(event: KeyboardEvent) {
    const decrementKey = isHorizontal.value  ? "ArrowLeft" : "ArrowUp"
    const incrementKey = isHorizontal.value  ? "ArrowRight" : "ArrowDown"

    event.preventDefault()

    switch(event.key) {
      case decrementKey:
        selectIndex(currentIndex.value - 1)
            break
      case incrementKey:
        selectIndex(currentIndex.value + 1)
            break
      case "Home":
        selectIndex(0)
            break
      case "End":
        selectIndex(maxIndex.value)
    }
  }

  watch(
      () => props.modelValue, (value) => {
        internalValue.value = value
        dragOffset.value = 0
      },
      { immediate: true }
  )
</script>

<style scoped>
  .number-input {
    border: 1px solid var(--color-border-default-subtle);
    box-shadow: var(--shadow-surrouding);

    background: var(--color-bg-subtle);
    height: v-bind(viewportHeightStyle);
    min-width: v-bind(viewportWidthStyle);

    cursor: grab;
    touch-action: none;
    user-select: none;
  }
  .number-input:after {
    content: "";
    position: absolute;
    inset: 0;

    background: linear-gradient(
        to bottom,
        var(--color-bg-subtle) 0%,
        transparent 32%,
        transparent 68%,
        var(--color-bg-subtle) 100%
    );

    pointer-events: none;
    user-select: none;
  }

  .number-input,
  .number-input:after {
    border-radius: var(--radius-sm);
  }

  .number-input.dragging {
    cursor: grabbing;
  }

  .picker-item {
    top: 50%;
    margin-top: calc(v-bind(itemHeightStyle) * -0.5);
    height: v-bind(itemHeightStyle);

    font-size: var(--font-body-lg);
    color: var(--color-text-primary-muted);

    transition: all 180ms ease;
    pointer-events: none;
  }
  .picker-item.selected {
    font-size: 1.75em;
    color: var(--color-text-primary);
  }

  .number-input.dragging .picker-item {
    transition: font-size 150ms cubic-bezier(.78,.05,.42,1.02);
  }

  .picker-item.hidden {
    visibility: hidden;
  }
</style>
