import { type Component, computed, ref } from "vue"

import type { ButtonConfig, CategoryConfig } from "../../../interfaces/components/IEmergencyData"

import { ACTION_BUTTON_COMPONENT } from "../../../constants/components/tags"

import { useUtils } from "../../useUtils"

import ActionButtonColorful from "../../../components/buttons/ActionButtonColorful.vue"
import ActionButton from "../../../components/buttons/ActionButton.vue"
import EmergencyItem from "../../../components/elements/item/EmergencyItem.vue"
import PatientController from "../../../controllers/PatientController"
import MedicineController from "../../../controllers/MedicineController"
import EmergencyContactController from "../../../controllers/EmergencyContactController"
import AllergyController from "../../../controllers/AllergyController"
import HealthPlanController from "../../../controllers/HealthPlanController"
import DoctorController from "../../../controllers/DoctorController"
import CaregiverController from "../../../controllers/CaregiverController"

import type { IPatient } from "../../../interfaces/database/IPatient"
import type { ICaregiver } from "../../../interfaces/database/ICaregiver"
import type { IHealthPlan } from "../../../interfaces/database/IHealthPlan"
import type { IDoctor } from "../../../interfaces/database/IDoctor"
import type { IAllergy } from "../../../interfaces/database/IAllergy"
import type { IEmergencyContact } from "../../../interfaces/database/IEmergencyContact"
import type { IMedicine } from "../../../interfaces/database/IMedicine"
import type { FormPopupTemplate } from "../../../interfaces/components/IForm"

import type { WarningCode } from "../../../types/components/layout"
import type { FormContext, FormValues } from "../../../types/components/forms"

import { useSnackbar } from "../useSnackbar"
import { useDate } from "../../useDate"
import { useFormPopup } from "../useFormPopup"
import { useForm } from "../useForm"

import { emergencyDataView, formTemplates } from "../../../locales/projectConfig"

import { BUTTON_ACTION } from "../../../constants/components/views/emergencyData"
import { SYS_PAGE } from "../../../constants/sysPages"

// MAPPING
const buttonComponents: Record<string, Component> = {
    [ACTION_BUTTON_COMPONENT.COLORFUL]: ActionButtonColorful,
    [ACTION_BUTTON_COMPONENT.REGULAR]: ActionButton
}

// CONTROLLERS
const patientController = new PatientController()
const medicineController = new MedicineController()
const emergencyContactController = new EmergencyContactController()
const allergyController = new AllergyController()
const healthPlanController = new HealthPlanController()
const doctorController = new DoctorController()
const caregiverController = new CaregiverController()

export function useEmergencyData () {
    const patient = ref<IPatient | null>(null)
    const caregivers = ref<ICaregiver[]>([])
    const healthPlans = ref<IHealthPlan[]>([])
    const doctors = ref<IDoctor[]>([])
    const allergies = ref<IAllergy[]>([])
    const emergencyContacts = ref<IEmergencyContact[]>([])
    const medicines = ref<IMedicine[]>([])

    // COMPOSABLES
    const utils = useUtils()
    const snackbar = useSnackbar()
    const date = useDate()
    const formPopup = useFormPopup()
    const form = useForm()

    // Returns the current button component
    const getButtonComponent = (category: CategoryConfig): Component => {
        return buttonComponents[category.component as string] ?? EmergencyItem
    }

    const loadData = async () => {
        try {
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
        } catch(error) {
            console.error(error)
        }
    }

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
                            subtitle:  contact.phone ? [contact.phone] : []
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

    // Handle submit form event (updated data)
    const handleSubmit = async (formData: FormValues) => {
        const context = formPopup.context.value as FormContext | null
        if(!context) return

        const cleanData = { ...formData }

        let result = null

        switch(context.sectionId) {
            case "patient":
                result = await patientController.update(cleanData)
                break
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

    /**
     * Popup:
     * - Triggers the current event target (Prevents the popup from closing unexpectedly)
     * - Defines the template data (`popupTemplate`) to be displayed in the popup
     * - Defines the popup context (`sectionId` and `fieldId`) needed to access the corret database table and attribute. Example: `categoryId` = "patient" and `fieldId` = "birthDate"
     **/
    const handleButtonAction = (category: CategoryConfig, button: ButtonConfig, event: Event) => {
        formPopup.triggerRef.value = event.currentTarget as HTMLElement

        if(category.action === BUTTON_ACTION.POPUP) {
            const popupTemplate = formTemplates.find(item => item.id === button.id) ?? null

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


    return {
        getButtonComponent,
        loadData,

        handleSubmit,
        handleButtonAction,

        dynamicCategories,

        patient,
        caregivers,
        healthPlans,
        doctors,
        allergies,
        emergencyContacts,
        medicines
    }
}