export const PAGES = {
    HOME: "home",
    REGISTRIES: "registries",
    PATIENT_DATA: "patientData",
    WEEK_SCHEDULE: "weekSchedule",

    MONITORING: "monitoring",
    MANAGE: "manage",
    REGISTER: "register",

    VITAL_SIGNS: "vitalSigns",
    FOLLOW_UPS: "followUps",

    EMERGENCY_DATA: "emergencyData",

    MEDICINES: "medicines",
    MEDICINE_REGISTRIES: "medicineRegistries",

    ALLERGIES: "allergies",
    DOCTORS: "doctors",
    CAREGIVERS: "caregivers",
    HEALTH_PLANS: "healthPlans",
    EMERGENCY_CONTACTS: "emergencyContacts",

    PREFERENCES: "preferences",
    DATA_MANAGEMENT: "dataManagement",

    IMPORT: "import",
    IMPORT_QR_CODE: "importQRCode",
    IMPORT_FILE: 'importFile',
    IMPORT_P2P: "importP2P",

    EXPORT: "export",
    EXPORT_QR_CODE: "exportQRCode",
    EXPORT_JSON: 'exportJSON',

    USER_MANUAL: "userManual",
    TERMS: "terms",

    MOOD: "mood",
    PAIN_LEVEL: "painLevel",
    SLEEP: "sleep",
    WATER_INTAKE: "waterIntake",
    MEAL_ACCEPTANCE: "mealAcceptance",
    WEIGHT: "weight",
    NECESSITIES: "necessities",

    BODY_TEMPERATURE: "bodyTemperature",
    BLOOD_PRESSURE: "bloodPressure",
    OXYGEN_SATURATION: "oxygenSaturation",
    BLOOD_GLUCOSE: "bloodGlucose",
    HEART_RATE: "heartRate",

    NOTIFICATIONS: "notifications",
    ERASE: "eraseData",
    ABOUT: "about"
} as const

export const MANAGE_PAGES = [
    PAGES['ALLERGIES'],
    PAGES['DOCTORS'],
    PAGES['CAREGIVERS'],
    PAGES['MEDICINES'],
    PAGES['MEDICINE_REGISTRIES'],
    PAGES['HEALTH_PLANS'],
    PAGES['EMERGENCY_CONTACTS']
] as const

export const MONITORING_PAGES = [
    PAGES['VITAL_SIGNS'],
    PAGES['FOLLOW_UPS']
] as const

export const VITAL_SIGNS_PAGES = [
    PAGES['BODY_TEMPERATURE'],
    PAGES['BLOOD_PRESSURE'],
    PAGES['OXYGEN_SATURATION'],
    PAGES['BLOOD_GLUCOSE'],
    PAGES['HEART_RATE']
] as const

export const FOLLOW_UPS_PAGES = [
    PAGES['MOOD'],
    PAGES['PAIN_LEVEL'],
    PAGES['SLEEP'],
    PAGES['WATER_INTAKE'],
    PAGES['MEAL_ACCEPTANCE'],
    PAGES['WEIGHT'],
    PAGES['NECESSITIES']
] as const
