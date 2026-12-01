<template>
  <div class="view regular">
    <!-- Patient Data View -->
    <!-- Here you can manage patient's data and execute some system actions -->
    <Snackbar
        :isActive="isSnackbarOpen"
        :message="snackbar.data.message"
        :type="snackbar.data.type || undefined"
        @click="snackbar.clear"
    />

    <AppHeader
        :title="utils.getPageTitle(PAGES['PATIENT_DATA'])"
        :leftIcon="pages[PAGES.PATIENT_DATA].iconLine"
        :hasNotifications="false"
        :type="HEADER_TYPES['NO_BUTTON']"
    />

    <main class="main flex flex-column gap-15">
      <!-- Patient Data Resume -->
      <section class="main-section regular gap-15">
        <div
            v-if="patient"
            class="patient-info flex gap-05 align-center"
        >
          <Icon :icon="icons['emphatize-fill']" size="30px" />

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

          <GroupedContainer>
            <ActionButton
                v-for="button in category.buttons"
                :key="button.id"

                :leftIcon="button.iconLine"
                leftIconSize="20px"

                :rightIcon="icons['chevron-right']"
                rightIconSize="15px"

                :title="getButtonTitle(button.id)"

                :tag="BUTTON_TAGS.ROUTER"
                :to="button.href"

                :variant="ACTION_BUTTON_VARIANTS.SUBTLE"
                :borderRadius="BORDER_RADIUS.NONE"
                :padding="BUTTON_PADDING.LARGE"
            />
          </GroupedContainer>
        </div>
      </section>

      <!-- Reset Data Router Button -->
      <section class="main-section regular gap-1">
        <ActionButton
            v-if="patientDataView.delete"
            :tag="BUTTON_TAGS.ROUTER"
            :to="`${patientDataView.delete.href}`"
            :leftIcon="patientDataView.delete.iconFill"
            :variant="ACTION_BUTTON_VARIANTS.DESTRUCTIVE"
            :title="utils.getTranslate(`utils.deleteAccount`)"
            :padding="BUTTON_PADDING.MEDIUM"
            :shadowFocus="true"
            class="width-fit"
            style="align-self: flex-end"
        />
      </section>
    </main>

    <AppNavBar :activeItem="mainNavigationBar.find(page => page.id === PAGES.PATIENT_DATA)?.id" />
  </div>
</template>

<style scoped>
  .patient-info {
    padding: var(--spacing-md);
    border-radius: var(--radius-sm);
    background: var(--color-bg-brand) url("../assets/images/lm-doodles.svg") center / cover;

    color: var(--color-text-brand);
  }

  .patient-info p {
    font-size: var(--font-body-sm);
    font-weight: var(--medium-weight);
    color: var(--color-text-brand);
  }

  /* DARK MODE */
  .dark .patient-info {
    background: var(--color-bg-brand) url("../assets/images/dm-doodles.svg") center / cover;
  }


  /* HIGH CONTRAST */
  .highContrast .patient-info,
  .highContrast .patient-info p {
    color: var(--color-text-inverse);
  }
</style>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"
  import { icons } from "../assets/icons/icons"
  import { mainNavigationBar, pages, patientDataView } from "../locales/projectConfig"

  import { PAGES } from "../constants/sysPages"
  import { ACTION_BUTTON_VARIANTS, BUTTON_PADDING, BUTTON_TAGS } from "../constants/components/buttons"
  import { HEADER_TYPES } from "../constants/components/appHeader"
  import { BORDER_RADIUS } from "../constants/spacing"

  import { useUtils } from "../composables/useUtils"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useDate } from "../composables/useDate"

  import PatientController from "../controllers/PatientController"

  import type { IPatient } from "../interfaces/IPatient"
  import type { WarningCode } from "../types/components/feedback"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppNavBar from "../components/layout/AppNavBar.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import Icon from "../components/icons/Icon.vue"
  import Snackbar from "../components/feedback/Snackbar.vue"
  import GroupedContainer from "../components/features/GroupedContainer.vue"

  // COMPOSABLES
  const utils = useUtils()
  const snackbar = useSnackbar()
  const date = useDate()

  // CONTROLLERS
  const patientController = new PatientController()
  const patient = ref<IPatient | null>(null)

  // COMPUTED PROPERTIES
  const isSnackbarOpen = computed<boolean>(() => snackbar.isActive.value)

  const age = computed<number | null>(() => { // Patient age
    return date.getAge(new Date((patient.value as IPatient).birthDate))
  })

  // FUNCTIONS
  const getButtonTitle = (buttonId: string): string => {
    const key = `pageTitle.${buttonId}`
    return utils.getTranslate(key)
  }

  const getCategoryTitle = (categoryId: string): string => {
    const key = `views.${PAGES.PATIENT_DATA}.${categoryId}.title`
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