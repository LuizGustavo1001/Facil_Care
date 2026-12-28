<template>
  <i
      class="icon-wrapper icon"
      :style="[
          utils.getPaddingStyle(props.padding),
          utils.getBorderRadius(props.borderRadius)
      ]"

      v-html="props.icon"
      :data-variant="computedBgColor"
  />
</template>

<script setup lang="ts">
  /**
   * @file AppIcon.vue
   * @author FacilCare Development Team
   *
   * @description
   * Main icon component. Displays an icon with the selected settings.
   *
   * @example
   *  <app-icon
   *     :icon="icons['logo-fill']"
   *     :size="30px"
   * />
   */

  import { computed } from "vue"

  import type { BorderSize, ComponentSize, PaddingSize } from "../../types/sysStylish"
  import type { IconBgColor } from "../../types/components/icons"

  import { useUtils } from "../../composables/useUtils"

  import { ICON_BG_COLOR } from "../../constants/components/icons"
  import { BORDER_RADIUS, PADDING_SIZE } from "../../constants/sysStylish"

  // COMPOSABLES
  const utils = useUtils()

  interface IconProps {
    icon: string

    size?: ComponentSize
    bgColor?: IconBgColor

    padding?: PaddingSize
    borderRadius?: BorderSize
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<IconProps>(), {
    padding: PADDING_SIZE.NONE,
    size: "20px",
    bgColor: ICON_BG_COLOR.TRANSPARENT,
    borderRadius: BORDER_RADIUS.NONE,
  })

  // Defines the icon and the icon background color set
  const computedBgColor = computed<IconBgColor | string>(() => {
    return Object.values(ICON_BG_COLOR).includes(props.bgColor)
        ? props.bgColor
        : ICON_BG_COLOR.TRANSPARENT
  })
</script>

<style scoped>
  .icon-wrapper {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: fit-content;

    transition: all 0.2s ease;
  }

  .icon-wrapper :deep(svg) {
    width: v-bind(size);
    height: v-bind(size);
    display: block;
  }

  /* VARIANTS */
  .icon-wrapper[data-variant="yellow"] {
    background-color: var(--color-bg-yellow);
    color: var(--color-text-yellow);
  }
  .icon-wrapper[data-variant="red"] {
    background-color: var(--color-bg-red);
    color: var(--color-text-red);
  }
  .icon-wrapper[data-variant="blue"] {
    background-color: var(--color-bg-blue);
    color: var(--color-text-blue);
  }
  .icon-wrapper[data-variant="green"] {
    background-color: var(--color-bg-green);
    color: var(--color-text-green);
  }
  .icon-wrapper[data-variant="orange"] {
    background-color: var(--color-bg-orange);
    color: var(--color-text-orange);
  }
  .icon-wrapper[data-variant="purple"] {
    background-color: var(--color-bg-purple);
    color: var(--color-text-purple);
  }
</style>
