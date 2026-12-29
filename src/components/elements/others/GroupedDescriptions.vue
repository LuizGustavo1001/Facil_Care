<template>
  <span
      v-if="props.description.length"
      class="text-description flex flex-column"
  >
      <span
          v-for="(item, index) in props.description"
          :key="index"

          :class="[
              `desc-item-${index}`,
              props.truncateText ? 'truncate-single' : ''
          ]"
          class="item-text-description text-muted"
          :style="props.descriptionFontSize"
      >
        {{ item }}
      </span>
    </span>
</template>

<script setup lang="ts">
  import type { ButtonFontSize } from "../../../types/components/buttons"
  import { BUTTON_FONT_SIZE } from "../../../constants/components/buttons"

  // INTERFACES
  interface TextContentProps {
    description?: string[]

    descriptionFontSize?: ButtonFontSize

    truncateText?: boolean
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<TextContentProps>(), {
    description: () => [],

    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,

    truncateText: false
  })
</script>

<style scoped></style>
