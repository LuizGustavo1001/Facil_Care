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
    <div class="number-picker relative width-fit">
      <div
          class="number-input relative overflow-hidden"
          :class="{ dragging }"
          role="spinbutton"
          tabindex="0"
          :aria-label="label"
          :aria-valuemin="numericMin"
          :aria-valuemax="numericMax"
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
            v-for="item in visibleItems"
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
    </div>
  </div>
</template>

<style scoped>
  .number-picker  {
    padding: var(--spacing-sm) var(--spacing-md);

    background: var(--color-bg-subtle);
    border: 1px solid var(--color-border-default-subtle);
    box-shadow: var(--shadow-surrouding);
  }
  .number-picker:after {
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

  .number-picker,
  .number-picker:after {
    border-radius: var(--radius-md);
  }

  .number-input {
    height: v-bind(viewportHeightStyle);
    min-width: v-bind(viewportWidthStyle);

    cursor: grab;
    touch-action: none;
    user-select: none;
  }

  .number-input.dragging {
    cursor: grabbing;
  }

  .picker-item {
    top: 50%;
    margin-top: calc(v-bind(itemHeightStyle) * -0.5);
    height: v-bind(itemHeightStyle);

    font-size: var(--font-body-md);
    color: var(--color-text-primary-muted);

    transition: all 180ms ease;
    pointer-events: none;
  }
  .picker-item.selected {
    font-size: var(--font-heading-1);
    color: var(--color-text-primary);
  }

  .number-input.dragging .picker-item {
    transition: font-size 150ms cubic-bezier(.78,.05,.42,1.02);
  }

  .picker-item.hidden {
    visibility: hidden;
  }

  .sr-only-input {
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
  }
</style>

<script setup lang="ts">
  import { computed, ref, watch } from "vue"

  // CONSTANTS
  const ITEM_HEIGHT = 48
  const ITEM_STEP = 38
  const PICKER_ORIENTATION = {
    HORIZONTAL: "horizontal",
    VERTICAL: "vertical"
  }

  // TYPES
  type NumberPickerOrientation = typeof PICKER_ORIENTATION[keyof typeof PICKER_ORIENTATION]

  // INTERFACES
  interface VerticalNumberInputProps {
    modelValue: number | string | null
    min?: number | string
    max?: number | string
    step?: number | string
    label?: string
    name?: string
    required?: boolean

    orientation?: NumberPickerOrientation
  }

  // PROPS DEFAULTS
  const props = withDefaults(defineProps<VerticalNumberInputProps>(), {
    modelValue: undefined,
    min: 0,
    max: 100,
    step: 1,
    name: "",
    required: false,

    orientation: "vertical"
  })

  const componentAxisConfig = computed(() => {
    if(props.orientation === PICKER_ORIENTATION.HORIZONTAL) {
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

  // EMITS
  const emit = defineEmits<{
    "update:modelValue": [value: number]
  }>()

  // NORMALIZED NUMERIC PROPS
  const numericMin = computed(() => Number(props.min) || 0)
  const numericMax = computed(() => {
    const val = Number(props.max)
    return Number.isNaN(val) ? 100 : val
  })

  const numericStep = computed(() => {
    const val = Number(props.step)
    return val > 0 ? val : 1
  })

  const numericValue = computed(() => internalValue.value)

  // STATES
  const dragging = ref(false)
  const dragOffset = ref(0)
  const startAxis = ref(0)
  const internalValue = ref(numericMin.value)

  // COMPUTED
  const itemHeightStyle = computed(() => `${ITEM_HEIGHT}px`)
  const viewportHeightStyle = computed(() => `${componentAxisConfig.value.viewportHeight}px`)
  const viewportWidthStyle = computed(() => `${componentAxisConfig.value.viewportWidth}px`)

  const maxIndex = computed(() =>
      Math.max(0, Math.floor((numericMax.value - numericMin.value) / numericStep.value))
  )

  const currentIndex = computed(() =>
      Math.round((numericValue.value - numericMin.value) / numericStep.value)
  )

  const displayIndex = computed(() => {
    const steps = Math.trunc(dragOffset.value / ITEM_STEP)
    return Math.max(0, Math.min(maxIndex.value, currentIndex.value - steps))
  })

  const remainder = computed(() => {
    const steps = Math.trunc(dragOffset.value / ITEM_STEP)
    const offset = dragOffset.value - steps * ITEM_STEP

    const isAtMin = displayIndex.value === 0 && dragOffset.value > 0
    const isAtMax = displayIndex.value === maxIndex.value && dragOffset.value < 0

    return isAtMin || isAtMax
        ? 0
        : offset
  })

  const visibleItems = computed(() =>
      [-2, -1, 0, 1, 2].map(offset => {
        const index = displayIndex.value + offset

        return {
          offset,
          value: formatValue(numericMin.value + index * numericStep.value),
          visible: index >= 0 && index <= maxIndex.value
        }
      })
  )

  // FUNCTIONS
  const getClientAxis = (event: PointerEvent): number => {
    return props.orientation === PICKER_ORIENTATION.HORIZONTAL
        ? event.clientX
        : event.clientY
  }

  const getDeltaAxis = (event: WheelEvent): number => {
    return props.orientation === PICKER_ORIENTATION.HORIZONTAL
        ? event.deltaX
        : event.deltaY
  }

  function updateValue(value: number) {
    const safeValue = Math.max(
        numericMin.value,
        Math.min(numericMax.value, value)
    )

    const formattedValue = formatValue(safeValue)

    internalValue.value = formattedValue

    emit("update:modelValue", formattedValue)
  }

  function formatValue(val: number): number {
    return Number(val.toFixed(8))
  }

  function selectIndex(index: number) {
    const safeIndex = Math.max(0, Math.min(maxIndex.value, index))
    updateValue(numericMin.value + safeIndex * numericStep.value)
  }

  // EVENTS FUNCTIONS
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
    selectIndex(currentIndex.value + (getDeltaAxis(event) > 0 ? 1 : -1))
  }

  function onKeyDown(event: KeyboardEvent) {
    if(event.key === "ArrowUp") {
      event.preventDefault()
      selectIndex(currentIndex.value - 1)
    }

    if(event.key === "ArrowDown") {
      event.preventDefault()
      selectIndex(currentIndex.value + 1)
    }
  }

  watch(
      () => props.modelValue,
      (val) => {
        const value = Number(val)

        internalValue.value =
            val === "" || val == null || Number.isNaN(value)
                ? numericMin.value
                : value
      },
      { immediate: true }
  )
</script>