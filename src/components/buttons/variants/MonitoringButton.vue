<template>
  <div
      class="monitoring-content-wrapper monitoring-button flex gap-03"
  >
    <app-button
      v-bind="baseProps"
      class="monitoring-content flex-grow-1"
    >
      <template #middleBox>
        <div
          class="hero flex align-center gap-05 height-full"
          @click.stop="$emit('openDialog', $event)"
        >
          <monitoring-text-content
            :title="props.title"
            :description="props.description"
          />

          <app-icon
              :icon="iconLine['pencil']"
              size="20px"
          />

          <monitoring-delete-button
              :isActive="props.hasDeleteIcon"
              @delete="$emit('delete')"
          />
        </div>
      </template>
    </app-button>
  </div>
</template>

<script setup lang="ts">
  /**
   * @file MonitoringButton.vue
   * @author FacilCare Development Team
   *
   * @description
   * Button used to display monitoring information. Includes
   * a delete button that emits a delete event. Clicking at the button
   * will trigger a 'openDialog' event.
   *
   * @example
   * <monitoring-button
   *     v-for="item in formattedData"
   *     :key="item.id"
   *
   *     :title="item.title"
   *     :description="[item.description as string]"
   *
   *     !@open-dialog="handleButtonAction(item, $event)"
   *     !@delete="handleDelete(item)"
   *  />
   */

  import { computed } from "vue"

  import { iconLine } from "../../../assets/icons/iconLine"

  import type { AppButtonProps, MonitoringButtonProps } from "../../../interfaces/components/IButton"

  import { BUTTON_FONT_SIZE } from "../../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../../constants/sysStylish"
  import { BUTTON_TAG } from "../../../constants/components/tags"

  import AppIcon from "../../icons/AppIcon.vue"
  import AppButton from "../AppButton.vue"
  import MonitoringDeleteButton from "../../elements/others/monitoring/MonitoringDeleteButton.vue"
  import MonitoringTextContent from "../../elements/others/monitoring/MonitoringTextContent.vue"

  // PROPS DEFAULT VALUES
  const props = withDefaults(defineProps<MonitoringButtonProps>(), {
    title: "",
    description: () => [],

    titleFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    descriptionFontSize: () => BUTTON_FONT_SIZE.SMALL,
    borderRadius: BORDER_RADIUS.NONE,

    hasDeleteIcon: true
  })

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    tag: BUTTON_TAG.BUTTON,
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))
</script>

<style scoped>
  .app-button {
    background: var(--color-bg-subtle);
    padding: var(--spacing-md);

    border-radius: var(--radius-sm);
  }
</style>
