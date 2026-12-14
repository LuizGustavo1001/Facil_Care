<template>
  <div
      class="badge flex gap-05 align-center semi-bold-weight width-fit flex-shrink"
      :style="[props.textFontSize, props.spacing]"

      :data-color="computedColor"
  >
    <app-icon
        v-if="props.icon"
        :icon="props.icon"
        class="flex-shrink"
        size="20px"
    />

    <p class="flex-grow-1 medium-weight" :class="computedAlignCenter">{{ props.text }}</p>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file AppBadge.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable badge component.
   *
   * @example
   * <app-badge
   *    text="Badge Text here..."
   *    :color="BUTTON_COLOR.GREEN"
   *    :spacing="BUTTON_PADDING.EXTRA_SMALL"
   * />
   */

  import { computed } from "vue"
  import { currentScheme } from "../../composables/useColorScheme"

  import { BUTTON_COLOR, BUTTON_PADDING } from "../../constants/components/buttons"
  import { BADGE_FONT_SIZE } from "../../constants/components/elements"

  import type { BadgeFontSize } from "../../types/components/elements"
  import type { ButtonColor, ButtonPadding } from "../../types/components/buttons"

  import AppIcon from "../icons/AppIcon.vue"

  // TYPES & INTERFACES
  interface Props {
    text?: string
    textFontSize?: BadgeFontSize

    color?: ButtonColor
    spacing?: ButtonPadding

    alignCenter?: boolean
    icon?: string
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), {
    text: "",
    textFontSize: () => BADGE_FONT_SIZE.SMALL,
    spacing: () => BUTTON_PADDING.EXTRA_SMALL,

    alignCenter: true,
    icon: ""
  })

  // COMPUTED PROPERTIES
  const computedColor = computed(() => {
    const color = props.color ?? currentScheme.value

    return Object.values(BUTTON_COLOR).includes(color)
        ? color
        : BUTTON_COLOR.BLUE
  })

  const computedAlignCenter = computed(() => {
    return props.alignCenter
        ? "text-center"
        : ""
  })
</script>


<style scoped>
  .badge {
    border-radius: var(--radius-lg);
    font-size: var(--font-caption);
    font-family: var(--font-secondary);

  }

  /* VARIANTS */

  /* 1. Blue */
  .badge[data-color="blue"] {
    background: var(--color-bg-blue);
    color: var(--color-text-blue);
  }
  /* 2. Red */
  .badge[data-color="red"] {
    background: var(--color-bg-red);
    color: var(--color-text-red);
  }
  /* 3. Green */
  .badge[data-color="green"] {
    background: var(--color-bg-green);
    color: var(--color-text-green);
  }
  /* 4. Yellow */
  .badge[data-color="yellow"] {
    background: var(--color-bg-yellow);
    color: var(--color-text-yellow);
  }
  /* 5. Purple */
  .badge[data-color="purple"] {
    background: var(--color-bg-purple);
    color: var(--color-text-purple);
  }
  /* 6. Orange */
  .badge[data-color="orange"] {
    background: var(--color-bg-orange);
    color: var(--color-text-orange);
  }
</style>
