<template>
  <div class="view regular home-view overflow-hidden">
    <!-- Home View -->

    <!-- Header / Hero -->
    <header class="home-hero flex-shrink relative">
      <app-header
          :title="utils.getPageTitle(SYS_PAGE['HOME'])"
          :leftIcon="pages[SYS_PAGE.HOME].iconFill"
          :hasNotifications="false"
          :type="HEADER_TYPE['NO_BUTTON']"
          :variant="HEADER_VARIANT.TRANSPARENT"
      />

      <!-- Patient Information -->
      <section class="home-patient-card flex flex-column gap-05">
        <h1 class="home-patient-name bold-weight">
          <day-period-greetings suffix="," :inherit-color="true" />

          <br>

          <em>
            <span class="semi-bold-weight">
              {{ patient?.name ?? "" }}!
            </span>
          </em>
        </h1>

        <!-- Current Date -->
        <div class="home-patient-date">
          <app-badge
              class="capitalize-words width-fit"

              :text="date.getFullDate()"
              :icon="icons['time-line']"
              :spacing="BUTTON_PADDING.EXTRA_SMALL"

              :color="currentScheme"

              :text-font-size="BADGE_FONT_SIZE.SMALL"
          />
        </div>
      </section>
    </header>

    <!-- Main Content -->
    <main class="home-content flex flex-column flex-grow-1 width-full" style="gap: 2em;">
      <!-- Quick Access -->
      <section class="quick-access flex flex-column gap-05">
        <div class="section-title-container">
          <p class="category-title">{{ utils.getTranslate(`utils.quickAccess`) }}</p>
        </div>

        <div class="quick-access-list flex gap-15 overflow-scroll">
          <featured-button
              v-for="item in homeView.quickAccess"
              :key="item?.id"

              class="list-item"
              :icon="item.iconLine"
              :label="getQuickAccessItemTitle(item.id)"
              :to="item.href"
          />
        </div>
      </section>

      <horizontal-divider />

      <!-- Today's Medicine -->
      <section class="home-medicines flex flex-column gap-05 flex-grow-1">
        <div class="section-title-container">
          <p class="category-title">{{ utils.getTranslate(`views.${SYS_PAGE.HOME}.todaysMedicines`) }}</p>
        </div>

        <medicine-list
            :day="date.getDayNumber()"
            :medicineList="medicines"
        />
      </section>
    </main>

    <!-- Add New Medicine Button -->
    <icon-button
        :tag="BUTTON_TAG.ROUTER"
        :padding="PADDING_SIZE.SMALL"
        to="/register/medicines"
        :icon="icons['pill-add-fill']"
        class="width-fit fixed add-new-medicine-button"
    />

  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"

  import { pages, homeView } from "../locales/projectConfig"
  import { icons } from "../assets/icons/icons"

  import { currentScheme } from "../composables/useColorScheme"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useUtils } from "../composables/useUtils"
  import { useDate } from "../composables/useDate"

  import PatientController from "../controllers/PatientController"
  import WeeklyMedicineAdministrationController from "../controllers/WeeklyMedicineAdministrationController"

  import { SYS_PAGE } from "../constants/sysPages"
  import { HEADER_TYPE, HEADER_VARIANT } from "../constants/components/layouts"
  import { BUTTON_PADDING } from "../constants/components/buttons"
  import { PADDING_SIZE } from "../constants/sysStylish"
  import { BADGE_FONT_SIZE } from "../constants/components/elements"
  import { BUTTON_TAG } from "../constants/components/tags"

  import type { IFormattedMedicine } from "../interfaces/IMedicine"
  import type { IPatient } from "../interfaces/IPatient"

  import type { WarningCode } from "../types/components/layout"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppBadge from "../components/elements/AppBadge.vue"
  import FeaturedButton from "../components/buttons/FeaturedButton.vue"
  import MedicineList from "../components/lists/MedicineList.vue"
  import IconButton from "../components/buttons/IconButton.vue"
  import HorizontalDivider from "../components/elements/dividers/HorizontalDivider.vue"
  import DayPeriodGreetings from "../components/others/DayPeriodGreetings.vue"

  // COMPOSABLES
  const snackbar = useSnackbar()
  const utils = useUtils()
  const date = useDate()

  // CONTROLLERS
  const patientController = new PatientController()
  const weeklyAdministrationController = new WeeklyMedicineAdministrationController()

  // STATES
  const patient = ref<IPatient | null>(null)
  const medicines = ref<IFormattedMedicine[]>([])

  // COMPUTED
  const dayPeriodColorStyle = computed(() => {
    return utils.getCssVar(`--color-bg-${currentScheme.value}`, document.body)
  })

  // FUNCTIONS
  const getQuickAccessItemTitle = (itemId: string): string => {
    const key = `views.${SYS_PAGE.HOME}.quickAccess.${itemId}.title`
    return utils.getTranslate(key)
  }

  const loadDailyMedicines = async () => {
    try {
      medicines.value = await weeklyAdministrationController.loadDailyMedicinesByDay(date.getDayNumber()) as IFormattedMedicine[]
    } catch(err) {
      console.error("Error loading daily medicines:", err)

      medicines.value = []
      snackbar.open("DBError" as WarningCode)
    }
  }

  // MOUNTED || UNMOUNTED
  onMounted(async () => {
    const results = await Promise.all([patientController.getPatient()])

    const [patientData] = results

    await loadDailyMedicines()

    patientData.success
        ? patient.value = patientData.data as IPatient
        : snackbar.open(patientData.code as WarningCode)
  })
</script>

<style scoped>
  .home-view {
    border-radius: 0 0 var(--radius-sm) var(--radius-sm);
    background:
        linear-gradient(
            300deg,
            var(--color-bg-primary),
            color-mix(
                in srgb,
                v-bind(dayPeriodColorStyle) 40%,
                var(--color-bg-primary)
            )
      );
  }

  .home-hero:before {
    content: "";
    position: absolute;
    inset: 0;

    z-index: -1;
  }

  .home-patient-card {
    padding: 64px var(--spacing-md) 128px;
  }

  .home-content {
    z-index: 1;
    gap: 16px;
    margin-top: -32px;

    padding: var(--spacing-xl) var(--spacing-md) 200px;

    background: var(--color-bg-primary);
    border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
    box-shadow: var(--shadow-surrouding);
  }

  .add-new-medicine-button {
    bottom: 6em;
    right:  calc(1rem + env(safe-area-inset-right));

    align-self: flex-end;
    box-shadow: var(--shadow-elevation-sm);

    z-index: 8;
  }

  /* HIGH CONTRAST */
  [data-theme="highContrast"] .home-view {
    background: var(--color-bg-subtle);
    color: inherit;
  }
  [data-theme="highContrast"] .app-header {
    color: inherit;
  }
  [data-theme="highContrast"] .home-content {
    border: 2px solid var(--color-border-default);
  }
</style>
