import { computed, ref } from "vue"
import type { Ref } from "vue"

import { SYS_PAGE } from "../../../constants/sysPages"

import MedicineController from "../../../controllers/MedicineController"
import CaregiverController from "../../../controllers/CaregiverController"
import HealthPlanController from "../../../controllers/HealthPlanController"
import DoctorController from "../../../controllers/DoctorController"
import AllergyController from "../../../controllers/AllergyController"
import EmergencyContactController from "../../../controllers/EmergencyContactController"

import { useDate } from "../../useDate"
import { useUtils } from "../../useUtils"
import { useSnackbar } from "../useSnackbar"

import type { ICaregiver } from "../../../interfaces/database/ICaregiver"
import type { IHealthPlan } from "../../../interfaces/database/IHealthPlan"
import type { IDoctor } from "../../../interfaces/database/IDoctor"
import type { IAllergy } from "../../../interfaces/database/IAllergy"
import type { IEmergencyContact } from "../../../interfaces/database/IEmergencyContact"
import type { IMedicine } from "../../../interfaces/database/IMedicine"

import type { WarningCode } from "../../../types/components/layout"

// TYPES & INTERFACES
export interface ManagePageFormattedItem {
    id: number | undefined
    title: string
    description?: string
}

// CONTROLLERS
const medicineController = new MedicineController()
const caregiverController = new CaregiverController()
const healthPlanController = new HealthPlanController()
const doctorController = new DoctorController()
const allergyController = new AllergyController()
const emergencyContactController = new EmergencyContactController()

export function useManagePage(currentCategory: Ref<string | null>) {
    const caregivers = ref<ICaregiver[]>([])
    const healthPlans = ref<IHealthPlan[]>([])
    const doctors = ref<IDoctor[]>([])
    const allergies = ref<IAllergy[]>([])
    const emergencyContacts = ref<IEmergencyContact[]>([])
    const medicines = ref<IMedicine[]>([])

    const date = useDate()
    const utils = useUtils()
    const snackbar = useSnackbar()

    // Returns joined description
    const getDescription = (parts: (string | number | undefined | null)[]): string => {
        return parts.filter(Boolean).join(" • ")
    }

    // Returns the joined times sorted
    const joinTimes = (parts: string[] = []): string => {
        const sortedParts = date.sortTimes(parts)

        return sortedParts
            .map(time => date.getNumericHour(date.timeToDate(time)))
            .join(", ")
    }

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

    // Formatting each category item data
    const formattedData = computed<ManagePageFormattedItem[]>( () => {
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

    // Loads the selected category data from database
    const loadCategoryData = async (category: string) => {
        const config = getCategoryConfig(category)

        if(!config) return

        const result = await config.controller.getAll()

        if(!result?.success) {
            snackbar.open((result?.code || "DBError") as WarningCode)
            return
        }

        config.setData(result.data as any)
    }

    return {
        getCategoryConfig,
        loadCategoryData,
        caregivers,
        healthPlans,
        doctors,
        allergies,
        emergencyContacts,
        medicines,
        formattedData
    }
}