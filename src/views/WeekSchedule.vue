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
            :label="date.getDayLabel(weekDay.value)"
            :isActive="weekDay.value === selectedDay"
            @click="selectedDay = weekDay.value"
            class="capitalize-words"
        />
      </chips-list>

      <medicine-list
          :day="selectedDay"
          :medicine-list="dailyMedicines"
      />
    </main>

    <app-nav-bar :activeItem="mainNavigationBar.find(page => page.id === SYS_PAGE.WEEK_SCHEDULE)?.id" />
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from "vue"

  import { SYS_PAGE } from "../constants/sysPages"
  import { HEADER_TYPE } from "../constants/components/layouts"

  import { useUtils } from "../composables/useUtils"
  import { useDate } from "../composables/useDate"
  import { useSnackbar } from "../composables/components/useSnackbar"

  import { mainNavigationBar, pages, weekScheculeView } from "../locales/projectConfig"

  import WeeklyMedicineAdministrationController from "../controllers/WeeklyMedicineAdministrationController"

  import type { IFormattedMedicine } from "../interfaces/IMedicine"

  import type { WarningCode } from "../types/components/layout"

  import AppNavBar from "../components/layout/AppNavBar.vue"
  import AppHeader from "../components/layout/AppHeader.vue"
  import AppChips from "../components/elements/AppChips.vue"
  import MedicineList from "../components/lists/MedicineList.vue"
  import ChipsList from "../components/lists/ChipsList.vue"

  // COMPOSABLES
  const utils = useUtils()
  const date = useDate()
  const snackbar = useSnackbar()

  // CONSTANTS
  const selectedDay = ref<number>(date.getDayNumber())

  // CONTROLLERS
  const weeklyAdministrationController = new WeeklyMedicineAdministrationController()

  // OBJECTS
  const dailyMedicines = ref<IFormattedMedicine[]>([])

  // FUNCTIONS
  const loadDailyMedicines = async () => {
    try {
      dailyMedicines.value = await weeklyAdministrationController.loadDailyMedicinesByDay(selectedDay.value) as IFormattedMedicine[]
    } catch(err) {
      console.error("Error loading daily medicines:", err)

      dailyMedicines.value = []
      snackbar.open("DBError" as WarningCode)
    }
  }

  const getPageSubtitle = (): string => {
    const key = `views.${SYS_PAGE.WEEK_SCHEDULE}.subtitle`
    return utils.getTranslate(key)
  }

  // WATCHERS
  watch(
      [selectedDay],
      loadDailyMedicines,
      { immediate: true }
  )
</script>

<style scoped></style>
