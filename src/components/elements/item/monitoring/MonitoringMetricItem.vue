<template>
  <app-item
    v-bind="baseProps"
    class="monitoring-metric-item flex gap-03"
  >
    <template #middleBox>
      <div class="monitoring-metric-item-hero flex flex-column gap-03 flex-grow-1">
        <h1>
          {{ computedMetricValue }}
          <span class="text-muted-secondary">
            / {{ props.maxLevel }}
          </span>
        </h1>

        <grouped-descriptions
            :description="props.observations"
            :truncate-text="true"
        />
      </div>
    </template>

    <template #rightBox>
      <delete-icon-button
          :isActive="props.hasDeleteIcon"
          style="align-self: flex-start"
          @delete="$emit('delete')"
      />
    </template>
  </app-item>
</template>

<script setup lang="ts">
  import { computed } from "vue"
  import type { AppContentItemProps, MonitoringMetricItemProps } from "../../../../interfaces/components/IContentItem"
  import { BORDER_RADIUS } from "../../../../constants/sysStylish"

  import AppItem from "../AppItem.vue"
  import GroupedDescriptions from "../../others/GroupedDescriptions.vue"
  import DeleteIconButton from "../../../buttons/variants/DeleteIconButton.vue"

  // PROPS DEFAULT VALUES
  const baseProps = computed<AppContentItemProps>(() => ({
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: true
  }))

  const props = withDefaults(defineProps<MonitoringMetricItemProps>(), {
    metricValue: 0,
    observations: () => [""],

    borderRadius: BORDER_RADIUS.NONE,
    hasDeleteIcon: true,

    maxLevel: 9
  })

  const computedMetricValue = computed(() => {
    return props.metricValue >= 1 ? props.metricValue : "?"
  })
</script>

<style scoped>
  .monitoring-metric-item {
    background: var(--color-bg-subtle);

    padding: var(--spacing-sm);
    border-radius: var(--radius-sm);
  }
</style>