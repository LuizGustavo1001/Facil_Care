<template>
  <div class="view regular">
    <!-- Monitoring Overview -->
    <!-- Here you can manage a specific Follow Ups and Vital Signs monitoring, like body temperature, or sleep quality -->
    <template v-if="pageExists()">

      <AppHeader :title="utils.getPageTitle(currentMonitoring as string)" />

      <main class="main regular gap-2">
        <!-- Days Interval Filter -->
        <ChipsList>
          <Chips
              v-for="filter in charts.filters"
              :key="filter.id"
              :label="utils.getTranslate(`charts.filters.${filter.id}.title`)"
              class="capitalize-words"
              :isActive="activeFilterDays === filter.days"
              style="min-width: 50px;"
              @click="activeFilterDays = filter.days"
          />

          <p class="flex-shrink text-muted">({{ filteredMonitoringData.length }} {{ utils.getTranslate(`utils.measurements`) }})</p>
        </ChipsList>

        <div class="section-title-container">
          <h2 class="section-title"> {{ getInterval() }}</h2>
        </div>

        <template v-if="formattedData.length > 0">
          <!-- Chart Section -->
          <section v-if="currentCategory === PAGES.VITAL_SIGNS" class="chart-section flex flex-column gap-1">
            <VitalSignsChart
                :type="currentMonitoring as string"
                :records="filteredMonitoringData as MonitoringRecord[]"
            />
          </section>

          <!-- Monitoring Item List Section -->
          <section class="main-section regular gap-1">
            <MoodList
                v-if="currentMonitoring === PAGES.MOOD"
                style="flex-wrap: wrap"
            >
              <MoodCard
                  v-for="item in formattedData"
                  :key="item.id"
                  :moodIcon="USER_MOOD_ICON[item.value.toUpperCase() as UserMood]"
                  :moodLabel="getItemTitle(item)"
                  :moodDate="item.description as string"
                  @delete="handleDelete(item)"
              />
            </MoodList>

            <GroupedContainer v-else class="overflow-hidden">
              <div
                  v-for="item in formattedData" :key="item.id" class="flex align-center gap-05"
              >
                <ItemCard
                    :title="getItemTitle(item)"
                    :description="item.description as string"
                    :padding="BUTTON_PADDING.MEDIUM"
                    :borderRadius="BORDER_RADIUS.EXTRA_SMALL_2"
                    class="width-full"
                />

                <IconButton
                    :icon="icons['delete-bin-line']"
                    :variant="ICON_BTN_VARIANTS.DESTRUCTIVE"
                    size="25px"
                    @click.stop="handleDelete(item)"
                />
              </div>
            </GroupedContainer>
          </section>
        </template>

        <!-- FallBack Section -->
        <NotFoundCard v-else class="main-section center"/>
      </main>

      <AppFooter :page="currentMonitoring as string" />
    </template>

    <template v-else>
      <AppFallback />
    </template>
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
  import { computed, ref, watch } from "vue"
  import { icons } from "../assets/icons/icons"
  import { charts } from "../locales/projectConfig"

  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useDate } from "../composables/useDate"
  import { useUtils } from "../composables/useUtils"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useConfirmPopup } from "../composables/components/useConfirmPopup"
  import { useUnitSystem } from "../composables/useUnitSystem"

  import VitalSignController from "../controllers/VitalSignController"
  import FollowUpController from "../controllers/FollowUpController"
  import CaregiverController from "../controllers/CaregiverController"

  import { PAGES, VITAL_SIGNS_PAGES, FOLLOW_UPS_PAGES } from "../constants/sysPages"
  import { BUTTON_PADDING, ICON_BTN_VARIANTS } from "../constants/components/buttons"
  import { BORDER_RADIUS } from "../constants/spacing"

  import type { WarningCode } from "../types/components/feedback"
  import type { TranslatableUnitItem }  from "../types/sysUnits"
  import type { FollowUpType, MonitoringRecord, VitalSignType } from "../types/sysPages"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFallback from "./AppFallback.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import NotFoundCard from "../components/feedback/NotFoundCard.vue"
  import IconButton from "../components/buttons/IconButton.vue"
  import VitalSignsChart from "../components/dashboard/charts/VitalSignsChart.vue"
  import Chips from "../components/elements/Chips.vue"
  import ItemCard from "../components/elements/Card/ItemCard.vue"
  import ChipsList from "../components/features/ChipsList.vue"
  import GroupedContainer from "../components/features/GroupedContainer.vue"
  import MoodCard from "../components/elements/Card/MoodCard.vue";
  import {USER_MOOD, USER_MOOD_ICON} from "../constants/general";
  import MoodList from "../components/features/MoodList.vue";
  import type {MoodIcon, UserMood} from "../types/general";

  // TYPES & INTERFACES
  interface FormattedMonitoringItem {
    id: number | undefined
    value: string
    description: string
    type: string
    originalRecord: MonitoringRecord
  }

  // COMPOSABLES
  const { t } = useI18n()
  const route = useRoute()
  const confirmPopup = useConfirmPopup()
  const snackbar = useSnackbar()
  const date = useDate()
  const utils = useUtils()
  const unit = useUnitSystem()

  // CONTROLLERS
  const caregiverController = new CaregiverController()
  const vitalSignsController = new VitalSignController()
  const followUpsController = new FollowUpController()

  // STATES
  const activeFilterDays = ref<number | null>(charts.filters.twoWeeks.days)
  const filteredMonitoringData = ref<MonitoringRecord[]>([])
  const formattedData = ref<FormattedMonitoringItem[]>([])

  const refreshKey = ref<number>(0)

  let fetchRequestId: number = 0
  let formatRequestId: number = 0

  // COMPUTED PROPERTIES
  const currentCategory = computed<string | null>(() => {
    const category = route.params.category

    if(typeof category !== "string") return null

    return category !== "string" ? category : null
  })

  const currentMonitoring = computed<string | null>(() => {
    const category = route.params.monitoring

    if(typeof category !== "string") return null

    return category !== "string" ? category : null
  })

  // VALIDATION
  const pageExists = (): boolean => {
    if(currentCategory.value === PAGES['FOLLOW_UPS']) {
      return FOLLOW_UPS_PAGES.includes(currentMonitoring.value as FollowUpType)
    }

    if(currentCategory.value === PAGES['VITAL_SIGNS']) {
      return VITAL_SIGNS_PAGES.includes(currentMonitoring.value as VitalSignType)
    }

    return false
  }

  // DATA FETCHING
  const getMonitoringRecords = async () => {
    const days = activeFilterDays.value as number

    switch(currentCategory.value) {
      case PAGES.FOLLOW_UPS:
        return days === null
            ? followUpsController.getByField(currentMonitoring.value as FollowUpType)
            : followUpsController.getByFieldAndDate(
                currentMonitoring.value as FollowUpType,
                getLimitDate()
            )

      case PAGES.VITAL_SIGNS:
        return days === null
            ? vitalSignsController.getByField(currentMonitoring.value as VitalSignType)
            : vitalSignsController.getByFieldAndDate(
                currentMonitoring.value as VitalSignType,
                getLimitDate()
            )

      default:
        return null
    }
  }

  /*
   * Returns the mininum date base in the active day filter.
   * ex: new Date(today - 7 days).
   **/
  const getLimitDate = () => {
    const limitDate = new Date()

    const days = activeFilterDays.value as number

    limitDate.setDate(limitDate.getDate() - (days ?? 0))
    limitDate.setHours(0, 0, 0, 0)

    return limitDate
  }

  // Returns the string that represents the days filter interval
  const getInterval = () => {
    if(activeFilterDays.value === charts.filters.today.days) {
      return utils.getTranslate(`utils.today`)
    }

    if(activeFilterDays.value === charts.filters.all.days) {
      return utils.getTranslate(`utils.all`)
    }

    // Date Interval
    const today = new Date()
    const filterDay = new Date().setDate(today.getDate() - activeFilterDays.value)

    return `${date.getFormatted(filterDay, false)} - ${date.getFormatted(today, false)}`
  }

  // Returns the translated item card title
  const getItemTitle = (item: FormattedMonitoringItem): string => {
    if(item.type === "mood") {
      return utils.getTranslate(`userMoods.${item.value}.label`)
    }

    return item.value
  }

  const loadMonitoringData = async (): Promise<void> => {
    const requestId = ++fetchRequestId

    if(!pageExists()) {
      filteredMonitoringData.value = []
      return
    }

    try {
      const result = await getMonitoringRecords()

      // Ignore outdated requests
      if(requestId !== fetchRequestId) return

      if(result?.success && Array.isArray(result.data)) {
        filteredMonitoringData.value = result.data as MonitoringRecord[]
      } else {
        filteredMonitoringData.value = []
        snackbar.open(result?.code as WarningCode)
      }
    } catch (err) {
      if (requestId !== fetchRequestId) return

      filteredMonitoringData.value = []
      console.error("Error loading monitoring records:", err)
    }
  }

  // DATA FORMATTING
  const formatMonitoringRecord = async (item: MonitoringRecord): Promise<FormattedMonitoringItem> => {
    // formatting the item value and the value measurement unit
    const { value, unit: translatedUnit } = unit.getTranslatedUnit(
        item.record as TranslatableUnitItem,
        item.value
    )

    return {
      id: item._id,
      value: [
        value,
        translatedUnit
      ].filter(Boolean).join(" "),
      description: await formatItemDescription(item),
      type: item.record,
      originalRecord: { ...item }
    }
  }

  const formatItemDescription = async (item: MonitoringRecord) => {
    let description: string[] = []

    const formattedDate = item.dateTime
        ? date.getNumericDateTime(new Date(item.dateTime))
        : ""

    if(item.caregiverId) {
      const { data: caregiver } = await caregiverController.getById(Number(item.caregiverId))

      if(caregiver?.name) {
        description.push(caregiver.name)
      }
    }

    if(formattedDate) {
      description.push(formattedDate)
    }

    return description.join("\n")
  }

  const setFormattedData = async (records: MonitoringRecord[]): Promise<void> => {
    const requestId = ++formatRequestId

    const result = await Promise.all(
        records.map(formatMonitoringRecord)
    )

    // Prevent an older formatting operation from replacing newer data.
    if (requestId === formatRequestId) {
      formattedData.value = result
    }
  }

  // DELETE
  // Opens the confirmation popup to delete an item
  const handleDelete = (item: FormattedMonitoringItem): void => {
    const itemCategory = currentCategory.value === PAGES.VITAL_SIGNS
        ? utils.getTranslate("utils.vitalSign")
        : utils.getTranslate("utils.followUp")

    const title = t("confirmPopupTemplates.deleteConfirm.title", { item: itemCategory.toLocaleLowerCase() }) + "?"

    confirmPopup.confirmOpen(title, null, () => handleDeleteConfirmed(item))
  }

  // Executes the database query to delete an item
  const handleDeleteConfirmed = async (item: FormattedMonitoringItem): Promise<void> => {
    let result

    const itemId = item.id as number

    switch(currentCategory.value) {
      case PAGES.VITAL_SIGNS:
        result = await vitalSignsController.delete(itemId)
        break

      case PAGES.FOLLOW_UPS:
        result = await followUpsController.delete(itemId)
        break
    }

    if(!result) return

    snackbar.open(result.code as WarningCode)

    if(result.success) {
      // Trigger a new query using the currently selected filter
      refreshKey.value++
    }
  }

  // WATCHERS
  watch(
      [currentCategory, currentMonitoring, activeFilterDays, refreshKey],
      loadMonitoringData,
      { immediate: true }
  )

  watch(
      filteredMonitoringData,
      setFormattedData,
      { immediate: true }
  )
</script>