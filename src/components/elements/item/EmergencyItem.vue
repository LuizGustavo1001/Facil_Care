<template>
  <app-item
      v-bind="baseProps"
      class="emergency-content-item flex gap-03 overflow-hidden"
  >
    <template #middleBox>
      <div class="emergency-item-text flex-grow-1 flex flex-column gap-03">
        <h3
            v-if="props.title"

            class="item-text-title"
            :style="props.titleFontSize"
        >
          {{ props.title }}
        </h3>

        <span
            v-if="props.description.length > 0"

            class="item-text-description flex flex-column"
        >
          <span
              v-for="(item, index) in props.description"
              :key="index"

              :class="`desc-item${item}`"
              class="truncate-single text-muted"
              :style="props.descriptionFontSize"
          >
            {{ item }}
          </span>
        </span>
      </div>
    </template>
  </app-item>
</template>

<script setup lang="ts">
  /**
   * @file EmergencyItem.vue
   * @author FacilCare Development Team
   *
   * @description
   * Emergency data page item card
   *
   * @example
   * <emergency-item
   *    title="Title here"
   *    description="description here"
   *  />
   */

  import { computed } from "vue"

  import type { AppButtonProps } from "../../../interfaces/components/IButton"
  import type { MonitoringItemProps } from "../../../interfaces/components/IContentItem"

  import { BUTTON_FONT_SIZE } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStylish"

  import AppItem from "./AppItem.vue"

  // PROPS DEFAULT VALUES
  const baseProps = computed<AppButtonProps>(() => ({
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))

  const props = withDefaults(defineProps<MonitoringItemProps>(), {
    title: "",
    description: () => [],

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,
    borderRadius: BORDER_RADIUS.NONE
  })
</script>

<style scoped>
  .emergency-item-text {
    background: var(--color-bg-subtle);
    padding: var(--spacing-md);
  }
</style>