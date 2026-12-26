<template>
  <div
      class="icon-with-bg width-fit relative"
      :data-color="computedColor"
  >
    <app-icon
        :icon="icons['bg-shape']"
        class="absolute icon-bg"
        :size="bgIconSize"
    />

    <app-icon
        :icon="props.icon"
        class="featured-icon"
        :size="featuredIconSize"
    />
  </div>
</template>

<script setup lang="ts">
  /**
   * @file IconWithBackground.vue
   * @author FacilCare Development Team
   *
   * @description
   * Icon component with a vectorized background.
   *
   * @example
   * <icon-with-background
   *    :icon="pages[PAGES.EXPORT_QR_CODE].iconLine"
   *    :color="pages[PAGES.EXPORT_QR_CODE].color"
   *    size="50px"
   *  />
   */

  import { computed } from "vue"

  import { icons } from "../../assets/icons/icons"
  import { ICON_WITH_BG_VARIANT } from "../../constants/components/icons"

  import type { ComponentSize } from "../../types/sysStylish"
  import type { IconWithBgVariant } from "../../types/components/icons"

  import AppIcon from "./AppIcon.vue"

  // TYPES & INTERFACES
  interface Props {
    icon: string,
    size?: ComponentSize
    color?: IconWithBgVariant
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), {
    size: "45px",
    color: ICON_WITH_BG_VARIANT.SUBTLE
  })

  // CONSTANTS
  const bgIconPadding = 32

  // COMPUTED
  // Removes the measurement unit from the icon size
  const formattedSize = computed(() => {
    const stringLength: number = props.size.length
    return props.size.slice(0, stringLength - 2)
  })

  // Dimension measurement unit
  const sizeUnit = computed(() => {
    const stringLength: number = props.size.length
    return props.size.slice(stringLength - 2)
  })

  // Dimensions with the measurement unit concatened
  const featuredIconSize = computed(() => {
    return formattedSize.value + sizeUnit.value as ComponentSize
  })
  const bgIconSize = computed(() => {
    return Number(Number(formattedSize.value) + bgIconPadding) + sizeUnit.value as ComponentSize
  })

  const computedColor = computed<IconWithBgVariant>(() => {
    return Object.values(ICON_WITH_BG_VARIANT).includes(props.color)
        ? props.color
        : ICON_WITH_BG_VARIANT.SUBTLE
  })
</script>

<style scoped>
  .icon-with-bg {
    display: inline-flex;
    justify-content: center;

    width: v-bind(bgIconSize);
    height: v-bind(bgIconSize);
  }

  .icon-bg {
    top: 50%;
    left: 50%;

    transform: translate(-50%, -50%);

    z-index: 0;
  }

  .featured-icon {
    z-index: 0;
  }

  /* VARIANTS */

  /* 1. COLORFUL */
  .icon-with-bg .icon-bg {
    color: var(--color-bg-brand);
  }
  .icon-with-bg .featured-icon {
    color: var(--color-text-brand);
  }

  /* 2. SUBTLE */
  .icon-with-bg[data-color="subtle"] .icon-bg {
    color: var(--color-bg-subtle);
  }
  .icon-with-bg[data-color="subtle"]:hover .icon-bg {
    color: var(--color-bg-hover);
  }
  .icon-with-bg[data-color="subtle"] .featured-icon {
    color: var(--color-text-btn-primary-subtle);
  }
</style>
