<template>
  <!-- Medicine List -->
  <GroupedContainer
      v-if="props.medicineList.length > 0"
      class="medicine-list"
  >
    <div
      v-for="medicine in props.medicineList"
      :key="getMedicineKey(medicine)"
      class="flex gap-05 align-center medicine"
    >
      <CheckBox
          :modelValue="!!medicine.administeredAt"
          @change="handleCheckEvent(medicine.medicineId, medicine.scheduledWeekDay, medicine.scheduledTime)"
          class="flex-shrink"
      />

      <ItemCard
          :title="getMedicineCardTitle(medicine)"
          :description=" medicine.observations"
          class="flex-grow-1"
          :borderRadius="BORDER_RADIUS.NONE"
          :padding="BUTTON_PADDING.EXTRA_SMALL_2"
          :variant="'transparent'"
      />

      <Badge
          :text="medicine.scheduledTime"
          class="flex-shrink"
          :color="utils.getBadgeColor(medicine.scheduledTime)"
      />
    </div>
  </GroupedContainer>

  <!-- Fallback -->
  <NotFoundCard
      v-else
      key="no-medicines"
      type="noMedicinesToday"
      size="medium"
  />
</template>

<style scoped>
  .medicine-list {
    max-height: 600px;
  }

  .medicine-list .medicine {
    padding: var(--spacing-md);
    background: var(--color-bg-subtle);
  }
</style>

<script setup lang="ts">
  import type { IFormattedMedicine } from "../../interfaces/IMedicine"
  import { useUtils } from "../../composables/useUtils"

  import { BUTTON_PADDING } from "../../constants/components/buttons"
  import { BORDER_RADIUS } from "../../constants/sysStyling"

  import WeeklyMedicineAdministrationController from "../../controllers/WeeklyMedicineAdministrationController"

  import Badge from "../elements/Badge.vue"
  import NotFoundCard from "../feedback/NotFoundCard.vue"
  import CheckBox from "../inputs/CheckBox.vue"
  import GroupedContainer from "./GroupedContainer.vue"
  import ItemCard from "../elements/Card/ItemCard.vue"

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