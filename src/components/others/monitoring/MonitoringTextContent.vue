<template>
  <div class="monitoring-text-content flex-grow-1">
    <!-- Title -->
    <h3
        v-if="props.title"
        class="item-text-title truncate-single"
        :style="props.titleFontSize"
    >
      {{ props.title }}
    </h3>

    <!-- Description Array -->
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
  </div>
</template>

<script setup lang="ts">
  import type { ButtonFontSize } from "../../../types/components/buttons"
  import { BUTTON_FONT_SIZE } from "../../../constants/components/buttons"

  // INTERFACES
  interface TextContentProps {
    title?: string
    description?: string[]

    titleFontSize?: ButtonFontSize
    descriptionFontSize?: ButtonFontSize
  }

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<TextContentProps>(), {
    title: "",
    description: () => [],

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL
  })
</script>

<style scoped></style>