<template>
  <div class="view regular home-view overflow-hidden">
    <!-- Home View -->

    <!-- Header / Hero -->
    <header class="home-hero flex-shrink relative">
      <AppHeader
          :title="utils.getPageTitle(PAGES['HOME'])"
          :leftIcon="pages[PAGES.HOME].iconFill"
          :hasNotifications="false"
          :type="HEADER_TYPES['NO_BUTTON']"
          :variant="HEADER_VARIANTS.TRANSPARENT"
      />

      <!-- Patient Information -->
      <section class="home-patient-card flex flex-column gap-05">
        <h1 class="home-patient-name medium-weight">
          {{ utils.getTranslate(`utils.hello`) }},
          <span class="bold-weight">{{ patient?.name ?? "" }}</span>!
        </h1>

        <!-- Current Date -->
        <div class="home-patient-date">
          <Badge
              class="capitalize-words width-fit"
              :text="date.getFullDate()"
              :icon="icons['time-fill']"
              :spacing="BUTTON_PADDING.SMALL"
          />
        </div>
      </section>
    </header>

    <!-- Main Content -->
    <main class="home-content flex flex-column flex-grow-1" style="gap: 2em;">
      <!-- Quick Access -->
      <section class="quick-access flex flex-column gap-05">
        <div class="section-title-container">
          <p class="category-title text-uppercase">{{ utils.getTranslate(`utils.quickAccess`) }}</p>
        </div>

        <div class="quick-access-list flex gap-15 overflow-scroll">
          <FeaturedItem
              v-for="item in homeView.quickAccess"
              :key="item?.id"
              class="list-item"
              :icon="item.iconLine"
              :label="getQuickAccessItemTitle(item.id)"
              :to="item.href"
          />
        </div>
      </section>

      <!-- Today's Medicine -->
      <section class="home-medicines flex flex-column gap-05 flex-grow-1">
        <div class="section-title-container">
          <p class="category-title text-uppercase">{{ utils.getTranslate(`views.${PAGES.HOME}.todaysMedicines`) }}</p>
        </div>

        <MedicineList :medicineList="medicines" />
      </section>
    </main>

    <!-- Add New Medicine Button -->
    <IconButton
        :tag="BUTTON_TAGS.ROUTER"
        :padding="PADDING_SIZE.SMALL"
        to="/register/medicines"
        :icon="icons['pill-add-fill']"
        class="width-fit fixed add-new-medicine-button"
    />

    <AppNavBar :activeItem="mainNavigationBar.find(page => page.id === PAGES.HOME)?.id" />
  </div>
</template>

<style scoped>
  .home-view {
    border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  }

  .home-hero:before {
    content: "";
    position: absolute;
    inset: 0;
    background: url("../assets/images/Mount-Talbot-Morning.jpg") top / cover no-repeat;

    z-index: -1;
  }

  .home-patient-card {
    padding:
        var(--spacing-md)
        var(--spacing-md)
        64px;
  }

  .home-content {
    z-index: 1;
    gap: 16px;
    margin-top: -24px;

    width: 100%;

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

  /* DARK MODE */
  .dark .home-hero:before {
    background:
        linear-gradient(var(--alpha-black-40), var(--alpha-black-40)),
        url("../assets/images/Mount-Talbot-Morning.jpg") top / cover no-repeat;
  }

  /* HIGH CONTRAST */
  .highContrast .home-hero {
    background: var(--color-bg-subtle);
    color: inherit;
  }
  .highContrast .app-header {
    color: inherit;
  }
  .highContrast .home-content {
    border: 2px solid var(--color-border-default);
  }
</style>

<script setup lang="ts">
  import { onMounted, ref } from "vue"
  import { mainNavigationBar, pages, homeView } from "../locales/projectConfig"
  import { icons } from "../assets/icons/icons"

  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useUtils } from "../composables/useUtils"
  import { useDate } from "../composables/useDate"

  import PatientController from "../controllers/PatientController"
  import WeeklyMedicineAdministrationController from "../controllers/WeeklyMedicineAdministrationController"

  import { PAGES } from "../constants/sysPages"
  import { HEADER_TYPES, HEADER_VARIANTS } from "../constants/components/layouts"
  import { BUTTON_PADDING, BUTTON_TAGS } from "../constants/components/buttons"
  import { PADDING_SIZE } from "../constants/sysStyling"

  import type { IFormattedMedicine } from "../interfaces/IMedicine"
  import type { IPatient } from "../interfaces/IPatient"

  import type { WarningCode } from "../types/components/feedback"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppNavBar from "../components/layout/AppNavBar.vue"
  import Badge from "../components/elements/Badge.vue"
  import FeaturedItem from "../components/elements/FeaturedItem.vue"
  import MedicineList from "../components/features/MedicineList.vue"
  import IconButton from "../components/buttons/IconButton.vue"

  // COMPOSABLES
  const snackbar = useSnackbar()
  const utils = useUtils()
  const date = useDate()

  // COMPUTED PROPERTIES

  // CONTROLLERS
  const patientController = new PatientController()
  const weeklyAdministrationController = new WeeklyMedicineAdministrationController()

  // STATES
  const patient = ref<IPatient | null>(null)
  const medicines = ref<IFormattedMedicine[]>([])

  // FUNCTIONS
  const getQuickAccessItemTitle = (itemId: string): string => {
    const key = `views.${PAGES.HOME}.quickAccess.${itemId}.title`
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