<template>
  <div class="view regular">
    <!-- Week Schedule (Medicines) -->

    <app-header
        :title="utils.getPageTitle(SYS_PAGE['WEEK_SCHEDULE'])"
        :leftIcon="pages[SYS_PAGE.WEEK_SCHEDULE].iconLine"
        :hasNotifications="false"
        :type="HEADER_TYPE['NO_BUTTON']"
    />

    <main class="main regular gap-1">
      <div class="section-title-container">
        <p class="section-description text-muted">{{ getPageSubtitle() }}:</p>
      </div>

      <chips-list>
        <app-chips
            v-for="weekDay in weekScheculeView.weekDaysFormat"
            :key="weekDay.value"

            :label="date.getDayLabel(weekDay.value)"
            :isActive="weekDay.value === selectedDay"
            :variant="CHIPS_VARIANT.W_BORDER"
            class="capitalize-words"

            @click="selectedDay = weekDay.value as WeekDayNumber"
        />
      </chips-list>

      <medicine-list
          :day="selectedDay"
          :medicine-list="dailyMedicines"

          @refresh="loadMedicines"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from "vue"

  import { SYS_PAGE } from "../constants/sysPages"
  import { HEADER_TYPE } from "../constants/components/layouts"
  import { CHIPS_VARIANT } from "../constants/components/elements"

  import { useUtils } from "../composables/useUtils"
  import { useDate } from "../composables/useDate"
  import { useWeeklyMedications } from "../composables/useWeeklyMedications"

  import { pages, weekScheculeView } from "../locales/projectConfig"

  import type { IFormattedMedicine } from "../interfaces/database/IMedicine"

  import type { WeekDayNumber } from "../types/dates"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppChips from "../components/elements/AppChips.vue"
  import MedicineList from "../components/lists/MedicineList.vue"
  import ChipsList from "../components/lists/ChipsList.vue"

  // COMPOSABLES
  const utils = useUtils()
  const date = useDate()
  const useMedications = useWeeklyMedications()

  // CONSTANTS
  const selectedDay = ref<WeekDayNumber>(date.getDayNumber())

  // OBJECTS
  const dailyMedicines = ref<IFormattedMedicine[]>([])

  // FUNCTIONS
  const getPageSubtitle = (): string => {
    const key = `views.${SYS_PAGE.WEEK_SCHEDULE}.subtitle`
    return utils.getTranslate(key)
  }

  const loadMedicines = async (): Promise<void> => {
    dailyMedicines.value = await useMedications.getDailyMedicines(selectedDay.value)
  }

  // WATCHERS
  watch(selectedDay, loadMedicines, { immediate: true })
</script>

<style scoped></style>
