<template>
  <div class="view regular">
    <!-- Monitoring Overview -->
    <!-- Here you can manage a specific Follow Ups and Vital Signs monitoring, like body temperature, or sleep quality -->

    <template v-if="pageExists">
      <app-header :title="utils.getPageTitle(currentMonitoring as string)" />

      <main class="main regular gap-1">

        <!-- Period Navigation -->
        <div class="chart-navigation flex align-center justify-between gap-1">
          <icon-button
              :icon="icons['chevron-left']"
              :variant="ICON_BTN_VARIANT.SUBTLE"
              size="25px"
              @click="navigatePeriod(-1)"
          />

          <div class="chart-navigation-title flex flex-column align-center gap-05">
            <h2 class="section-title text-center">
              {{ periodLabel }}
            </h2>

            <app-badge
                :text="`${weeklyFormattedData.length} ${utils.getTranslate(`utils.measurements`)}`"
            />
          </div>

          <icon-button
              :icon="icons['chevron-right']"
              size="25px"

              :variant="ICON_BTN_VARIANT.SUBTLE"
              :disabled="selectedWeekOffset === 0"

              @click="navigatePeriod(1)"
          />
        </div>

        <template v-if="weeklyFormattedData.length">

          <!-- Chart Section -->
          <section
              v-if="currentCategory === SYS_PAGE.VITAL_SIGNS"
              class="chart-section flex flex-column gap-1"
          >
            <vital-signs-chart
                :type="currentMonitoring as string"
                :records="weeklyMonitoringData"
            />
          </section>

          <!-- Monitoring Item List Section -->
          <transition name="list-transition" mode="out-in" appear>
            <section
                class="main-section regular gap-1"
                :key="selectedWeekOffset"
            >
              <component
                :is="currentContainerComponent"
              >
                <component
                  :is="currentMonitoringItemComponent"

                  v-for="item in weeklyFormattedData"
                  :key="item.id"

                  v-bind="monitoring.getItemCardProps(item)"

                  @delete="handleDelete(item)"
                />
              </component>
            </section>
          </transition>
        </template>

        <!-- FallBack Section -->
        <fallback-card
            v-else
            class="main-section center"
        />
      </main>
    </template>

    <template v-else>
      <app-fallback />
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed, defineAsyncComponent, ref, watch } from "vue"
  import { icons } from "../assets/icons/icons"

  import { useI18n } from "vue-i18n"
  import { useUtils } from "../composables/useUtils"
  import { useConfirmPopup } from "../composables/components/useConfirmPopup"
  import { useUnitSystem } from "../composables/useUnitSystem"
  import { useMonitoring } from "../composables/components/views/useMonitoring"
  import { useRoute } from "vue-router"

  import { SYS_PAGE } from "../constants/sysPages"
  import { ICON_BTN_VARIANT } from "../constants/components/buttons"

  import type { TranslatableUnitItem }  from "../types/sysUnits"
  import type { MonitoringRecord } from "../types/sysPages"

  import type { FormattedMonitoringItem } from "../interfaces/components/IMonitoring"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFallback from "./AppFallback.vue"
  import IconButton from "../components/buttons/IconButton.vue"
  import AppBadge from "../components/elements/AppBadge.vue"
  import FallbackCard from "../components/card/FallbackCard.vue"

  // DYNAMIC IMPORTS
  const VitalSignsChart = defineAsyncComponent(() => import("../components/dashboard/monitoring/VitalSignsChart.vue"))

  // COMPOSABLES
  const { t } = useI18n()
  const confirmPopup = useConfirmPopup()
  const utils = useUtils()
  const unit = useUnitSystem()
  const route = useRoute()

  // STATES
  const selectedWeekOffset = ref<number>(0)
  const monitoringData = ref<MonitoringRecord[]>([])
  const formattedData = ref<FormattedMonitoringItem[]>([])

  // PAGE COMPUTED PROPERTIES
  const currentCategory = computed<string | null>(() => utils.getCurrentPageCategory())
  const currentMonitoring = computed<string | null>(() => {
    const monitoring = route.params.monitoring

    return typeof monitoring === "string"
        ? monitoring
        : null
  })

  // DYNAMIC COMPOSABLES
  const monitoring = useMonitoring(currentCategory, currentMonitoring)

  // COMPUTED PROPERTIES
  const currentPeriod = computed(() => monitoring.getCurrentPeriod(selectedWeekOffset.value))

  const currentContainerComponent = computed(() => {
    return monitoring.getContainerComponent()
  })

  const currentMonitoringItemComponent = computed(() => {
    return monitoring.getItemCardComponent()
  })

  const pageExists = computed(() => monitoring.monitoringPageExists())

  const periodLabel = computed(() => monitoring.getPeriodLabel(currentPeriod.value.start, currentPeriod.value.end))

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
      description: await monitoring.formatItemDescription(item),
      type: item.record,
      originalRecord: { ...item }
    }
  }

  // DELETE
  // Opens the confirmation popup to delete an item
  const handleDelete = (item: FormattedMonitoringItem): void => {
    const category = currentCategory.value

    const itemCategory = category === SYS_PAGE.VITAL_SIGNS
        ? utils.getTranslate("utils.vitalSign")
        : utils.getTranslate("utils.followUp")

    const title = t(
        "confirmPopupTemplates.deleteConfirm.title",
        { item: itemCategory.toLocaleLowerCase() }
    ) + "?"

    confirmPopup.open(
        title,
        null,
        () => handleDeleteConfirmed(item)
    )
  }

  const handleDeleteConfirmed = async (item: FormattedMonitoringItem): Promise<void> => {
    monitoringData.value = await monitoring.handleDeleteConfirmed(item)
  }

  // Navigate through the visible interval
  // -1: returns a week
  // 1: advances a week
  const navigatePeriod = (direction: -1 | 1) => {
    selectedWeekOffset.value = Math.max(
        0,
        selectedWeekOffset.value - direction
    )
  }

  // WATCHERS
  watch([currentCategory, currentMonitoring], async ([category, monitoringLabel], _, onCleanup) => {
    selectedWeekOffset.value = 0

    monitoringData.value = []
    formattedData.value = []

    let isCancelled = false

    onCleanup(() => {
      isCancelled = true
    })

    const result = await monitoring.loadMonitoringData()

    if(isCancelled) return

    monitoringData.value = result
  },
      { immediate: true }
  )

  watch(monitoringData, async (records, _, onCleanup) => {
    let isCancelled = false

    onCleanup(() => {
      isCancelled = true
    })

    const result = await Promise.all(records.map(formatMonitoringRecord))

    if(isCancelled) return

    formattedData.value = result
  }, { immediate: true })
</script>

<style scoped>
  .chart-navigation-title {
    background: var(--color-bg-subtle);
    width: fit-content;

    padding: var(--spacing-md);
    border-radius: var(--radius-md);

    box-shadow: var(--shadow-surrouding);

    border: 1px solid var(--color-border-default-subtle);
  }

  .section-title {
    font-family: var(--font-mono);
    font-size: var(--font-body-lg);
  }

  .list-transition-enter-active,
  .list-transition-leave-active {
    transition:
        opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .list-transition-enter-from,
  .list-transition-leave-to {
    opacity: 0;
    transform: translateY(8px);
  }
</style>