<template>
  <div class="view regular">
    <!-- Manage View -->
    <!--
      Here you can manage patient's:
        - Doctors
        - Caregivers
        - Medicines
        - Allergies
        - Health Plans
        - Emergency Contacts
    -->
    <template v-if="pageExists">
      <form-dialog
          :isOpen="isFormOpen"
          :popupRef="formPopup.popupRef"
          :template="formTemplate"
          :inputValue="formValues"
          :dynamicData="dynamicData"
          @submitForm="handleSubmit"
      />

      <app-header :title="utils.getPageTitle(currentCategory as string)" />

      <main class="main regular gap-2">
        <!-- Registries List -->
        <section v-if="formattedData.length > 0" class="main-section regular gap-1">
          <div class="section-title-container">
            <h2 class="section-title text-muted">{{ getCategoryTitle(currentCategory as string) }}</h2>
          </div>

          <grouped-container>
            <monitoring-button
              v-for="item in formattedData"
              :key="item.id"

              :title="item.title"
              :description="[item.description as string]"

              @open-dialog="handleButtonAction(item, $event)"
              @delete="handleDelete(item)"
            />
          </grouped-container>
        </section>

        <fallback-card
          v-else
          class="main-section center"
        />
      </main>
      <app-footer :page="String(currentCategory)" />
    </template>

    <template v-else>
      <app-fallback />
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from "vue"

  import { formTemplates } from "../locales/projectConfig"

  import { MANAGE_PAGE, SYS_PAGE } from "../constants/sysPages"
  import { FORM_TYPE } from "../constants/components/forms"

  import type { FormValues, FormContext } from "../types/components/forms"
  import type { ManagePageType } from "../types/sysPages"

  import { useRoute } from "vue-router"
  import { useUtils } from "../composables/useUtils"
  import { useI18n } from "vue-i18n"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useForm } from "../composables/components/useForm"
  import { useDate } from "../composables/useDate"
  import { useConfirmPopup } from "../composables/components/useConfirmPopup"
  import { useFormPopup } from "../composables/components/useFormPopup"

  import MedicineController from "../controllers/MedicineController"
  import CaregiverController from "../controllers/CaregiverController"
  import HealthPlanController from "../controllers/HealthPlanController"
  import DoctorController from "../controllers/DoctorController"
  import AllergyController from "../controllers/AllergyController"
  import EmergencyContactController from "../controllers/EmergencyContactController"

  import type { ICaregiver } from "../interfaces/ICaregiver"
  import type { IHealthPlan } from "../interfaces/IHealthPlan"
  import type { IDoctor } from "../interfaces/IDoctor"
  import type { IAllergy } from "../interfaces/IAllergy"
  import type { IEmergencyContact } from "../interfaces/IEmergencyContact"
  import type { IMedicine } from "../interfaces/IMedicine"
  import type { FormPopupTemplate } from "../interfaces/IForm"

  import type { WarningCode } from "../types/components/layout"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFallback from "./AppFallback.vue"
  import AppFooter from "../components/layout/AppFooter.vue"
  import FormDialog from "../components/layout/popup/FormDialog.vue"
  import GroupedContainer from "../components/lists/GroupedContainer.vue"
  import MonitoringButton from "../components/buttons/MonitoringButton.vue"
  import FallbackCard from "../components/card/FallbackCard.vue"

  // TYPES & INTERFACES
  interface FormattedItem {
    id: number | undefined
    title: string
    description?: string
  }

  // COMPOSABLES
  const { t } = useI18n()
  const route = useRoute()
  const form = useForm()
  const utils = useUtils()
  const snackbar = useSnackbar()
  const date = useDate()
  const confirmPopup = useConfirmPopup()
  const formPopup = useFormPopup()

  // COMPUTED PROPERTIES
  const isFormOpen = computed<boolean>(() => formPopup.isOpen.value)
  const formTemplate = computed(() => formPopup.template.value as FormPopupTemplate)
  const formValues = computed(() => formPopup.values.value as FormValues)

  const currentCategory = computed<string | null>(() => {
    const category = route.params.category

    if (typeof category !== "string") return null

    return category !== "string" ? category : null
  })

  // CONTROLLERS
  const medicineController = new MedicineController()
  const caregiverController = new CaregiverController()
  const healthPlanController = new HealthPlanController()
  const doctorController = new DoctorController()
  const allergyController = new AllergyController()
  const emergencyContactController = new EmergencyContactController()

  // STATES
  const caregivers = ref<ICaregiver[]>([])
  const healthPlans = ref<IHealthPlan[]>([])
  const doctors = ref<IDoctor[]>([])
  const allergies = ref<IAllergy[]>([])
  const emergencyContacts = ref<IEmergencyContact[]>([])
  const medicines = ref<IMedicine[]>([])
  const medicinesList = ref([])

  const categoryConfig = {
    [SYS_PAGE.MEDICINES]: {
      controller: medicineController,
      setData: (data: IMedicine[]) => medicines.value = data
    },
    [SYS_PAGE.CAREGIVERS]: {
      controller: caregiverController,
      setData: (data: ICaregiver[]) => caregivers.value = data
    },
    [SYS_PAGE.DOCTORS]: {
      controller: doctorController,
      setData: (data: IDoctor[]) => doctors.value = data
    },
    [SYS_PAGE.EMERGENCY_CONTACTS]: {
      controller: emergencyContactController,
      setData: (data: IEmergencyContact[]) => emergencyContacts.value = data
    },
    [SYS_PAGE.ALLERGIES]: {
      controller: allergyController,
      setData: (data: IAllergy[]) => allergies.value = data
    },
    [SYS_PAGE.HEALTH_PLANS]: {
      controller: healthPlanController,
      setData: (data: IHealthPlan[]) => healthPlans.value = data
    }
  }

  type CategoryKey = keyof typeof categoryConfig

  // Returns the configuration for the selected category
  const getCategoryConfig = (category: string | null) => {
    if (!category || !(category in categoryConfig)) return null

    return categoryConfig[category as CategoryKey]
  }

  // COMPUTED PROPERTIES
  const dynamicData = computed(() => ({
    medicines: medicinesList.value
  }))

  // Verify if selected manage page exists
  const pageExists = computed<boolean>(() => {
    const rawId = currentCategory.value

    if(!rawId) return false

    return MANAGE_PAGE.includes(rawId as ManagePageType)
  })

  // Formatting each category item data
  const formattedData = computed<FormattedItem[]>( () => {
    switch(currentCategory.value) {
      case SYS_PAGE.CAREGIVERS:
        return caregivers.value.map(caregiver => ({
          id: caregiver._id,
          title: caregiver.name,
          description: getDescription([
              caregiver.phone,
              date.getFormatted(caregiver.startDate, false)
          ])
        }))

      case SYS_PAGE.DOCTORS:
        return doctors.value.map(doctor => ({
          id: doctor._id,
          title: doctor.name,
          description: getDescription([
              utils.getOptionTranslate("speciality", `${doctor.speciality}`),
              doctor.phone
          ])
        }))

      case SYS_PAGE.ALLERGIES:
        return allergies.value.map(allergy => ({
          id: allergy._id,
          title: allergy.name
        }))

      case SYS_PAGE.MEDICINES:
        return medicines.value.map(medicine => ({
          id: medicine._id,
          title: medicine.name
              + (medicine.routeAdmin ? ` (${utils.getOptionTranslate("routeAdmin", `${medicine.routeAdmin}`)})` : ""
          ),
          description: getDescription([
            medicine.observations,
            joinTimes(medicine.administrationTimes)
          ])
        }))

      case SYS_PAGE.HEALTH_PLANS:
        return healthPlans.value.map(plan => ({
          id: plan._id,
          title: plan.name
        }))

      case SYS_PAGE.EMERGENCY_CONTACTS:
        return emergencyContacts.value.map(contact => ({
          id: contact._id,
          title: contact.name,
          description: getDescription([
            utils.getOptionTranslate(
                "kinship",
                `${contact.kinship}`
            ),
            contact.phone
          ])
        }))
      default:
        return []
    }
  })

  // FUNCTIONS
  // Loads the selected category data from database
  const loadCategoryData = async (category: string) => {
    const config = getCategoryConfig(category)

    if(!config) return

    const result = await config.controller.getAll()

    if(!result?.success) {
      snackbar.open((result?.code || "DBError") as WarningCode)
      return
    }

    config.setData(result.data as never)
  }

  // Returns joined description
  const getDescription = (parts: (string | number | undefined | null)[]): string => {
    return parts.filter(Boolean).join(" • ")
  }

  // Returns the joined times sorted
  const joinTimes = (parts: string[] = []): string => {
    const sortedParts = date.sortTimes(parts)

    return sortedParts
        .map(
            time => date.getNumericHour(
                date.timeToDate(time)
            )
        )
        .join(", ")
  }

  // Returns the translated current category title
  const getCategoryTitle = (currentCategory: string): string => {
    const key = `views.${currentCategory}.categories.registers.title`
    return utils.getTranslate(key)
  }

  // Opens the confirmation popup to delete an item
  const handleDelete = (item: FormattedItem): void => {
    const title = t(`confirmPopupTemplates.deleteConfirm.title`, { item: item.title }) + "?"
    confirmPopup.open(title, null, () => handleDeleteConfirmed(item))
  }

  // Executes the database query to delete an item
  const handleDeleteConfirmed = async (item: FormattedItem): Promise<void> => {
    const config = getCategoryConfig(currentCategory.value)

    if(!config || item.id === undefined) return

    const result = await config.controller.delete(item.id)

    if(!result) return

    if(!result.success) {
      snackbar.open((result.code || "DBError") as WarningCode)
      return
    }

    const newData = await config.controller.getAll()

    if(!newData?.success) {
      snackbar.open((newData?.code || "DBError") as WarningCode)
      return
    }

    if(result.success) {
      config.setData(newData.data as never)
      snackbar.open((result.code || "DBError") as WarningCode)
    }
  }

  // Executes the database update query for the selected item
  const handleSubmit = async (formData: Record<string, unknown>) => {
    const context = formPopup.context.value as FormContext | null

    if(!context || !context.itemId) return

    const config = getCategoryConfig(currentCategory.value)

    if(!config) return

    const itemId = context.itemId as number
    const cleanData = JSON.parse(JSON.stringify(formData))

    const result = await config.controller.update(itemId, cleanData)

    if(!result) return

    if(!result.success) {
      snackbar.open((result.code || "DBError") as WarningCode)
      return
    }

    const newData = await config.controller.getAll()

    if(!newData?.success) {
      snackbar.open((newData?.code || "DBError") as WarningCode)
      return
    }

    if(result.success) {
      config.setData(newData.data as never)
      snackbar.open((result.code || "DBError") as WarningCode)
    }

    formPopup.close()
  }

  /**
   * - Triggers the current event target (Prevents the popup from closing unexpectedly)
   * - Defines the database data source
   * - Defines the template data (`popupTemplate`) to be displayed in the popup
   * - Defines the popup context (`sectionId` and `fieldId`) needed to access the corret database table and attribute. Example: `categoryId` = "patient" and `fieldId` = "birthDate"
   **/
  const handleButtonAction = async (button: FormattedItem, event: Event) => {
    formPopup.triggerRef.value = event.currentTarget as HTMLElement

    const popupTemplate = formTemplates.find(item => item.id === currentCategory.value) ?? null

    if(!popupTemplate) {
      snackbar.open("ItemNotFound" as WarningCode)
      return
    }

    const config = getCategoryConfig(currentCategory.value)

    if(!config || button.id === undefined) return

    let result = await config.controller.getById(button.id)

    if(!result?.success || !result.data) {
      snackbar.open((result?.code || "DBError") as WarningCode)
      return
    }

    const currentItem = result.data

    const currentInputValues = form.getInputValue(
        currentItem as any,
        popupTemplate as FormPopupTemplate,
        "_id"
    )

    const context = {
      sectionId: currentCategory.value,
      itemId: currentItem._id,
      fieldId: button.id,
      idKey: "_id"
    }

    formPopup.open(
        popupTemplate,
        currentInputValues as FormValues,
        context,
        FORM_TYPE.EDIT
    )
  }

  // Dynamic category data loading
  watch(
      currentCategory,
      async (category) => {
        if (!category || !pageExists.value) return

        await loadCategoryData(category)
      },
      { immediate: true }
  )
</script>

<style scoped></style>