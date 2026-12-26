<template>
  <span
      v-if="props.description.length"
      class="text-description flex flex-column"
  >
      <span
          v-for="(item, index) in props.description"
          :key="index"
          :class="`desc-item-${index}`"
          class="item-text-description truncate-single text-muted"
          :style="props.descriptionFontSize"
      >
        {{ item }}
      </span>
    </span>
</template>

<script setup lang="ts">
  import type { ButtonFontSize } from "../../../../types/components/buttons"
  import { BUTTON_FONT_SIZE } from "../../../../constants/components/buttons"

  // INTERFACES
  interface TextContentProps {
    description?: string[]

    descriptionFontSize?: ButtonFontSize
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<TextContentProps>(), {
    description: () => [],

    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL
  })
</script>

<style scoped></style>
