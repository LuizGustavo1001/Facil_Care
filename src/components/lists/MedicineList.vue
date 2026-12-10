<template>
  <!-- Medicine List -->
  <grouped-container
      v-if="props.medicineList.length > 0"
      class="medicine-list"
  >
    <medicine-item
      v-for="medicine in props.medicineList"
      :key="getMedicineKey(medicine)"

      :isChecked="!!medicine.administeredAt"
      @check-schedule="handleCheckEvent(medicine.medicineId, medicine.scheduledWeekDay, medicine.scheduledTime)"

      :medicine-name="getMedicineCardTitle(medicine)"
      :observation="medicine.observations"

      :schedule-time="medicine.scheduledTime"
      :scheduled-badge-color="utils.getBadgeColor(medicine.scheduledTime)"
    />
  </grouped-container>

  <!-- Fallback -->
  <fallback-card
    v-else
    key="no-medicines"
    :type="FALLBACK_CARD_TYPE.MEDICINE"
    :size="FALLBACK_CARD_ICON_SIZE.MEDIUM"
  />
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

  import { FALLBACK_CARD_ICON_SIZE, FALLBACK_CARD_TYPE } from "../../constants/components/cards"

  import WeeklyMedicineAdministrationController from "../../controllers/WeeklyMedicineAdministrationController"
  import GroupedContainer from "./GroupedContainer.vue"
  import MedicineItem from "../contentItem/MedicineItem.vue"
  import FallbackCard from "../card/FallbackCard.vue"

  // COMPOSABLES
  const utils = useUtils()

  // CONTROLLERS
  const weeklyScheduleController = new WeeklyMedicineAdministrationController()

  // TYPES & INTERFACES
  interface Props {
    medicineList: IFormattedMedicine[]
  }

  // PROPS
  const props = defineProps<Props>()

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
</style>
