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
          :key="index"

          :text="option.label"
          :is-selected="model === option.id"
          :style="{ gridColumn: index + 1 }"

          @click="model = option.id"
      />
    </div>
  </div>

</template>

<script setup lang="ts">
  import ToggleButton from "./ToggleButton.vue"
  import { computed } from "vue"

  interface ToggleOption {
    id: string
    label: string
  }

  interface ToggleWrapperProps {
    label: string
    options: ToggleOption[]
  }

  const props = defineProps<ToggleWrapperProps>()

  const model = defineModel<string>()

  const INDICATOR_INSET = 4

  const selectedIndex = computed(() =>
      props.options.findIndex(option => option.id === model.value)
  )

  const groupStyle = computed(() => ({
    gridTemplateColumns: `repeat(${props.options.length}, minmax(0, 1fr))`,
    padding: `${INDICATOR_INSET}px`
  }))

  const indicatorStyle = computed(() => {
    const count = props.options.length

    if (!count || selectedIndex.value < 0) {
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
</script>

<style scoped>
  .toggle-wrapper {
    position: relative;
    display: grid;
    width: fit-content;
    background: var(--color-bg-subtle);
    border-radius: var(--radius-full);
  }

  .selected-item-bg {
    position: absolute;
    background: var(--color-bg-brand-secondary);
    border-radius: var(--radius-full);
    transition:
        transform 250ms cubic-bezier(0.2, 0, 0, 1),
        opacity 150ms ease;
    pointer-events: none;
  }

  .toggle-wrapper :deep(.toggle-button) {
    position: relative;
    z-index: 1;
    width: 100%;
    color: inherit;
  }
</style>