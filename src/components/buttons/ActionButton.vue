<template>
  <component
    :is="buttonServices.getComponentTag(props.tag)"
    :type="isButton ? 'button' : undefined"
    :to="isRouterLink ? to : undefined"
    :href="!isButton ? (to || undefined) : undefined"
    :target="!isButton ? parsedTarget : undefined"
    :rel="!isButton && parsedTarget === '_blank' ? 'noopener noreferrer' : undefined"
    :class="[variantClass]"
    :style="[
        props.padding,
        utils.getBorderRadius(props.borderRadius),
        shadowFocus ? 'box-shadow: var(--shadow-focus)' : ''
    ]"
    class="action-btn flex justify-between align-center gap-03 active-border cursor-pointer"
  >
    <span class="flex align-center gap-05 width-full">
      <Icon
          v-if="leftIcon"
          :icon="leftIcon"
          :size="leftIconSize"
          class="left-icon"
      />

      <span class="btn-content flex flex-column flex-grow-1 gap-03">
        <span
            v-if="title || $slots.title"
            class="btn-content-title truncate-multi width-full medium-weight"
            :style="titleFontsize"
        >
          <slot name="title">{{ title }}</slot>
        </span>

        <span
            v-if="description || $slots.description"
            class="btn-content-description flex flex-column text-muted normal-weight"
            :style="descriptionFontsize"
        >
          <slot name="description">{{ description }}</slot>
        </span>
      </span>
    </span>

    <Icon
        v-if="rightIcon"
        :icon="rightIcon"
        :size="rightIconSize"
        class="right-icon"
    />
  </component>
</template>

<style scoped>
  .action-btn {
    text-align: v-bind(textAlign);

    border: none;
    transition: 0.2s ease-out;
  }

  /* VARIANTS */
  /* 1. Transparent */
  .action-btn.transparent {
    background: transparent;
    color: var(--color-text-btn-primary);
  }
  .action-btn.transparent:hover {
    background: var(--color-bg-hover);
  }

  .action-btn.transparent .left-icon {
    color: var(--color-text-btn-primary-subtle);
  }

  /* 2. Subtle */
  .action-btn.subtle {
    border: 1px solid transparent;
    background: var(--color-bg-subtle);
    color: var(--color-text-btn-primary);
  }
  .action-btn.subtle:hover {
    background: var(--color-bg-hover);
  }

  .action-btn.subtle .left-icon {
    color: var(--color-text-btn-primary-subtle);
  }

  /* 3. Destructive */
  .action-btn.destructive {
    color: var(--color-text-red);
    background: var(--color-bg-red);
  }
  .action-btn.destructive:hover {
    background: var(--color-bg-red-hover);
  }
  .action-btn.destructive .btn-content-description {
    color: var(--red-500);
  }

  /* 4. Brand */
  .action-btn.brand {
    background: var(--color-bg-brand);
    color: var(--color-text-btn-brand);
  }
  .action-btn.brand:hover {
    background: var(--color-bg-brand-hover);
  }

  .action-btn.brand .btn-content-description {
    color: var(--color-text-inverse-muted);
  }

  /* 5. Primary */
  .action-btn.primary {
    background: var(--color-bg-primary);
    color: var(--color-text-btn-primary);
  }
  .action-btn.primary:hover {
    background: var(--color-bg-hover);
  }

  .action-btn.primary .left-icon {
    color: var(--color-text-btn-primary-subtle);
  }
</style>

<script setup lang="ts">
  import { computed } from "vue"

  import type { ActionBtnVariant, ButtonFontSize, ButtonPadding, ButtonTag } from "../../types/components/buttons"
  import type { BorderSize, ComponentSize } from "../../types/sysStyling"

  import {
    ACTION_BUTTON_VARIANTS,
    BUTTON_FONT_SIZE,
    BUTTON_PADDING,
    BUTTON_TAGS
  } from "../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../constants/sysStyling"

  import { useButtons } from "../../composables/components/useButtons"
  import { useUtils } from "../../composables/useUtils"

  import Icon from "../icons/Icon.vue"

  // COMPOSABLES
  const utils = useUtils()
  const buttonServices = useButtons()

  // TYPES & INTERFACES
  export interface ActionButtonProps {
    tag?: ButtonTag
    variant?: ActionBtnVariant

    leftIcon?: string | null
    leftIconSize?: ComponentSize

    rightIcon?: string | null
    rightIconSize?: ComponentSize

    to?: string
    target?: string

    padding?: ButtonPadding
    borderRadius?: BorderSize
    alignCenter?: boolean
    shadowFocus?: boolean

    titleFontsize?: ButtonFontSize
    descriptionFontsize?: ButtonFontSize

    title?: string | null
    description?: string | null
  }

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<ActionButtonProps>(), {
    tag: BUTTON_TAGS.LINK,
    variant: ACTION_BUTTON_VARIANTS.BRAND,

    leftIcon: null,
    leftIconSize: '25px',

    rightIcon: null,
    rightIconSize: '25px',

    to: '#',
    target: "_self",

    padding: () => BUTTON_PADDING.MEDIUM,
    borderRadius: BORDER_RADIUS.FULL,
    alignCenter: false,
    shadowFocus: false,

    titleFontsize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontsize: () => BUTTON_FONT_SIZE.SMALL,

    title: null,
    description: null
  })

  // COMPUTED PROPERTIES
  const isButton = computed<boolean>(() => buttonServices.isButton(props.tag))
  const isRouterLink = computed<boolean>(() => buttonServices.isRouterLink(props.tag))

  const variantClass = computed<ActionBtnVariant>(() => {
    return Object.values(ACTION_BUTTON_VARIANTS).includes(props.variant)
        ? props.variant
        : ACTION_BUTTON_VARIANTS.BRAND
  })

  const parsedTarget = buttonServices.getTarget(props.target)

  const textAlign = computed<string>(() => {
    return props.alignCenter
        ? 'center'
        : 'start'
  })
</script>