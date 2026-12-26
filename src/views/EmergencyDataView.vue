<template>
  <div class="view regular">
    <!-- Emergency Data View -->

    <form-dialog
        :isOpen="isFormOpen"
        :popupRef="formPopup.popupRef"
        :template="formTemplate"
        :inputValue="formValues"

        @submitForm="handleSubmit"
    />

    <app-header :title="utils.getPageTitle(SYS_PAGE['EMERGENCY_DATA'])"/>

    <main class="main regular gap-2">
      <!-- Category -->
      <section
          v-for="category in dynamicCategories"
          :key="category.id"
          class="main-section regular gap-05"
      >
        <!-- Category Title -->
        <div class="section-title-container flex">
          <div class="flex-grow-1">
            <h2 class="section-title">{{ emergency.getCategoryTitle(category) }}</h2>
            <p
                v-if="emergency.getCategoryTitle(category)"
                class="section-description text-muted"
            >
              {{ emergency.getCategorySubtitle(category) }}
            </p>
          </div>

          <router-link
              v-if="category.edit"
              :to="category.href as string"
              class="edit-link"
          >
            {{ utils.getTranslate(`utils.edit`) }}
            <app-icon :icon="iconFill['pencil']" />
          </router-link>
        </div>

        <!-- Category Item List -->
        <grouped-container>
          <component
              v-for="btn in category.buttons"
              :key="btn.id"

              :is="emergency.getButtonComponent(category)"
              v-bind="getButtonProps(category, btn)"

              class="width-full"

              @click="handleButtonAction(category, btn, $event)"
          />
        </grouped-container>
      </section>
    </main>
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue"

  import { icons } from "../assets/icons/icons"
  import { iconFill } from "../assets/icons/iconFill"
  import { iconLine } from "../assets/icons/iconLine"

  import { emergencyDataView , formTemplates } from "../locales/projectConfig"

  import { useUtils } from "../composables/useUtils"
  import { useSnackbar } from "../composables/components/useSnackbar"
  import { useDate } from "../composables/useDate"
  import { useForm } from "../composables/components/useForm"
  import { useFormPopup } from "../composables/components/useFormPopup"
  import { useEmergencyData } from "../composables/components/useEmergencyData"

  import PatientController from "../controllers/PatientController"
  import MedicineController from "../controllers/MedicineController"
  import EmergencyContactController from "../controllers/EmergencyContactController"
  import AllergyController from "../controllers/AllergyController"
  import HealthPlanController from "../controllers/HealthPlanController"
  import DoctorController from "../controllers/DoctorController"
  import CaregiverController from "../controllers/CaregiverController"

  import type { IPatient } from "../interfaces/database/IPatient"
  import type { ICaregiver } from "../interfaces/database/ICaregiver"
  import type { IHealthPlan } from "../interfaces/database/IHealthPlan"
  import type { IDoctor } from "../interfaces/database/IDoctor"
  import type { IAllergy } from "../interfaces/database/IAllergy"
  import type { IEmergencyContact } from "../interfaces/database/IEmergencyContact"
  import type { IMedicine } from "../interfaces/database/IMedicine"
  import type { FormPopupTemplate } from "../interfaces/components/IForm"
  import type { ButtonConfig, CategoryConfig } from "../interfaces/components/IEmergencyData"

  import type { FormValues, FormContext } from "../types/components/forms"
  import type { WarningCode } from "../types/components/layout"

  import { SYS_PAGE } from "../constants/sysPages"
  import { BUTTON_TAG } from "../constants/components/tags"
  import { BUTTON_ACTION, EMERGENCY_CATEGORY_COMPONENT } from "../constants/components/emergencyData"

  import AppHeader from "../components/layout/AppHeader.vue"
  import FormDialog from "../components/layout/popup/FormDialog.vue"
  import AppIcon from "../components/icons/AppIcon.vue"
  import GroupedContainer from "../components/lists/GroupedContainer.vue"

  // COMPOSABLES
  const utils = useUtils()
  const snackbar = useSnackbar()
  const date = useDate()
  const form = useForm()
  const formPopup = useFormPopup()
  const emergency = useEmergencyData()

  // COMPUTED PROPERTIES
  const isFormOpen = computed<boolean>(() => formPopup.isOpen.value)
  const formTemplate = computed(() => formPopup.template.value as FormPopupTemplate)
  const formValues = computed(() => formPopup.values.value as FormValues)

  // CONTROLLERS
  const patientController = new PatientController()
  const medicineController = new MedicineController()
  const emergencyContactController = new EmergencyContactController()
  const allergyController = new AllergyController()
  const healthPlanController = new HealthPlanController()
  const doctorController = new DoctorController()
  const caregiverController = new CaregiverController()

  const patient = ref<IPatient | null>(null)
  const caregivers = ref<ICaregiver[]>([])
  const healthPlans = ref<IHealthPlan[]>([])
  const doctors = ref<IDoctor[]>([])
  const allergies = ref<IAllergy[]>([])
  const emergencyContacts = ref<IEmergencyContact[]>([])
  const medicines = ref<IMedicine[]>([])

  // FUNCTIONS
  // Dynamic map of emergency data categories, based at database and translate data (i18n)
  const dynamicCategories = computed<CategoryConfig[]>(() => {
    const currentPatient = patient.value
    if(!currentPatient) return []

    const baseCategories = emergencyDataView.categories as CategoryConfig[]

    return baseCategories.map((category) => {
      let dbButtons: ButtonConfig[] = [] // stores all buttons from each category

      const currentButtons = category.buttons || []

      switch(category.id) {
        case "patient":
          dbButtons = currentButtons.map((button) => {
            let dbValue = currentPatient[button.id as keyof IPatient]

            if(button.id === "birthDate") {
              dbValue = date.getFormatted(currentPatient.birthDate, false)
            }

            if(button.id === "bloodType") {
              dbValue = utils.getOptionTranslate("bloodType", currentPatient.bloodType)
            }

            return {
              ...button,
              subtitle: dbValue !== undefined && dbValue !== null
                  ? [String(dbValue)]
                  : ["---"]
            }
          })
              break

        case SYS_PAGE.EMERGENCY_CONTACTS:
          dbButtons = [
            ...emergencyContacts.value.map((contact) => ({
              id: String(contact._id),
              title: `${contact.name} (${utils.getOptionTranslate("kinship", String(contact.kinship))})`,
              subtitle: [ contact.phone || "" ]
            })),
            ...currentButtons
          ]
              break

        case SYS_PAGE.ALLERGIES:
          dbButtons = [
            ...allergies.value.map((allergy) => ({
              id: String(allergy._id),
              title: allergy.name,
              subtitle: []
            })),
            ...currentButtons
          ]
              break

        case SYS_PAGE.HEALTH_PLANS:
          dbButtons = [
              ...healthPlans.value.map((plan) => ({
                id: String(plan._id),
                title: plan.name,
                subtitle: []
              })),
              ...currentButtons
          ]
              break
        case "others":
          dbButtons = currentButtons.map((button) => {
            let count = 0

            if(button.id === SYS_PAGE.DOCTORS) {
              count = doctors.value.length
            } else if(button.id === SYS_PAGE.MEDICINES) {
              count = medicines.value.length
            } else if(button.id === SYS_PAGE.CAREGIVERS) {
              count = caregivers.value.length
            }

            return {
              ...button,
              subtitle: [String(count)]
            }
          })
          break
      }

      return {
        ...category,
        buttons: dbButtons
      }
    })
  })

  /**
   * Popup:
   * - Triggers the current event target (Prevents the popup from closing unexpectedly)
   * - Defines the template data (`popupTemplate`) to be displayed in the popup
   * - Defines the popup context (`sectionId` and `fieldId`) needed to access the corret database table and attribute. Example: `categoryId` = "patient" and `fieldId` = "birthDate"
   **/
  const handleButtonAction = (category: CategoryConfig, button: ButtonConfig, event: Event) => {
    formPopup.triggerRef.value = event.currentTarget as HTMLElement

    if(category.action === BUTTON_ACTION.POPUP) {
      const popupTemplate = (formTemplates as FormPopupTemplate[])
          .find(item => item.id === button.id) ?? null

      let currentInputValues: FormValues | null = null

      if(category.id === "patient" && popupTemplate && patient.value) {
        currentInputValues = form.getInputValue(patient.value, popupTemplate as FormPopupTemplate) as FormValues
      }

      const context: FormContext = {
        sectionId: category.id,
        fieldId: button.id
      }

      if(popupTemplate) {
        formPopup.open(popupTemplate, currentInputValues ?? undefined, context)
      }
    }
  }

  // Returns the current button properties
  const getButtonProps = (category: CategoryConfig, button: ButtonConfig): Record<string, unknown> => {
    return {
      ...getButtonPropsAction(category),
      ...getButtonPropsComponent(category, button)
    }
  }

  // Returns the current button component properties
  const getButtonPropsComponent = (category: CategoryConfig, button: ButtonConfig): Record<string, unknown> => {
    if(category.component === EMERGENCY_CATEGORY_COMPONENT.COLORFUL) {
      const title = category.action === BUTTON_ACTION.POPUP
          ? form.getInputLabel(button.id, button as any)
          : emergency.getButtonTitle(category, button)

      return {
        leftIcon: button.icon ?? button.iconFill ?? null,
        color: button.color,
        title: title,
        description: emergency.getButtonSubtitle(category, button)[0],
        to: button.href || "#"
      }
    }

    // Fallback (ITEM_CARD)
    return {
      title: emergency.getButtonTitle(category, button),
      description: emergency.getButtonSubtitle(category, button)
    }
  }

  // Returns the current button action type
  const getButtonPropsAction = (category: CategoryConfig): Record<string, unknown> => {
    if(category.action === BUTTON_ACTION.POPUP) {
      return {
        rightIcon: iconLine["pencil"],
        tag: BUTTON_TAG.BUTTON,
        ref: formPopup.triggerRef
      }
    }

    if(category.action === BUTTON_ACTION.EXTERNAL_LINK) {
      return {
        rightIcon: icons["external-link"],
        target: "_blank"
      }
    }

    if(category.action === BUTTON_ACTION.INTERNAL_LINK) {
      return {
        rightIcon: icons["chevron-right"],
        tag: BUTTON_TAG.ROUTER
      }
    }

    // category.action === "none" or nothing
    return {
      tag: BUTTON_TAG.BUTTON
    }
  }

  // Handle submit form event (updated data)
  const handleSubmit = async (formData: FormValues) => {
    const context = formPopup.context.value as FormContext | null
    if(!context) return

    const cleanData = JSON.parse(JSON.stringify(formData))

    let result = null
    if(context.sectionId === "patient") {
      result = await patientController.update(cleanData)
    }

    if(!result) return

    if(result && result.success) {
      const newPatient = await patientController.getPatient()
      patient.value = newPatient.data as IPatient
      formPopup.close()
    }

    if(result.code) {
      snackbar.open(result.code as WarningCode)
    }
  }

  onMounted(async () => {
    const results = await Promise.all([
      patientController.getPatient(),
      medicineController.getAll(),
      allergyController.getAll(),
      healthPlanController.getAll(),
      doctorController.getAll(),
      emergencyContactController.getAll(),
      caregiverController.getAll()
    ])

    const [
      patientData,
      medicineData,
      allergyData,
      healthPlanData,
      doctorData,
      emergencyContactData,
      caregiverData
    ] = results

    if(patientData.success && patientData.data) {
      patient.value = patientData.data as IPatient
    } else if(patientData.code) {
      snackbar.open(patientData.code as WarningCode)
    }

    if(medicineData.success) medicines.value = medicineData.data as IMedicine[]
    if(allergyData.success) allergies.value = allergyData.data as IAllergy[]
    if(healthPlanData.success) healthPlans.value = healthPlanData.data as IHealthPlan[]
    if(doctorData.success) doctors.value = doctorData.data as IDoctor[]
    if(emergencyContactData.success) emergencyContacts.value = emergencyContactData.data as IEmergencyContact[]
    if(caregiverData.success) caregivers.value = caregiverData.data as ICaregiver[]
  })
</script>