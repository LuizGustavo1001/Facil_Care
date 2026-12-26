<template>
  <app-item
    v-bind="baseProps"
    class="medicine-item flex align-center gap-05"
  >

    <!-- Schedule Checkbox -->
    <template #leftBox>
      <AppCheckBox
          :model-value="props.isChecked"
          @change="$emit('checkSchedule')"

          :is-disabled="props.isDisabled"

          class="flex-shrink"
      />
    </template>

    <!-- Medicine Content -->
    <template #middleBox>
      <div class="medicine-text flex-grow-1 flex flex-column gap-03">
        <h3
            v-if="props.medicineName"
            class="item-text-title truncate-single"
            :style="props.medicineNameFontSize"
        >
          {{ props.medicineName }}
        </h3>

        <p
          v-if="props.observation"
          class="item-text-description text-muted truncate-single"
          :style="props.observationFontSize"
        >
          {{ props.observation }}
        </p>
      </div>
    </template>

    <!-- Schedule Time Badge -->
    <template #rightBox>
      <app-badge
        :color="props.scheduledBadgeColor"
        :text="props.scheduleTime"

      />
    </template>
  </app-item>
</template>

<script setup lang="ts">
  /**
   * @file MedicineItem.vue
   * @author FacilCare Development Team
   *
   * @description
   * Medicine item with checkbox and badge for the scheduled time.
   *
   * @example
   * <medicine-item
   *    v-for="medicine in props.medicineList"
   *    :key="getMedicineKey(medicine)"
   *
   *    :isChecked="!!medicine.administeredAt"
   *    !@check-schedule="handleCheckEvent(//...)"
   *
   *    :medicine-name="getMedicineCardTitle(medicine)"
   *    :observation="medicine.observations"
   *
   *    :schedule-time="medicine.scheduledTime"
   *    :scheduled-badge-color="date.getDayPeriodColor(medicine.scheduledTime)"
   * />
   */
  import { computed } from "vue"

  import type { AppButtonProps } from "../../../interfaces/components/IButton"
  import type { MedicineItemProps } from "../../../interfaces/components/IContentItem"

  import { BORDER_RADIUS } from "../../../constants/sysStylish"
  import { BUTTON_COLOR, BUTTON_FONT_SIZE } from "../../../constants/components/buttons"

  import AppItem from "./AppItem.vue"
  import AppCheckBox from "../../inputs/clickable/AppCheckBox.vue"
  import AppBadge from "../AppBadge.vue"

  // PROPS WITH DEFAULTS
  const props = withDefaults(defineProps<MedicineItemProps>(), {
    medicineName: "",
    observation: "",

    medicineNameFontSize: () => BUTTON_FONT_SIZE.MEDIUM,
    observationFontSize: () => BUTTON_FONT_SIZE.SMALL,

    hasCheckBox: true,
    scheduledBadgeColor: BUTTON_COLOR.BLUE,
    scheduleTime: "00:00",
    isChecked: false,
    isDisabled: true,

    borderRadius: BORDER_RADIUS.NONE
  })

  // BASE COMPONENT PROPS
  const baseProps = computed<AppButtonProps>(() => ({
    borderRadius: props.borderRadius,

    alignCenter: props.alignCenter,
    shadowFocus: props.shadowFocus
  }))
</script>

<style scoped>
  .medicine-item {
    padding-block: var(--spacing-sm);
    background: var(--color-bg-subtle);
  }
</style>
