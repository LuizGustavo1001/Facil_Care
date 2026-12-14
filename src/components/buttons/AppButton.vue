<template>
  <component
    :is="buttonServices.getComponentTag(props.tag)"
    :type="isButton ? 'button' : undefined"

    :to="isRouterLink ? to : undefined"
    :href="!isButton ? (to || undefined) : undefined"
    :target="!isButton ? parsedTarget : undefined"
    :rel="buttonServices.getLinkRel(parsedTarget)"

    :style="[utils.getBorderRadius(props.borderRadius), computedFocusShadow]"

    :class="[computedAlignCenter]"
    class="app-button active-border active-border-fcs cursor-pointer"
  >
    <slot name="leftBox" />
    <slot name="middleBox"/>
    <slot name="rightBox"/>
  </component>
</template>

<script setup lang="ts">
  /**
   * @file AppButton.vue
   * @author FacilCare Development Team
   *
   * @slots
   * - **leftBox**: Supose to handle with icons on the most left of
   * the container *(e.g. app-icon component)*
   *
   * - **middleBox**: Supose to be the hero of the button *(e.g. button text title)*
   *
   * - **rightBox**: Supose to handle with icons on the most right
   * of the container *(e.g. app-icon component)*
   *
   * @description
   * Base action button component. Is **not** supose to be instantiated
   */

  import { computed } from "vue"

  import { useButton } from "../../composables/components/useButton"
  import { useUtils } from "../../composables/useUtils"

  import { BORDER_RADIUS } from "../../constants/sysStylish"
  import { BUTTON_TAG } from "../../constants/components/tags"

  import type { AppButtonProps } from "../../interfaces/components/IButton"

  // COMPOSABLES
  const buttonServices = useButton()
  const utils = useUtils()

  const props = withDefaults(defineProps<AppButtonProps>(), {
    tag: BUTTON_TAG.LINK,

    to: '#',
    target: "_self",

    borderRadius: BORDER_RADIUS.FULL,

    alignCenter: false,
    shadowFocus: false
  })

  // COMPUTED PROPERTIES
  const isButton = computed<boolean>(() => buttonServices.isButton(props.tag))
  const isRouterLink = computed<boolean>(() => buttonServices.isRouterLink(props.tag))

  const parsedTarget = computed(() => buttonServices.getTarget(props.target))

  const computedAlignCenter = computed(() => {
    return props.alignCenter
        ? "text-center"
        : "text-left"
  })

  const computedFocusShadow = computed(() => {
    return props.shadowFocus
        ? { boxShadow: `var(--shadow-focus)` }
        : ""
  })
</script>

<style scoped>
  .app-button {
    border: none;
    transition: 0.2s ease-out;
    background: transparent;
  }
</style>
