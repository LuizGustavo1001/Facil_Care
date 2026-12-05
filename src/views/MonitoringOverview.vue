<template>
  <div class="view regular">
    <!-- Monitoring Overview -->
    <!-- Here you can manage a specific Follow Ups and Vital Signs monitoring, like body temperature, or sleep quality -->

    <template v-if="pageExists()">
      <AppHeader :title="utils.getPageTitle(currentMonitoring as string)" />

      <main class="main regular gap-1">

        <!-- Period Navigation -->
        <div class="chart-navigation flex align-center justify-between gap-1">
          <IconButton
              :icon="icons['chevron-left']"
              :variant="ICON_BTN_VARIANTS.SUBTLE"
              size="25px"
              @click="navigatePeriod(-1)"
          />

          <div class="chart-navigation-title flex flex-column align-center gap-05">
            <h2 class="section-title text-center">
              {{ periodLabel }}
            </h2>

            <Badge
                :text="`${weeklyFormattedData.length} ${utils.getTranslate(`utils.measurements`)}`"
            />
          </div>

          <IconButton
              :icon="icons['chevron-right']"
              :variant="ICON_BTN_VARIANTS.SUBTLE"
              size="25px"
              :disabled="selectedWeek === 0"
              @click="navigatePeriod(1)"
          />
        </div>

        <template v-if="weeklyFormattedData.length > 0">

          <!-- Chart Section -->
          <section
              v-if="currentCategory === PAGES.VITAL_SIGNS"
              class="chart-section flex flex-column gap-1"
          >
            <VitalSignsChart
                :type="currentMonitoring as string"
                :records="weeklyMonitoringData"
            />
          </section>

          <!-- Monitoring Item List Section -->
          <section class="main-section regular gap-1">
            <MoodList
                v-if="currentMonitoring === PAGES.MOOD"
                style="flex-wrap: wrap"
            >
              <MoodCard
                  v-for="item in weeklyFormattedData"
                  :key="item.id"
                  :moodIcon="USER_MOOD_ICON[item.value.toUpperCase() as UserMood]"
                  :moodLabel="getItemTitle(item)"
                  :moodDate="item.description as string"
                  @delete="handleDelete(item)"
              />
            </MoodList>

            <GroupedContainer v-else class="overflow-hidden">
              <div
                  v-for="item in weeklyFormattedData" :key="item.id" class="flex align-center gap-05"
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

<style scoped>
  .chart-navigation-title {
    background: var(--color-bg-subtle);
    width: fit-content;

    padding: var(--spacing-md);
    border-radius: var(--radius-md);

    box-shadow: var(--shadow-surrouding);

    border: 1px solid var(--color-border-default-subtle);
  }

</style>

<script setup lang="ts">
  import { computed, ref, watch } from "vue"
  import { icons } from "../assets/icons/icons"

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
  import { USER_MOOD_ICON } from "../constants/general"

  import type { WarningCode } from "../types/components/feedback"
  import type { TranslatableUnitItem }  from "../types/sysUnits"
  import type { FollowUpType, MonitoringRecord, VitalSignType } from "../types/sysPages"
  import type { UserMood } from "../types/general"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFallback from "./AppFallback.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import NotFoundCard from "../components/feedback/NotFoundCard.vue"
  import IconButton from "../components/buttons/IconButton.vue"
  import VitalSignsChart from "../components/dashboard/charts/VitalSignsChart.vue"
  import ItemCard from "../components/elements/Card/ItemCard.vue"
  import GroupedContainer from "../components/features/GroupedContainer.vue"
  import MoodCard from "../components/elements/Card/MoodCard.vue"
  import MoodList from "../components/features/MoodList.vue"
  import Badge from "../components/elements/Badge.vue"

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
  const selectedWeek = ref<number>(0) // 0 represents the current week, 1 the last, ...
  const monitoringData = ref<MonitoringRecord[]>([])
  const formattedData = ref<FormattedMonitoringItem[]>([])

  const refreshKey = ref<number>(0)

  let fetchRequestId: number = 0
  let formatRequestId: number = 0

  // COMPUTED PROPERTIES
  const currentCategory = computed<string | null>(() => {
    const category = route.params.category

    return typeof category === "string" ? category : null
  })

  const currentMonitoring = computed<string | null>(() => {
    const monitoring = route.params.monitoring

    return typeof monitoring === "string" ? monitoring : null
  })

  // Returns the current week period to be displayed
  const currentPeriod = computed(() => {
    const end = new Date()

    end.setDate(end.getDate() - selectedWeek.value * 7)
    end.setHours(23, 59, 59, 999)

    const start = new Date(end)

    start.setDate(start.getDate() - 6)
    start.setHours(0, 0, 0, 0)

    return { start, end }
  })

  const weeklyMonitoringData = computed(() => {
    const { start, end } = currentPeriod.value

    return monitoringData.value
        // filters & sort the monitoring data by the dateTime
        .filter(item => {
          const itemDate = new Date(item.dateTime)

          return itemDate >= start && itemDate <= end
        })
        .sort((a, b) =>
            new Date(a.dateTime).getTime() -
            new Date(b.dateTime).getTime()
        )
  })

  const weeklyFormattedData = computed(() => {
    const { start, end } = currentPeriod.value

    return formattedData.value.filter(item => {
      const timestamp = new Date(
          item.originalRecord.dateTime
      ).getTime()

      return timestamp >= start.getTime() && timestamp <= end.getTime()
    })
  })

  const periodLabel = computed(() => {
    const { start, end } = currentPeriod.value

    return `${date.getFormatted(start, false)} - ${date.getFormatted(end, false)}`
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
    switch(currentCategory.value) {
      case PAGES.FOLLOW_UPS:
        return followUpsController.getByField(
            currentMonitoring.value as FollowUpType
        )

      case PAGES.VITAL_SIGNS:
        return vitalSignsController.getByField(
            currentMonitoring.value as VitalSignType
        )

      default:
        return null
    }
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
      monitoringData.value = []
      return
    }

    try {
      const result = await getMonitoringRecords()

      // Ignore outdated requests
      if(requestId !== fetchRequestId) return

      if(result?.success && Array.isArray(result.data)) {
        monitoringData.value = result.data as MonitoringRecord[]
      } else {
        monitoringData.value = []
        snackbar.open(result?.code as WarningCode)
      }
    } catch (err) {
      if (requestId !== fetchRequestId) return

      monitoringData.value = []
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

  // Navigate through the visible interval
  // -1: returns a week
  // 1: advances a week
  const navigatePeriod = (direction: -1 | 1) => {
    selectedWeek.value = Math.max(
        0,
        selectedWeek.value - direction
    )
  }

  // WATCHERS
  watch([currentCategory, currentMonitoring], () => { selectedWeek.value = 0 })

  watch([currentCategory, currentMonitoring, refreshKey], loadMonitoringData, { immediate: true })

  watch(monitoringData, setFormattedData, { immediate: true })
</script>