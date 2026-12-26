<template>
  <app-item
      v-bind="baseProps"
      class="monitoring-content flex-grow-1"
  >
    <template #middleBox>
      <div class="flex height-full">
        <monitoring-text-content
            :title="props.title"
            :description="props.description"
        />

        <monitoring-delete-button
            :isActive="props.hasDeleteIcon"

            @delete="$emit('delete')"
        />
      </div>
    </template>
  </app-item>
</template>

<script setup lang="ts">
  /**
   * @file MonitoringItem.vue
   * @author FacilCare Development Team
   *
   * @description
   * Item used to display monitoring information. Includes
   * a delete button that emits a delete event.
   *
   * @example
   * <monitoring-item
   *     v-for="item in weeklyFormattedData"
   *     :key="item.id"
   *
   *     :title="getItemTitle(item)"
   *     :description="item.description"
   *     !@delete="handleDelete(item)"
   * />
   */
  import { computed } from "vue"

  import type { AppContentItemProps, MonitoringItemProps } from "../../../../interfaces/components/IContentItem"

  import { BUTTON_FONT_SIZE } from "../../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../../constants/sysStylish"

  import AppItem from "../AppItem.vue"
  import MonitoringDeleteButton from "../../others/monitoring/MonitoringDeleteButton.vue"
  import MonitoringTextContent from "../../others/monitoring/MonitoringTextContent.vue"

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<MonitoringItemProps>(), {
    title: "",
    description: () => [],

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,
    borderRadius: BORDER_RADIUS.NONE,

    hasDeleteIcon: true
  })

  // BASE COMPONENT PROPS
  const baseProps = computed<AppContentItemProps>(() => ({
    borderRadius: props.borderRadius,
    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))
</script>

<style scoped>
  .app-content-item {
    background: var(--color-bg-subtle);
    padding: var(--spacing-md);
  }
</style>
