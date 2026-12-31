import MedicinesController from "../../../controllers/MedicineController"
import HealthPlanController from "../../../controllers/HealthPlanController"
import AllergyController from "../../../controllers/AllergyController"
import CaregiverController from "../../../controllers/CaregiverController"
import DoctorController from "../../../controllers/DoctorController"
import EmergencyContactController from "../../../controllers/EmergencyContactController"
import FollowUpController from "../../../controllers/FollowUpController"
import VitalSignController from "../../../controllers/VitalSignController"

import { FOLLOW_UPS_PAGE, SYS_PAGE, VITAL_SIGNS_PAGE } from "../../../constants/sysPages"

import type { IFollowUp } from "../../../interfaces/database/IFollowUp"
import type { IVitalSign } from "../../../interfaces/database/IVitalSign"
import type { IMedicine } from "../../../interfaces/database/IMedicine"
import type { IEmergencyContact } from "../../../interfaces/database/IEmergencyContact"
import type { IDoctor } from "../../../interfaces/database/IDoctor"
import type { IAllergy } from "../../../interfaces/database/IAllergy"
import type { IHealthPlan } from "../../../interfaces/database/IHealthPlan"
import type { ICaregiver } from "../../../interfaces/database/ICaregiver"

// CONTROLLERS
const medicineController = new MedicinesController()
const healthPlanController = new HealthPlanController()
const allergyController = new AllergyController()
const caregiverController = new CaregiverController()
const doctorController = new DoctorController()
const emergencyContactController = new EmergencyContactController()
const followUpController = new FollowUpController()
const vitalSignController = new VitalSignController()

// CONTROLLERS CONFIG
const categoryConfig = {
    [SYS_PAGE.CAREGIVERS]: {
        controller: caregiverController,
        create: (data: ICaregiver) =>
            caregiverController.create(data)
    },
    [SYS_PAGE.HEALTH_PLANS]: {
        controller: healthPlanController,
        create: (data: IHealthPlan) =>
            healthPlanController.create(data)
    },
    [SYS_PAGE.ALLERGIES]: {
        controller: allergyController,
        create: (data: IAllergy) =>
            allergyController.create(data)
    },
    [SYS_PAGE.DOCTORS]: {
        controller: doctorController,
        create: (data: IDoctor) =>
            doctorController.create(data)
    },
    [SYS_PAGE.EMERGENCY_CONTACTS]: {
        controller: emergencyContactController,
        create: (data: IEmergencyContact) =>
            emergencyContactController.create(data)
    },
    [SYS_PAGE.MEDICINES]: {
        controller: medicineController,
        create: (data: IMedicine) =>
            medicineController.create(data)
    },

    ...Object.fromEntries(
        VITAL_SIGNS_PAGE.map(page => [
            page,
            {
                controller: vitalSignController,
                create: (data: IVitalSign) =>
                    vitalSignController.create(data, page)
            }
        ])
    ),

    ...Object.fromEntries(
        FOLLOW_UPS_PAGE.map(page => [
            page,
            {
                controller: followUpController,
                create: (data: IFollowUp) =>
                    followUpController.create(data, page)
            }
        ])
    )
}

type RegisterCategoryKey = keyof typeof categoryConfig

export function useRegisterPage() {

    // Returns the configuration for the selected category
    const getCategoryConfig = (category: string | null) => {
        if (!category || !(category in categoryConfig)) return null

        return categoryConfig[category as RegisterCategoryKey]
    }

    return {
        getCategoryConfig
    }
}