<template>
  <div class="view regular">
    <!-- Patient Data View -->
    <!-- Here you can manage patient's data and execute some system actions -->

    <app-header
        :title="utils.getPageTitle(SYS_PAGE['PATIENT_DATA'])"
        :leftIcon="pages[SYS_PAGE.PATIENT_DATA].iconLine"
        :hasNotifications="false"
        :type="HEADER_TYPE['NO_BUTTON']"
    />

    <main class="main flex flex-column gap-15">
      <!-- Patient Data Resume -->
      <section class="main-section regular gap-15">
        <div
            v-if="patient"
            class="patient-info flex gap-05 align-center"
        >
          <app-icon
              :icon="icons['id-badge-fill']"
              size="30px"
          />

          <div class="flex flex-column">
            <h3>{{ patient.name }}</h3>
            <p>{{ age }} {{ utils.getTranslate("utils.years") }} • {{ utils.getOptionTranslate("bloodType", `${patient.bloodType}`) }}</p>
          </div>
        </div>
      </section>

      <!-- Actions List -->
      <section class="main-section regular gap-15">
        <div
            v-for="category in patientDataView.categories"
            :key="category.id"
            class="flex flex-column gap-05"
        >
          <p class="category-title text-uppercase">{{ getCategoryTitle(category.id) }}</p>

          <card-button-list>
            <card-button
                v-for="button in category.buttons"
                :key="button.id"

                :tag="BUTTON_TAG.ROUTER"
                :to="button.href"

                :title="getButtonTitle(button.id)"
                :top-icon="button.iconFill"
                :top-icon-color="button.color"

                :variant="ACTION_BUTTON_VARIANT.SUBTLE"
            />
          </card-button-list>
        </div>
      </section>

      <!-- Reset Data Router Button -->
      <section class="main-section regular gap-1">
        <action-button
            v-if="patientDataView.delete"
            :tag="BUTTON_TAG.ROUTER"
            :to="`${patientDataView.delete.href}`"
            :leftIcon="patientDataView.delete.iconFill"
            :variant="ACTION_BUTTON_VARIANT.DESTRUCTIVE"
            :title="utils.getTranslate(`utils.deleteAccount`)"
            :padding="BUTTON_PADDING.MEDIUM"
            :shadowFocus="true"
            class="width-fit"
            style="align-self: flex-start"
        />
      </section>
    </main>

    <app-nav-bar :activeItem="mainNavigationBar.find(page => page.id === SYS_PAGE.PATIENT_DATA)?.id" />
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"
  import { icons } from "../assets/icons/icons"
  import { mainNavigationBar, pages, patientDataView } from "../locales/projectConfig"

  import { SYS_PAGE } from "../constants/sysPages"
  import { ACTION_BUTTON_VARIANT, BUTTON_PADDING } from "../constants/components/buttons"
  import { HEADER_TYPE } from "../constants/components/layouts"
  import { BUTTON_TAG } from "../constants/components/tags"

  import { useUtils } from "../composables/useUtils"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useDate } from "../composables/useDate"

  import type { WarningCode } from "../types/components/layout"

  import PatientController from "../controllers/PatientController"

  import type { IPatient } from "../interfaces/IPatient"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppNavBar from "../components/layout/AppNavBar.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import AppIcon from "../components/icons/AppIcon.vue"
  import CardButton from "../components/buttons/CardButton.vue"
  import CardButtonList from "../components/lists/CardButtonList.vue"

  // COMPOSABLES
  const utils = useUtils()
  const snackbar = useSnackbar()
  const date = useDate()

  // CONTROLLERS
  const patientController = new PatientController()
  const patient = ref<IPatient | null>(null)

  // COMPUTED PROPERTIES

  const age = computed<number | null>(() => { // Patient age
    return date.getAge(new Date((patient.value as IPatient).birthDate))
  })

  // FUNCTIONS
  const getButtonTitle = (buttonId: string): string => {
    const key = `pageTitle.${buttonId}`
    return utils.getTranslate(key)
  }

  const getCategoryTitle = (categoryId: string): string => {
    const key = `views.${SYS_PAGE.PATIENT_DATA}.${categoryId}.title`
    return utils.getTranslate(key)
  }

  // MOUNTED || UNMOUNTED
  onMounted(async () => {
    const result = await patientController.getPatient()

    // Update frontend patient data
    if(result.success) {
      patient.value = result.data as IPatient
    } else {
      snackbar.open(result.code as WarningCode)
    }
  })
</script>

<style scoped>
  .patient-info {
    padding: var(--spacing-md);
    border-radius: var(--radius-sm);
    background: var(--color-bg-brand) url("../assets/images/lm-doodles.svg") center / cover;

    box-shadow: var(--shadow-elevation-md);

    color: var(--color-text-btn-brand);
  }

  .patient-info p {
    font-size: var(--font-body-sm);
    font-weight: var(--medium-weight);
    color: var(--color-text-btn-brand-subtle);
  }

  /* DARK MODE */
  [data-theme="dark"] .patient-info {
    background: var(--color-bg-brand) url("../assets/images/dm-doodles.svg") center / cover;
  }

  /* HIGH CONTRAST */
  [data-theme="highContrast"] .patient-info,
  [data-theme="highContrast"]  .patient-info p {
    color: var(--color-text-inverse);
  }
</style>
