<template>
  <component
      :is="buttonServices.getComponentTag(props.tag)"
      :type="isButton ? 'button' : undefined"

      :to="isRouterLink ? to : undefined"
      :href="!isButton ? (to || undefined) : undefined"
      :target="!isButton ? parsedTarget : undefined"
      :rel="buttonServices.getLinkRel(parsedTarget)"

      class="featured-item flex flex-column gap-03 align-center cursor-pointer active-border active-border-fcs width-fit"
  >
    <icon-with-background
        :icon="props.icon"
        :size="props.iconSize"
    />

    <span class="btn-text-title medium-weight text-center text">
      {{ label }}
    </span>
  </component>
</template>

<script setup lang="ts">
  /**
   * @file FeaturedButton.vue
   * @author FacilCare Development Team
   *
   * @description
   * A reusable and customizable featured button component.
   * Acts just like a regular button, but in other shape.
   *
   * @example
   * <featured-button
   *    tag="button"
   *    :icon="icons[logo-fill]"
   *    label="Featured item label"
   * />
   */

  import { computed } from "vue"

  import { iconFill } from "../../assets/icons/iconFill"

  import { BUTTON_TAG } from "../../constants/components/tags"

  import type { ButtonTag } from "../../types/components/buttons"
  import type { ComponentSize } from "../../types/sysStylish"

  import { useButton } from "../../composables/components/useButton"

  import IconWithBackground from "../icons/IconWithBackground.vue"

  // COMPOSABLES
  const buttonServices = useButton()

  // TYPES & INTERFACES
  interface Props {
    tag?: ButtonTag
    icon: string
    label: string
    target?: string
    to?: string
    iconSize?: ComponentSize
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<Props>(), {
    tag: BUTTON_TAG.ROUTER,
    icon: iconFill["heart-pulse"],
    label: "",
    target: "_self",
    iconSize: "27px",
    to: '#'
  })

  // COMPUTED PROPERTIES
  const isButton = computed<boolean>(() => props.tag === BUTTON_TAG.BUTTON)
  const isRouterLink = computed<boolean>(() => props.tag === BUTTON_TAG.ROUTER)
  const parsedTarget = computed<string>(() => buttonServices.getTarget(props.target))
</script>

<style scoped>
  .featured-item {
    transition: all 0.2s ease;
    color: inherit;

    border-radius: var(--radius-sm);
  }

  .featured-item .btn-text-title {
    font-size: var(--font-label-sm);
  }
</style>
