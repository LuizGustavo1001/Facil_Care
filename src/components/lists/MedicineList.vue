<template>
  <transition name="medicine-list-transition" mode="out-in" appear>
    <grouped-container
        v-if="props.medicineList.length"
        :key="`medicine-list-${props.day}`"
        class="medicine-list"
    >
      <!-- Medicine List -->
      <medicine-item
          v-for="medicine in props.medicineList"
          :key="getMedicineKey(medicine)"

          :is-checked="!!medicine.administeredAt"

          :medicine-name="getMedicineCardTitle(medicine)"
          :observation="medicine.observations"

          :schedule-time="medicine.scheduledTime"
          :scheduled-badge-color="date.getDayPeriodColor(medicine.scheduledTime)"

          @check-schedule="handleCheckEvent(medicine.medicineId, medicine.scheduledWeekDay, medicine.scheduledTime)"
      />
    </grouped-container>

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

  import type { IFormattedMedicine } from "../../interfaces/IMedicine"

  import { useUtils } from "../../composables/useUtils"
  import { useDate } from "../../composables/useDate"

  import { FALLBACK_CARD_ICON_SIZE, FALLBACK_CARD_TYPE } from "../../constants/components/cards"

  import WeeklyMedicineAdministrationController from "../../controllers/WeeklyMedicineAdministrationController"
  import GroupedContainer from "./GroupedContainer.vue"
  import MedicineItem from "../contentItem/MedicineItem.vue"
  import FallbackCard from "../card/FallbackCard.vue"

  // COMPOSABLES
  const utils = useUtils()
  const date = useDate()

  // CONTROLLERS
  const weeklyScheduleController = new WeeklyMedicineAdministrationController()

  // TYPES & INTERFACES
  interface Props {
    medicineList: IFormattedMedicine[]
    day: number
  }

  // PROPS
  const props = withDefaults(defineProps<Props>(), {
    day: 1
  })

  // FUNCTIONS
  const handleCheckEvent = async (medicineId: number, scheduledWeekDay: number, scheduledTime: string): Promise<void> => {
    await weeklyScheduleController.toggleStatus(medicineId, scheduledWeekDay, scheduledTime)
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

  .medicine-list-transition-enter-active,
  .medicine-list-transition-leave-active {
    transition:
        opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .medicine-list-transition-enter-from,
  .medicine-list-transition-leave-to {
    opacity: 0;
    transform: translateY(8px) scale(0.96);
  }
</style>
