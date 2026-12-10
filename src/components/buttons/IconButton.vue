<template>
  <app-button
      v-bind="baseProps"
      :data-variant="buttonServices.getVariantClass(props.variant)"
      class="icon-btn"
      :style="[utils.getPaddingStyle(props.padding)]"
  >
    <template #leftBox>
      <app-icon
          :icon="props.icon"
          :size="props.iconSize"
      />
    </template>
  </app-button>
</template>

<script setup lang="ts">
  /**
   * @file IconButton.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable button with just an icon component.
   *
   * @example
   * <IconButton
   *   tag="button"
   *   variant="subtle"
   *   :icon="icons.logo"
   *   icon-size="30px"
   * />
   */

  import { computed } from "vue"
  import { icons } from "../../assets/icons/icons"

  import { ICON_BTN_VARIANT } from "../../constants/components/buttons"
  import { BORDER_RADIUS, PADDING_SIZE } from "../../constants/sysStylish"

  import { useButton } from "../../composables/components/useButton"
  import { useUtils } from "../../composables/useUtils"

  import type { AppButtonProps, IconButtonProps } from "../../interfaces/components/IButton"

  import AppIcon from "../icons/AppIcon.vue"
  import AppButton from "./AppButton.vue"

  // COMPOSABLES
  const utils = useUtils()
  const buttonServices = useButton()

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    tag: props.tag,

    to: props.to,
    target: props.target,

    padding: props.padding,
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<IconButtonProps>(), {
    tag: "button",
    variant: ICON_BTN_VARIANT.BRAND,
    borderRadius: BORDER_RADIUS.SMALL,

    icon: icons["logo-fill"],
    iconSize: "25px",

    padding: PADDING_SIZE.EXTRA_SMALL_1
  })
</script>

<style scoped>
  .icon-btn {
    display: inline-flex;

    border: none;

    cursor: pointer;
    transition: 0.2s ease-out;
  }
  .icon-btn:active {
    transform: scale(0.9);
  }

  /* VARIANTS */
  /* 1. Brand */
  .icon-btn[data-variant="brand"] {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand);
  }
  .icon-btn[data-variant="brand"]:hover {
    background: var(--color-bg-brand-hover);
  }

  /* 2. Transparent */
  .icon-btn[data-variant="transparent"] {
    background: transparent;
    color: var(--color-text-primary-muted);
  }
  .icon-btn[data-variant="transparent"]:hover {
    background: var(--color-bg-subtle);
  }

  /* 3. Transparent Border */
  .icon-btn[data-variant="border"] {
    background: transparent;
    color: var(--color-text-primary-muted);
    border: 2px solid var(--color-border-default);
  }
  .icon-btn[data-variant="border"]:hover {
    background: var(--color-bg-hover);
  }

  /* 4. Background Color */
  .icon-btn[data-variant="wBorder"] {
    background: var(--color-bg-primary);
    color: var(--color-text-primary-muted);
  }
  .icon-btn[data-variant="wBorder"]:hover {
    background: var(--color-bg-hover);
  }

  /* 5. Subtle */
  .icon-btn[data-variant="subtle"] {
    background: var(--color-bg-subtle);
    color: var(--color-text-primary-muted);

    border: 2px solid transparent;
  }
  .icon-btn[data-variant="subtle"]:hover {
    border-color: var(--color-border-default);
  }

  /* 6. Destructive */
  .icon-btn[data-variant="destructive"] {
    background: var(--color-bg-red);
    color: var(--color-text-red);
  }
  .icon-btn[data-variant="destructive"]:hover {
    background: var(--color-bg-red-hover);
  }
</style>