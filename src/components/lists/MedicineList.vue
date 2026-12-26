<template>
  <transition name="medicine-list-transition" mode="out-in" appear>
    <div
      v-if="props.medicineList.length"
      :key="`medicine-list-${props.day}`"

      class="medicine-list flex flex-column gap-05"
    >

      <!-- All Day Periods Grouped Here -->
      <template
          v-for="group in groupedMedicines"
          :key="group.period"
      >

        <!-- Each Day Period Container -->
        <div
            v-if="group.medicines.length > 0"

            class="list flex flex-column gap-05"
            :class="`list-${group.period}`"
        >

          <!-- Period Title -->
          <div class="flex gap-1 align-center">
            <div class="flex gap-05 align-center flex-grow-1">
              <app-icon
                  :icon="DAY_PERIOD_ICON[group.period].iconFill"
                  style="color: var(--color-text-brand-subtle)"
              />

              <h3 class="medium-weight truncate-single">
                {{ utils.getDayPeriodTranslatedLabel(group.period) }}
              </h3>
            </div>

            <span class="caption">{{ group.medicinesAdministered.length }} / {{ group.medicines.length }}</span>
          </div>

          <horizontal-divider />

          <!-- Day Period Medications -->
          <grouped-container class="period-list">
            <medicine-item
                v-for="medicine in group.medicines"
                :key="getMedicineKey(medicine)"

                :is-checked="!!medicine.administeredAt"

                :medicine-name="getMedicineCardTitle(medicine)"
                :observation="medicine.observations"

                :schedule-time="medicine.scheduledTime"
                :scheduled-badge-color="date.getDayPeriodColor(medicine.scheduledTime)"

                :is-disabled="medicine.scheduledWeekDay > date.currentWeekDay"

                @check-schedule="handleCheckEvent(medicine.medicineId, medicine.scheduledWeekDay, medicine.scheduledTime)"
            >
            </medicine-item>
          </grouped-container>
        </div>
      </template>
    </div>

    <!-- Fallback -->
    <fallback-card
        v-else
        :key="`no-medicines-${props.day}`"
        :type="FALLBACK_CARD_TYPE.MEDICINE"
        :size="FALLBACK_CARD_ICON_SIZE.MEDIUM"
    />
  </transition>
</template>

<script setup lang="ts">
  /**
   * @file MedicineList.vue
   * @author FacilCare Development Team
   *
   * @description
   * A component to represent a patient's medicine list. Includes a checkbox
   * to perform the administration check and a badge with the hour that's
   * supose to be administered.
   */

  import { computed } from "vue"
  import type { IFormattedMedicine } from "../../interfaces/database/IMedicine"

  import { useUtils } from "../../composables/useUtils"
  import { useDate } from "../../composables/useDate"
  import { useWeeklyMedications } from "../../composables/useWeeklyMedications"

  import { FALLBACK_CARD_ICON_SIZE, FALLBACK_CARD_TYPE } from "../../constants/components/cards"
  import { DAY_PERIOD, DAY_PERIOD_ICON } from "../../constants/dates"

  import GroupedContainer from "./GroupedContainer.vue"
  import MedicineItem from "../elements/item/MedicineItem.vue"
  import FallbackCard from "../card/FallbackCard.vue"
  import AppIcon from "../icons/AppIcon.vue"
  import HorizontalDivider from "../elements/dividers/HorizontalDivider.vue"

  // COMPOSABLES
  const utils = useUtils()
  const date = useDate()
  const weeklyMedications = useWeeklyMedications()

  // EMITS
  const emit = defineEmits<{
    (event: "refresh"): void
  }>()

  // TYPES & INTERFACES
  interface Props {
    medicineList: IFormattedMedicine[]
    day: number
  }

  // PROPS
  const props = withDefaults(defineProps<Props>(), {
    day: 1
  })

  // COMPUTED
  const groupedMedicines = computed(() => {
    return Object.values(DAY_PERIOD).map(period => ({
      period,
      medicines: weeklyMedications.getByDayPeriod(props.medicineList, period),
      medicinesAdministered: weeklyMedications.getByDayPeriod(props.medicineList, period, true),
    }))
  })

  // FUNCTIONS
  const handleCheckEvent = async (medicineId: number, scheduledWeekDay: number, scheduledTime: string): Promise<void> => {
    await weeklyMedications.toggleAdministration(medicineId, scheduledWeekDay, scheduledTime)

    emit("refresh")
  }

  const getMedicineCardTitle = (medicine: IFormattedMedicine) => {
    return `${medicine.name} (${utils.getRouteAdminLabel(medicine.routeAdmin)})`
  }

  const getMedicineKey = (medicine: IFormattedMedicine) => {
    return `${medicine.medicineId}-${medicine.scheduledWeekDay}-${medicine.scheduledTime}`
  }
</script>

<style scoped>
  .medicine-list {
    max-height: 600px;
  }

  .list {
    background: var(--color-bg-subtle);
    padding: var(--spacing-sm);
    border-radius: var(--radius-md);

    box-shadow: var(--shadow-surrouding);
  }

  .medicine-list-transition-enter-active,
  .medicine-list-transition-leave-active {
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .medicine-list-transition-enter-from,
  .medicine-list-transition-leave-to {
    opacity: 0;
    transform: translateY(8px);
  }
</style>
