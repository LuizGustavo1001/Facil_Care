export const SYS_PAGE = {
    HOME: "home",
    REGISTRIES: "registries",
    PATIENT_DATA: "patientData",
    WEEK_SCHEDULE: "weekSchedule",

    QUICK_ACCESS: "quickAccess",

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

export const MANAGE_PAGE = [
    SYS_PAGE['ALLERGIES'],
    SYS_PAGE['DOCTORS'],
    SYS_PAGE['CAREGIVERS'],
    SYS_PAGE['MEDICINES'],
    SYS_PAGE['MEDICINE_REGISTRIES'],
    SYS_PAGE['HEALTH_PLANS'],
    SYS_PAGE['EMERGENCY_CONTACTS']
] as const

export const VITAL_SIGNS_PAGE = [
    SYS_PAGE['BODY_TEMPERATURE'],
    SYS_PAGE['BLOOD_PRESSURE'],
    SYS_PAGE['OXYGEN_SATURATION'],
    SYS_PAGE['BLOOD_GLUCOSE'],
    SYS_PAGE['HEART_RATE']
] as const

export const FOLLOW_UPS_PAGE = [
    SYS_PAGE['MOOD'],
    SYS_PAGE['PAIN_LEVEL'],
    SYS_PAGE['SLEEP'],
    SYS_PAGE['WATER_INTAKE'],
    SYS_PAGE['MEAL_ACCEPTANCE'],
    SYS_PAGE['WEIGHT'],
    SYS_PAGE['NECESSITIES']
] as const

export const MONITORING_PAGE = [
    SYS_PAGE['VITAL_SIGNS'],
    SYS_PAGE['FOLLOW_UPS']
] as const

export const MAIN_PAGE = [
    SYS_PAGE['HOME'],
    SYS_PAGE['REGISTRIES'],
    SYS_PAGE['WEEK_SCHEDULE'],
    SYS_PAGE['PATIENT_DATA'],
] as const