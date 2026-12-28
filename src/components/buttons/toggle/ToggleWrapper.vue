<template>
  <div class="toggle-group flex flex-column gap-05">
    <p
        v-if="label"
        class="input-label text-muted"
    >
      {{ label }}
    </p>

    <div
        class="toggle-wrapper width-fit relative"
        :style="groupStyle"
    >

      <!-- Selected Background -->
      <div
          class="selected-item-bg absolute"
          :style="indicatorStyle"
      />

      <!-- Options -->
      <toggle-button
          v-for="(option, index) in props.options"
          :key="option.id ?? index"

          :text="getFormattedOptionLabel(option)"
          :is-selected="selectedValue === getOptionValue(option)"
          :style="{ gridColumn: index + 1 }"

          @click="model = getOptionValue(option)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, watch } from "vue"

  import type { ToggleWrapperProps } from "../../../interfaces/components/IInput"
  import { useUtils } from "../../../composables/useUtils"
  import type { FormOption } from "../../../interfaces/components/IForm"

  import ToggleButton from "./ToggleButton.vue"

  // COMPOSABLES
  const utils = useUtils()

  // PROPS
  const props = defineProps<ToggleWrapperProps>()

  // MODEL
  const model = defineModel<string>()

  // CONSTANTS
  const INDICATOR_INSET = 4

  // COMPUTED
  const selectedValue = computed(() => {
    return model.value || (
        props.options.length
            ? getOptionValue(props.options[0])
            : ""
    )
  })

  const selectedIndex = computed(() => props.options.findIndex(option => getOptionValue(option) === selectedValue.value))

  const groupStyle = computed(() => ({
    gridTemplateColumns: `repeat(${props.options.length}, minmax(0, 1fr))`,
    padding: `${INDICATOR_INSET}px`
  }))

  const indicatorStyle = computed(() => {
    const count = props.options.length

    if(!count || selectedIndex.value < 0) {
      return { opacity: 0 }
    }

    return {
      width: `calc((100% - ${INDICATOR_INSET * 2}px) / ${count})`,
      left: `${INDICATOR_INSET}px`,
      top: `${INDICATOR_INSET}px`,
      bottom: `${INDICATOR_INSET}px`,
      transform: `translateX(${selectedIndex.value * 100}%)`,
      opacity: 1
    }
  })

  // FUNCTIONS
  const getOptionValue = (option: FormOption): string => {
    return (option.value ?? option.id) as string
  }

  const getFormattedOptionLabel = (option: FormOption) => {
    const translated = utils.getTranslate(option.label as string)

    return translated
        ? translated
        : option.label
  }

  // WATCHERS
  watch(() => props.options, (options) => {
      if(!model.value && options.length) {
        model.value = getOptionValue(options[0])
      }
    },
    { immediate: true }
  )
</script>

<style scoped>
  .toggle-wrapper {
    position: relative;
    display: grid;
    width: max-content;
    max-width: 100%;

    background: var(--color-bg-subtle);
    border-radius: var(--radius-full);
  }

  .selected-item-bg {
    position: absolute;

    background: var(--color-bg-brand);
    border: 1px solid var(--color-border-brand);
    border-radius: var(--radius-full);

    pointer-events: none;

    transition:
        transform 250ms cubic-bezier(0.2, 0, 0, 1),
        opacity 150ms ease;
  }

  .toggle-wrapper :deep(.toggle-button) {
    position: relative;
    z-index: 1;
    width: 100%;
  }
</style>