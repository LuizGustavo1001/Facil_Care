<template>
  <div
      class="badge flex gap-05 align-center semi-bold-weight width-fit flex-shrink"
      :style="[props.textFontSize, props.spacing]"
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
  interface BadgeProps {
    text?: string
    textFontSize?: BadgeFontSize

    color?: ButtonColor
    spacing?: ButtonPadding

    alignCenter?: boolean
    icon?: string
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<BadgeProps>(), {
    text: "",
    textFontSize: () => BADGE_FONT_SIZE.SMALL,
    spacing: () => BUTTON_PADDING.EXTRA_SMALL,

    alignCenter: true,
    icon: ""
  })

  // COMPUTED PROPERTIES
  const computedBackgroundColor = computed(() => {
    const color = props.color ?? currentScheme.value

    return Object.values(BUTTON_COLOR).includes(color)
        ? `var(--color-bg-${color})`
        : `var(--color-bg-${BUTTON_COLOR.BLUE})`
  })

  const computedTextColor = computed(() => {
    const color = props.color ?? currentScheme.value

    return Object.values(BUTTON_COLOR).includes(color)
       ? `var(--color-text-${color})`
      : `var(--color-text-${BUTTON_COLOR.BLUE})`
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
    font-family: var(--font-mono);

    background: v-bind(computedBackgroundColor);
    color: v-bind(computedTextColor);
  }

</style>
