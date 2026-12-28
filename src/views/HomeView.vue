<template>
  <div class="view regular">
    <!-- Home View -->

    <header class="home-header">
      <div class="home-patient-card flex gap-1 align-center">
        <icon-with-background
            :icon="icons['logo-fill']"
            :color="currentScheme"
            size="20px"
        />

        <div class="flex flex-column gap-03">
          <p class="text-uppercase medium-weight" style="color: var(--color-text-brand); font-size: var(--font-caption)">
            {{ date.getFullDate("short") }}
          </p>

          <h3 class="header-title">
            {{ computedGreetings }}, {{ patient?.name ?? "" }}!
          </h3>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main regular gap-15">

      <!-- Quick Access -->
      <section
          v-if="!isLoading"
          class="quick-access flex flex-column gap-05"
      >

        <div class="section-title-container flex gap-1 justify-between">
          <p class="category-title">{{ utils.getTranslate(`utils.quickAccess`) }}</p>
          <edit-link href="/customize/quickAccess" />
        </div>

        <div class="quick-access-list flex gap-1 overflow-scroll">
          <action-button-colorful
              v-for="item in translatedSelectedItems"
              :key="item?.id"

              :tag="BUTTON_TAG.ROUTER"
              :to="item.href"

              :title="item.title"
              :title-font-size="BUTTON_FONT_SIZE.SMALL"

              :leftIcon="item.iconLine"
              left-icon-size="25px"
              :left-icon-border-radius="BORDER_RADIUS.FULL"
              :color="item.color"

              :padding="BUTTON_PADDING.EXTRA_SMALL"
              :border-radius="BORDER_RADIUS.FULL"

              class="flex-shrink"
              style="padding-left: var(--spacing-2xs); padding-right: var(--spacing-md);"
          />
        </div>
      </section>

      <horizontal-divider />

      <div class="daily-medicines-container flex flex-column gap-1">
        <div class="section-title-container">
          <p class="category-title">
            {{ utils.getTranslate(`views.${SYS_PAGE.HOME}.todaysMedicines`) }}
          </p>
        </div>

        <section class="daily-medicines-resume flex gap-1">

          <!-- Medicine Chart -->
          <div class="chart-container">
            <medication-progress-chart
                :administered="administeredMedicinesCount"
                :total="totalMedicinesCount"
            />
          </div>

          <!-- Today's Medicine -->
          <div class="home-medicines flex flex-column gap-05 flex-grow-1">
            <medicine-list
                :day="date.getDayNumber()"
                :medicineList="medicines"
                @refresh="loadMedicines"
            />
          </div>
        </section>
      </div>
    </main>

    <!-- Add New Medicine Button -->
    <action-button
        :tag="BUTTON_TAG.ROUTER"
        :to="`/${SYS_PAGE.REGISTER}/${SYS_PAGE.MEDICINES}`"

        :left-icon="icons.add"
        :title="utils.getTranslate(`views.${SYS_PAGE.HOME}.newMedicine`)"
        :title-font-size="BUTTON_FONT_SIZE.MEDIUM"

        class="width-fit fixed add-new-medicine-button"
    />
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"

  import { icons } from "../assets/icons/icons"

  import { currentScheme } from "../composables/useColorScheme"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useUtils } from "../composables/useUtils"
  import { useDate } from "../composables/useDate"
  import { useWeeklyMedications } from "../composables/useWeeklyMedications"
  import { useQuickAccess } from "../composables/components/useQuickAccess"

  import PatientController from "../controllers/PatientController"

  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_FONT_SIZE, BUTTON_PADDING } from "../constants/components/buttons"
  import { BORDER_RADIUS } from "../constants/sysStylish"
  import { BUTTON_TAG } from "../constants/components/tags"

  import type { IFormattedMedicine } from "../interfaces/database/IMedicine"
  import type { IPatient } from "../interfaces/database/IPatient"

  import type { WarningCode } from "../types/components/layout"
  import type { QuickAccessItem } from "../types/components/quickAccess"

  import MedicineList from "../components/lists/MedicineList.vue"
  import ActionButtonColorful from "../components/buttons/ActionButtonColorful.vue"
  import IconWithBackground from "../components/icons/IconWithBackground.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import HorizontalDivider from "../components/elements/dividers/HorizontalDivider.vue"
  import MedicationProgressChart from "../components/dashboard/MedicationProgressChart.vue"
  import EditLink from "../components/elements/others/EditLink.vue"

  // COMPOSABLES
  const snackbar = useSnackbar()
  const utils = useUtils()
  const date = useDate()
  const weeklyMedications = useWeeklyMedications()
  const quickAccess = useQuickAccess()

  // CONTROLLERS
  const patientController = new PatientController()

  // STATES
  const patient = ref<IPatient | null>(null)
  const medicines = ref<IFormattedMedicine[]>([])
  const quickAccessList = ref<QuickAccessItem[]>([])
  const isLoading = ref<boolean>(false)

  // COMPUTED
  const computedGreetings = computed(() => {
    const dayPeriodLabel = date.getDayPeriod()

    return utils.getTranslate(`dayPeriod.${dayPeriodLabel}.greetings`)
  })

  const totalMedicinesCount = computed(() => medicines.value.length)

  const translatedSelectedItems = computed(() =>
      quickAccessList.value.map(item => ({
        data: item,
        ...quickAccess.getItemTranslated(item),
      }))
  )

  // FUNCTIONS
  const loadItems = async () => {
    isLoading.value = true

    try {
      const result = await quickAccess.loadItems()

      quickAccessList.value = result.selected as QuickAccessItem[]
    } finally {
      isLoading.value = false
    }
  }

  const loadMedicines = async () => {
    medicines.value = await weeklyMedications.getTodayMedications()
  }

  const administeredMedicinesCount = computed(() => {
    return medicines.value.filter(medicine => !!medicine.administeredAt).length
  })

  // MOUNTED || UNMOUNTED
  onMounted(async () => {
    loadItems()

    const results = await Promise.all([patientController.getPatient()])

    const [patientData] = results

    await loadMedicines()

    patientData.success
        ? patient.value = patientData.data as IPatient
        : snackbar.open(patientData.code as WarningCode)
  })
</script>

<style scoped>
  .home-patient-card {
    padding: var(--spacing-md);
    padding-bottom: var(--spacing-lg);
    margin-bottom: 2em;

    background: linear-gradient(to bottom, var(--color-bg-secondary), var(--color-bg-primary));
  }

  .daily-medicines-container {
    container-type: inline-size;
  }

  .daily-medicines-resume {
    flex-direction: row;
    flex-wrap: nowrap;
    gap: var(--spacing-md);
  }

  .home-header {
    font-family: var(--font-condensed);
  }

  .chart-container {
    padding: var(--spacing-lg);
    border-radius: var(--radius-md);
    background: var(--color-bg-subtle);

    box-shadow: var(--shadow-surrouding);

    flex: 1 1 450px;
    min-width: 0;
    max-width: 450px;
    height: 250px;
  }

  .home-medicines {
    flex: 1 1 300px;
    min-width: 0;
  }

  @container (max-width: 1024px) {
    .daily-medicines-resume {
      flex-direction: column;
    }

    .chart-container {
      width: 100%;
      max-width: none;
      flex-basis: auto;
    }
  }

  .add-new-medicine-button {
    bottom: 6em;
    right: calc(1rem + env(safe-area-inset-right));

    align-self: flex-end;
    box-shadow: var(--shadow-elevation-md);

    z-index: 8;
  }
</style>
