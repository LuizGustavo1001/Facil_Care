<template>
  <component
    :is="BUTTON_TAG.BUTTON"
    :data-variant="variantClass"
    :data-active="props.isActive"

    class="chips flex gap-03 align-center cursor-pointer medium-weight flex-shrink"
    :style="[props.padding]"
  >
    <app-icon
        v-if="props.icon"
        :icon="props.icon"
        size="15px"
    />

    <span class="flex-grow-1">
      {{ props.label }}
    </span>
  </component>
</template>

<script setup lang="ts">
  /**
   * @file AppChips.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable chips component.
   *
   * @example
   * <app-chips
   *    label="Chips Text here..."
   *    :variant="CHIPS_VARIANT.SUBTLE"
   *    :padding="BUTTON_PADDING.EXTRA_SMALL"
   *    :isActive="true"
   * />
   */

  import { computed } from "vue"

  import type { ButtonPadding } from "../../types/components/buttons"
  import type { ChipsVariant } from "../../types/components/elements"

  import { CHIPS_VARIANT } from "../../constants/components/elements"
  import { BUTTON_PADDING } from "../../constants/components/buttons"
  import { BUTTON_TAG } from "../../constants/components/tags"

  import AppIcon from "../icons/AppIcon.vue"

  // TYPES & INTERFACES
  interface ChipsProps {
    icon?: string
    label: string

    variant?: ChipsVariant
    padding?: ButtonPadding

    isActive: boolean
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<ChipsProps>(), {
    padding: () => BUTTON_PADDING.SMALL,
    variant: CHIPS_VARIANT.SUBTLE,
    isActive: false
  })

  // COMPUTED PROPERTIES
  const variantClass = computed<ChipsVariant>(() => {
    return Object.values(CHIPS_VARIANT).includes(props.variant)
        ? props.variant
        : CHIPS_VARIANT.SUBTLE
  })
</script>

<style scoped>
  .chips {
    text-wrap: nowrap;

    font-size: var(--font-body-sm);
    border-radius: var(--radius-xs);
    border: none;

    color: var(--color-text-primary);

    transition: all 0.2s ease;
  }

  /* VARIANTS */
  /* 1. wBorder */
  .chips[data-variant="wBorder"] {
    background: transparent;
    border: 1px solid var(--color-border-default);
    color: var(--color-text-primary-muted);
  }
  .chips[data-variant="wBorder"]:hover,
  .chips[data-variant="wBorder"]:focus {
    background: var(--color-bg-hover);
    border-color: transparent;
  }
  .chips[data-variant="wBorder"][data-active=true] {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand);
    border-color: transparent;
  }

  /* 2. Transparent */
  .chips[data-variant="transparent"] {
    background: transparent;
  }
  .chips[data-variant="transparent"]:hover,
  .chips[data-variant="transparent"]:focus {
    background: var(--color-bg-subtle);
  }
  .chips[data-variant="transparent"][data-active=true] {
    background: var(--color-bg-hover);
  }

  /* 3. Subtle */
  .chips[data-variant="subtle"] {
    background: var(--color-bg-subtle);
  }
  .chips[data-variant="subtle"]:hover,
  .chips[data-variant="subtle"]:focus {
    background: var(--color-bg-primary);
  }
  .chips[data-variant="subtle"][data-active=true] {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand);
  }

  /* 4. Primary */
  .chips[data-variant="primary"] {
    background: var(--color-bg-primary);
  }
  .chips[data-variant="primary"]:hover,
  .chips[data-variant="primary"]:focus {
    background: var(--color-bg-subtle);
  }
  .chips[data-variant="primary"][data-active=true] {
    background: var(--color-bg-hover);
  }

  /* 5. Brand */
  .chips[data-variant="brand"] {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand-subtle);
  }
  .chips[data-variant="brand"]:hover,
  .chips[data-variant="brand"]:focus {
    background: var(--color-bg-brand);
  }
  .chips[data-variant="brand"][data-active=true] {
    background: var(--color-bg-brand-hover);
  }
</style>
