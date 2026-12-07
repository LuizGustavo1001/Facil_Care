<template>
  <article
      class="item-card flex flex-column gap-03"
      :class="[variantClass]"
      :style="[
        props.padding,
        utils.getBorderRadius(props.borderRadius)
      ]"
  >
  <span
      v-if="title || $slots.title"
      class="title truncate-multi width-full medium-weight"
      :style="props.titleFontsize"
  >
    <slot name="title">{{ title }}</slot>
  </span>

  <span
      v-if="description || $slots.description"
      class="description flex flex-column text-muted"
      :style="props.descriptionFontsize"
  >
    <slot name="description">{{ description }}</slot>
  </span>
  </article>
</template>

<style scoped>
  .item-card .description {
    white-space: pre-line;
    line-height: 1.5em;
  }

  /* VARIANTS */
  /* 1. Transparent */
  .item-card.transparent {
    background: transparent;
    color: var(--color-text-btn-primary);
  }

  /* 2. Subtle */
  .item-card.subtle {
    background: var(--color-bg-subtle);
    color: var(--color-text-btn-primary);
  }

  /* 3. Destructive */
  .item-card.destructive {
    color: var(--color-text-red);
    background: var(--color-bg-red);
  }

  /* 4. Primary */
  .item-card.primary {
    background: var(--color-bg-primary);
    color: var(--color-text-btn-primary);
  }

  /* 5. WBorder */
  .item-card.wBorder {
    background: transparent;

    border: 1px solid var(--color-border-default);
    color: var(--color-text-primary);
  }
</style>

<script setup lang="ts">
  import { computed } from "vue"

  import type { ItemCardVariant } from "../../../types/components/elements"
  import type { BorderSize } from "../../../types/sysStyling"
  import type { ButtonFontSize, ButtonPadding } from "../../../types/components/buttons"

  import { useUtils } from "../../../composables/useUtils"

  import { BUTTON_FONT_SIZE, BUTTON_PADDING } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStyling"
  import { ITEM_CARD_VARIANTS } from "../../../constants/components/elements"

  // INTEFACES & TYPES
  export interface ItemCardProps {
    variant?: ItemCardVariant

    padding?: ButtonPadding
    borderRadius?: BorderSize

    title: string
    description?: string

    titleFontsize?: ButtonFontSize
    descriptionFontsize?: ButtonFontSize

    alignCenter?: boolean
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<ItemCardProps>(), {
    variant: ITEM_CARD_VARIANTS.SUBTLE,

    padding: () => BUTTON_PADDING.MEDIUM,
    borderRadius: BORDER_RADIUS.FULL,

    description: "",

    titleFontsize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontsize: () => BUTTON_FONT_SIZE.SMALL,

    alignCenter: false
  })

  // COMPOSABLES
  const utils = useUtils()

  // COMPUTED
  const variantClass = computed<ItemCardVariant>(() => {
    return Object.values(ITEM_CARD_VARIANTS).includes(props.variant)
        ? props.variant
        : ITEM_CARD_VARIANTS.SUBTLE
  })
</script>