import { icons } from "../assets/icons/icons"
import { iconDuotone } from "../assets/icons/iconDuotone"
import { iconLine } from "../assets/icons/iconLine"
import { iconFill } from "../assets/icons/iconFill"

import { THEME_PREFERENCE } from "../constants/sysThemes"
import { SYS_LANGUAGE } from "../constants/sysLanguages"
import { SYS_PAGE } from "../constants/sysPages"
import { SYS_UNIT } from "../constants/sysUnits"
import { BUTTON_COLOR } from "../constants/components/buttons"
import { WEEK_DAY } from "../constants/dates"
import { USER_MOOD } from "../constants/components/appItems"
import { INPUT_TYPE } from "../constants/components/forms"
import { ACTION_BUTTON_COMPONENT } from "../constants/components/tags"
import { INFO_CARD_TYPE } from "../constants/components/layouts"
import { SYS_COLOR_THEME } from "../constants/sysColorSchemes"
import { SYS_PREFERENCE, SYS_PREFERENCE_COMPONENT } from "../constants/sysPreferences"
import { BUTTON_ACTION } from "../constants/components/emergencyData"

import type { FormRegularTemplate } from "../interfaces/components/IForm"
import type { FormType } from "../types/components/forms"

export const ROUTE_ADMIN = {
    ORAL: "oral",
    TOPICAL: "topical",
    INTRAVENOUS: "intravenous",
    SUSPENSORION: "suspensorion"
} as const

export const weekDaysFormat = {
    [WEEK_DAY.SUNDAY]: { value: 0, label: WEEK_DAY.SUNDAY },
    [WEEK_DAY.MONDAY]: { value: 1, label: WEEK_DAY.MONDAY },
    [WEEK_DAY.TUESDAY]: { value: 2, label: WEEK_DAY.TUESDAY },
    [WEEK_DAY.WEDNESDAY]: { value: 3, label: WEEK_DAY.WEDNESDAY },
    [WEEK_DAY.THURSDAY]: { value: 4, label: WEEK_DAY.THURSDAY },
    [WEEK_DAY.FRIDAY]: { value: 5, label: WEEK_DAY.FRIDAY },
    [WEEK_DAY.SATURDAY]: { value: 6, label: WEEK_DAY.SATURDAY }
}

export const userMoods = {
    [USER_MOOD.AWESOME]: {
        icon: icons["mood-awesome"],
        value: USER_MOOD.AWESOME,
        label: `userMoods.${USER_MOOD.AWESOME}.label`
    },
    [USER_MOOD.HAPPY]: {
        icon: icons["mood-happy"],
        value: USER_MOOD.HAPPY,
        label: `userMoods.${USER_MOOD.HAPPY}.label`
    },
    [USER_MOOD.FRUSTRATED]: {
        icon: icons["mood-frustrated"],
        value: USER_MOOD.FRUSTRATED,
        label: `userMoods.${USER_MOOD.FRUSTRATED}.label`
    },
    [USER_MOOD.SAD]: {
        icon: icons["mood-sad"],
        value: USER_MOOD.SAD,
        label: `userMoods.${USER_MOOD.SAD}.label`
    },
    [USER_MOOD.SCARED]: {
        icon: icons["mood-scared"],
        value: USER_MOOD.SCARED,
        label: `userMoods.${USER_MOOD.SCARED}.label`
    },
    [USER_MOOD.ANGRY]: {
        icon: icons["mood-angry"],
        value: USER_MOOD.ANGRY,
        label: `userMoods.${USER_MOOD.ANGRY}.label`
    },
    [USER_MOOD.STRESSED]: {
        icon: icons["mood-stressed"],
        value: USER_MOOD.STRESSED,
        label: `userMoods.${USER_MOOD.STRESSED}.label`
    }
}

export const pages = {
    [SYS_PAGE.HOME]: {
        id: SYS_PAGE.HOME,
        iconFill: iconFill['home'],
        iconLine: iconLine['home'],
        iconDuotone: iconDuotone['home'],
        href: "/"
    },
    [SYS_PAGE.REGISTRIES]: {
        id: SYS_PAGE.REGISTRIES,
        iconFill: iconFill['hospital'],
        iconLine: iconLine['hospital'],
        iconDuotone: iconDuotone['hospital'],
        href: `/${SYS_PAGE.REGISTRIES}`
    },
    [SYS_PAGE.PATIENT_DATA]: {
        id: SYS_PAGE.PATIENT_DATA,
        iconFill: iconFill['user-circle-gear'],
        iconLine: iconLine['user-circle-gear'],
        iconDuotone: iconDuotone["user-circle-settings"],
        href: `/${SYS_PAGE.PATIENT_DATA}`
    },
    [SYS_PAGE.WEEK_SCHEDULE]: {
        id: SYS_PAGE.WEEK_SCHEDULE,
        iconFill: iconFill['calendar-schedule'],
        iconLine: iconLine['calendar-schedule'],
        iconDuotone: iconDuotone['calendar-schedule'],
        href: `/${SYS_PAGE.WEEK_SCHEDULE}`
    },
    [SYS_PAGE.VITAL_SIGNS]: {
        id: SYS_PAGE.VITAL_SIGNS,
        iconFill: icons['vital-sign'],
        iconLine: icons['vital-sign'],
        iconDuotone: iconDuotone["pulse"],
        href: `/${SYS_PAGE.MONITORING}/${SYS_PAGE.VITAL_SIGNS}`,
        color: BUTTON_COLOR.RED
    },
    [SYS_PAGE.FOLLOW_UPS]: {
        id: SYS_PAGE.FOLLOW_UPS,
        iconFill: iconFill['brain'],
        iconLine: iconLine['brain'],
        iconDuotone: iconDuotone['brain'],
        href: `/${SYS_PAGE.MONITORING}/${SYS_PAGE.FOLLOW_UPS}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.MEDICINES]: {
        id: SYS_PAGE.MEDICINES,
        iconFill: iconFill['pill'],
        iconLine: iconLine['pill'],
        iconDuotone: iconDuotone['pill'],
        href: `/${SYS_PAGE.MANAGE}/${SYS_PAGE.MEDICINES}`,
        color: BUTTON_COLOR.GREEN
    },
    [SYS_PAGE.ALLERGIES]: {
        id: SYS_PAGE.ALLERGIES,
        iconFill: iconFill['virus'],
        iconLine: iconLine['virus'],
        iconDuotone: iconDuotone['virus'],
        href: `/${SYS_PAGE.MANAGE}/${SYS_PAGE.ALLERGIES}`,
        color: BUTTON_COLOR.PURPLE
    },
    [SYS_PAGE.HEALTH_PLANS]: {
        id: SYS_PAGE.HEALTH_PLANS,
        iconFill: iconFill['first-aid'],
        iconLine: iconLine['first-aid'],
        iconDuotone: iconDuotone['first-aid'],
        href: `${SYS_PAGE.MANAGE}/${SYS_PAGE.HEALTH_PLANS}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.EMERGENCY_CONTACTS]: {
        id: SYS_PAGE.EMERGENCY_CONTACTS,
        iconFill: iconFill['contacts'],
        iconLine: iconLine['contacts'],
        iconDuotone: iconDuotone['contacts'],
        href: `${SYS_PAGE.MANAGE}/${SYS_PAGE.EMERGENCY_CONTACTS}`,
        color: BUTTON_COLOR.ORANGE
    },
    [SYS_PAGE.CAREGIVERS]: {
        id: SYS_PAGE.CAREGIVERS,
        iconFill: iconFill['nurse'],
        iconLine: iconLine['nurse'],
        iconDuotone: iconLine['nurse'],
        href: `${SYS_PAGE.MANAGE}/${SYS_PAGE.CAREGIVERS}`,
        color: BUTTON_COLOR.YELLOW
    },
    [SYS_PAGE.DOCTORS]: {
        id: SYS_PAGE.DOCTORS,
        iconFill: iconFill['stethoscope'],
        iconLine: iconLine['stethoscope'],
        iconDuotone: iconLine['stethoscope'],
        href: `${SYS_PAGE.MANAGE}/${SYS_PAGE.DOCTORS}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.BODY_TEMPERATURE]: {
        id: SYS_PAGE['BODY_TEMPERATURE'],
        iconFill: iconFill["thermometer"],
        iconLine: iconLine["thermometer"],
        iconDuotone: iconDuotone["thermometer"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['VITAL_SIGNS']}/${SYS_PAGE['BODY_TEMPERATURE']}`,
        color: BUTTON_COLOR.RED
    },
    [SYS_PAGE.BLOOD_PRESSURE]: {
        id: SYS_PAGE['BLOOD_PRESSURE'],
        iconFill: iconFill["blood-pressure"],
        iconLine: iconLine["blood-pressure"],
        iconDuotone: iconDuotone["blood-pressure"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['VITAL_SIGNS']}/${SYS_PAGE['BLOOD_PRESSURE']}`,
        color: BUTTON_COLOR.YELLOW
    },
    [SYS_PAGE.OXYGEN_SATURATION]: {
        id: SYS_PAGE['OXYGEN_SATURATION'],
        iconFill: iconFill["oxygen"],
        iconLine: iconLine["oxygen"],
        iconDuotone: iconLine["oxygen"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['VITAL_SIGNS']}/${SYS_PAGE['OXYGEN_SATURATION']}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.BLOOD_GLUCOSE]: {
        id: SYS_PAGE['BLOOD_GLUCOSE'],
        iconFill: iconFill["glucose"],
        iconLine: iconLine["glucose"],
        iconDuotone: iconLine["glucose"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['VITAL_SIGNS']}/${SYS_PAGE['BLOOD_GLUCOSE']}`,
        color: BUTTON_COLOR.RED
    },
    [SYS_PAGE.HEART_RATE]: {
        id: SYS_PAGE['HEART_RATE'],
        iconFill: iconFill["heart-pulse"],
        iconLine: iconLine["heart-pulse"],
        iconDuotone: iconLine["heart-pulse"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['VITAL_SIGNS']}/${SYS_PAGE['HEART_RATE']}`,
        color: BUTTON_COLOR.GREEN
    },
    [SYS_PAGE.MOOD]: {
        id: SYS_PAGE['MOOD'],
        iconFill: iconFill["user-smile"],
        iconLine: iconLine["user-smile"],
        iconDuotone: iconDuotone["user-smile"],
        href: `/${SYS_PAGE.MONITORING}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['MOOD']}`,
        color: BUTTON_COLOR.YELLOW
    },
    [SYS_PAGE.PAIN_LEVEL]: {
        id: SYS_PAGE['PAIN_LEVEL'],
        iconFill: iconFill["user-unhappy"],
        iconLine: iconLine["user-unhappy"],
        iconDuotone: iconDuotone["user-unhappy"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['PAIN_LEVEL']}`,
        color: BUTTON_COLOR.RED
    },
    [SYS_PAGE.SLEEP]: {
        id: SYS_PAGE['SLEEP'],
        iconFill: iconFill["rest-time"],
        iconLine: iconLine["rest-time"],
        iconDuotone: iconLine["rest-time"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['SLEEP']}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.WATER_INTAKE]: {
        id: SYS_PAGE['WATER_INTAKE'],
        iconFill: iconFill["drop"],
        iconLine: iconLine["drop"],
        iconDuotone: iconDuotone["drop"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['WATER_INTAKE']}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.MEAL_ACCEPTANCE]: {
        id:SYS_PAGE['MEAL_ACCEPTANCE'],
        iconFill: iconFill["fork-knife"],
        iconLine: iconLine["fork-knife"],
        iconDuotone: iconDuotone["fork-knife"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['MEAL_ACCEPTANCE']}`,
        color: BUTTON_COLOR.GREEN
    },
    [SYS_PAGE.WEIGHT]: {
        id: SYS_PAGE['WEIGHT'],
        iconFill: iconFill["weight"],
        iconLine: iconLine["weight"],
        iconDuotone: iconLine["weight"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['WEIGHT']}`,
        color: BUTTON_COLOR.ORANGE
    },
    [SYS_PAGE.NECESSITIES]: {
        id: SYS_PAGE['NECESSITIES'],
        iconFill: iconFill["toilet"],
        iconLine: iconLine["toilet"],
        iconDuotone: iconDuotone["toilet"],
        href: `/${SYS_PAGE['MONITORING']}/${SYS_PAGE['FOLLOW_UPS']}/${SYS_PAGE['NECESSITIES']}`,
        color: BUTTON_COLOR.YELLOW
    },
    [SYS_PAGE.EMERGENCY_DATA]: {
        id: SYS_PAGE['EMERGENCY_DATA'],
        iconFill: iconFill["emergency"],
        iconLine: iconLine["emergency"],
        iconDuotone: iconLine["emergency"],
        href: `/${SYS_PAGE['EMERGENCY_DATA']}`,
        color: BUTTON_COLOR.RED
    },
    [SYS_PAGE.PREFERENCES]: {
        id: SYS_PAGE['PREFERENCES'],
        iconFill: iconFill["settings"],
        iconLine: iconLine["settings"],
        iconDuotone: iconDuotone["settings"],
        href: `/${SYS_PAGE.PREFERENCES}`,
        color: BUTTON_COLOR.YELLOW
    },

    [SYS_PAGE.EXPORT]: {
        id: SYS_PAGE['EXPORT'],
        iconFill: iconFill["export"],
        iconLine: iconLine["export"],
        iconDuotone: iconDuotone["export"],
        href: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.EXPORT}`,
        color: BUTTON_COLOR.GREEN
    },
    [SYS_PAGE.EXPORT_QR_CODE]: {
        id: SYS_PAGE.EXPORT_QR_CODE,
        iconFill: iconFill["qr-code"],
        iconLine: iconLine["qr-code"],
        iconDuotone: iconDuotone["qr-code"],
        href: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.EXPORT}/${SYS_PAGE.EXPORT_QR_CODE}`,
        color: BUTTON_COLOR.GREEN
    },
    [SYS_PAGE.EXPORT_JSON]: {
        id: SYS_PAGE.EXPORT_JSON,
        iconFill: iconFill["file-add"],
        iconLine: iconLine["file-add"],
        iconDuotone: iconDuotone["file-add"],
        href: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.EXPORT}/${SYS_PAGE.EXPORT_JSON}`,
        color: BUTTON_COLOR.YELLOW
    },

    [SYS_PAGE.IMPORT]: {
        id: SYS_PAGE['IMPORT'],
        iconFill: icons["import"],
        iconLine: iconLine["download"],
        iconDuotone: iconDuotone["download"],
        href: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.IMPORT}`,
        color: BUTTON_COLOR.YELLOW
    },
    [SYS_PAGE.IMPORT_QR_CODE]: {
        id: SYS_PAGE.IMPORT_QR_CODE,
        iconFill: iconFill["qr-scan"],
        iconLine: iconLine["qr-scan"],
        iconDuotone: iconDuotone["qr-scan"],
        href: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.IMPORT}/${SYS_PAGE.IMPORT_QR_CODE}`,
        color: BUTTON_COLOR.YELLOW
    },
    [SYS_PAGE.IMPORT_FILE]: {
        id: SYS_PAGE.IMPORT_FILE,
        iconFill: iconFill["folder-open"],
        iconLine: iconLine["folder-open"],
        iconDuotone: iconDuotone["folder-open"],
        href: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.IMPORT}/${SYS_PAGE.IMPORT_FILE}`,
        color: BUTTON_COLOR.BLUE
    },

    [SYS_PAGE.USER_MANUAL]: {
        id: SYS_PAGE['USER_MANUAL'],
        iconFill: iconFill['book-open'],
        iconLine: iconLine["book-open"],
        iconDuotone: iconDuotone["book-open"],
        href: `/${SYS_PAGE.USER_MANUAL}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.TERMS]: {
        id: SYS_PAGE['TERMS'],
        iconFill: iconFill["shield-star"],
        iconLine: iconLine["shield-star"],
        iconDuotone: iconDuotone["shield-star"],
        href: `/${SYS_PAGE.TERMS}`,
        color: BUTTON_COLOR.PURPLE
    },
    [SYS_PAGE.ABOUT]: {
        id: SYS_PAGE['ABOUT'],
        iconFill: iconFill['information-circle'],
        iconLine: iconLine["information-circle"],
        iconDuotone: iconDuotone["information-circle"],
        href: `/${SYS_PAGE.ABOUT}`,
        color: BUTTON_COLOR.BLUE
    },
    [SYS_PAGE.ERASE]: {
        id: SYS_PAGE['ERASE'],
        iconFill: iconFill["delete-bin"],
        iconLine: iconLine["delete-bin"],
        iconDuotone: iconDuotone["delete-bin"],
        href: `/${SYS_PAGE.ERASE}`,
        color: BUTTON_COLOR.RED
    }
}

export const homeView = {
    quickAccess: [
        pages[SYS_PAGE.VITAL_SIGNS],
        pages[SYS_PAGE.EMERGENCY_DATA],
        pages[SYS_PAGE.DOCTORS],
        pages[SYS_PAGE.IMPORT],
        pages[SYS_PAGE.EXPORT],
        pages[SYS_PAGE.PREFERENCES]
    ]
}

export const registriesView = [
    {
      id: "registers",
      buttons: [
          pages[SYS_PAGE.VITAL_SIGNS],
          pages[SYS_PAGE.FOLLOW_UPS]
      ]
    },
    {
        id: "patient",
        buttons: [
            pages[SYS_PAGE.MEDICINES],
            pages[SYS_PAGE.ALLERGIES],
            pages[SYS_PAGE.HEALTH_PLANS],
            pages[SYS_PAGE.EMERGENCY_CONTACTS]
        ]
    },
    {
        id: "others",
        buttons: [
            pages[SYS_PAGE.CAREGIVERS],
            pages[SYS_PAGE.DOCTORS]
        ]
    }
]

export const patientDataView = {
    categories: [
        {
            id: "general",
            buttons: [
                pages[SYS_PAGE.EMERGENCY_DATA],
                pages[SYS_PAGE.PREFERENCES]
            ]
        },
        {
            id: "manageData",
            buttons: [
                pages[SYS_PAGE.EXPORT],
                pages[SYS_PAGE.IMPORT]
            ]
        },
        {
            id: "others",
            buttons: [
                pages[SYS_PAGE.USER_MANUAL],
                pages[SYS_PAGE.TERMS],
                pages[SYS_PAGE.ABOUT]
            ]
        }
    ],
    delete: pages[SYS_PAGE.ERASE]
}

export const preferencesView = {
    categories: [
        {
            id: "general",
            items: [
                {
                    id: SYS_PREFERENCE.THEME,
                    name: "app-theme",
                    component: SYS_PREFERENCE_COMPONENT.SELECT,
                    options: Object.values(THEME_PREFERENCE),
                },
                {
                    id: SYS_PREFERENCE.LANGUAGE,
                    name: "app-lang",
                    component: SYS_PREFERENCE_COMPONENT.SELECT,
                    options: Object.values(SYS_LANGUAGE),
                },
                {
                    id: SYS_PREFERENCE.UNIT,
                    name: "app-unit",
                    component: SYS_PREFERENCE_COMPONENT.TOGGLE,
                    options: Object.values(SYS_UNIT),
                },
                {
                    id: SYS_PREFERENCE.SCHEME,
                    name: "app-color-scheme",
                    component: SYS_PREFERENCE_COMPONENT.COLOR_SCHEME,
                    options: SYS_COLOR_THEME
                }
            ]
        }
    ]
}

export const monitoringViews = {
    vitalSigns: {
        items: [
            pages[SYS_PAGE.BODY_TEMPERATURE],
            pages[SYS_PAGE.BLOOD_PRESSURE],
            pages[SYS_PAGE.OXYGEN_SATURATION],
            pages[SYS_PAGE.BLOOD_GLUCOSE],
            pages[SYS_PAGE.HEART_RATE]
        ]
    },

    followUps: {
        items: [
            pages[SYS_PAGE.MOOD],
            pages[SYS_PAGE.PAIN_LEVEL],
            pages[SYS_PAGE.SLEEP],
            pages[SYS_PAGE.WATER_INTAKE],
            pages[SYS_PAGE.MEAL_ACCEPTANCE],
            pages[SYS_PAGE.WEIGHT],
            pages[SYS_PAGE.NECESSITIES]
        ]
    }
}

export const emergencyDataView = {
    categories: [
        {
            id: "patient",
            icon: iconFill['user'],
            component: ACTION_BUTTON_COMPONENT.COLORFUL,
            action: BUTTON_ACTION.POPUP,

            buttons: [
                {
                    id: "name",
                    color: BUTTON_COLOR.BLUE,
                    icon: iconFill["user"]
                },
                {
                    id: "birthDate",
                    color: BUTTON_COLOR.GREEN,
                    icon: iconFill["cake"]
                },
                {
                    id: "bloodType",
                    color: BUTTON_COLOR.RED,
                    icon: iconFill["blood-type"]
                },
                {
                    id: "address",
                    color: BUTTON_COLOR.BLUE,
                    icon: iconFill["pin-user"]
                }
            ]
        },

        {
            ...pages[SYS_PAGE.EMERGENCY_CONTACTS],
            edit: true,
            component: "item-card",
            action: BUTTON_ACTION.NONE
        },

        {
            ...pages[SYS_PAGE.ALLERGIES],
            edit: true,
            component: "item-card",
            action: BUTTON_ACTION.NONE
        },

        {
            ...pages[SYS_PAGE.HEALTH_PLANS],
            edit: true,
            component: "item-card",
            action: BUTTON_ACTION.NONE
        },

        {
            id: "others",
            component: ACTION_BUTTON_COMPONENT.COLORFUL,
            action: BUTTON_ACTION.INTERNAL_LINK,

            buttons: [
                pages[SYS_PAGE.DOCTORS],
                pages[SYS_PAGE.MEDICINES],
                pages[SYS_PAGE.CAREGIVERS]
            ]
        }
    ]
}

export const termsView = {
    categories: [
        {
            id: "consciousUse",
            icon: iconFill['user-smile']
        },
        {
            id: "dataPrivacy",
            icon: iconFill['database']
        },
        {
            id: "telemetry",
            icon: iconFill['pin-user']
        },
        {
            id: "devicePermissions",
            icon: iconFill['shield-star']
        },
        {
            id: "dataManagement",
            icon: iconFill['qr-scan']
        },
        {
            id: "dataExclusion",
            icon: iconFill['delete-bin']
        }
    ]
}

export const dataManagementView = {
    categories: {
        [SYS_PAGE.EXPORT]: {
            buttons: [
                { ...pages[SYS_PAGE.EXPORT_QR_CODE] },
                { ...pages[SYS_PAGE.EXPORT_JSON] }
            ]
        },
        [SYS_PAGE.IMPORT]: {
            buttons: [
                { ...pages[SYS_PAGE.IMPORT_QR_CODE] },
                { ...pages[SYS_PAGE.IMPORT_FILE] }
            ]
        }
    }
}


export const charts = {
    colors: [
        "#5e81ac",
        "#d08770",
        "#ebcb8b",
        "#a3be8c",
        "#b48ead"
    ],
    filters: {
        today: {
            id: "today",
            days: 1
        },
        week: {
            id: "week",
            days: 7
        },
        twoWeeks: {
            id: "twoWeeks",
            days: 14
        },
        threeWeeks: {
            id: "threeWeeks",
            days: 21
        },
        month: {
            id: "month",
            days: 30
        },
        twoMonths: {
            id: "twoMonths",
            days: 60
        },
        all: {
            id: "all",
            days: null
        }
    }
}

export const infoCardMessages = {
    successDelete: INFO_CARD_TYPE.SUCCESS,
    p2pDone: INFO_CARD_TYPE.SUCCESS,
    qrCodeDone: INFO_CARD_TYPE.SUCCESS,
    successImport: INFO_CARD_TYPE.SUCCESS
}

export const warningMessages = {
    PatientNotFound: "warning",
    PatientUpdated: "success",
    ItemNotFound: "warning",

    NotificationNotFound: "warning",

    SystemDataReset: "info",
    DatabaseError: "error",

    NoVitalSignFound: "warning",
    NoVitalSignByField: "warning",
    NoVitalSignByDate: "warning",
    NoVitalSignByFieldAndDate: "warning",
    VitalSignNotFound: "error",
    VitalSignUpdated: "success",
    VitalSignDeleted: "success",
    VitalSignCreated: "success",

    NoFollowUpFound: "warning",
    NoFollowUpByField: "warning",
    NoFollowUpByDate: "warning",
    NoFollowUpByFieldAndDate: "warning",
    FollowUpNotFound: "error",
    FollowUpUpdated: "success",
    FollowUpDeleted: "success",
    FollowUpCreated: "success",

    NoAllergyFound: "warning",
    AllergyNotFound: "warning",
    AllergyUpdated: "success",
    AllergyDeleted: "success",
    AllergyCreated: "success",
    AllergyCreationFailed: "error",
    AllergyUpdateFailed: "error",
    AllergyDeleteFailed: "error",

    NoCaregiverFound: "warning",
    CaregiverNotFound: "warning",
    CaregiverUpdated: "success",
    CaregiverDeleted: "success",
    CaregiverCreated: "success",
    CaregiverCreationFailed: "error",
    CaregiverUpdateFailed: "error",
    CaregiverDeleteFailed: "error",

    NoDoctorFound: "warning",
    DoctorNotFound: "warning",
    DoctorUpdated: "success",
    DoctorDeleted: "success",
    DoctorCreated: "success",
    DoctorCreationFailed: "error",
    DoctorUpdateFailed: "error",
    DoctorDeleteFailed: "error",

    NoEmergencyContactFound: "warning",
    EmergencyContactNotFound: "warning",
    EmergencyContactUpdated: "success",
    EmergencyContactDeleted: "success",
    EmergencyContactCreated: "success",
    EmergencyContactCreationFailed: "error",
    EmergencyContactUpdateFailed: "error",
    EmergencyContactDeleteFailed: "error",

    NoHealthPlansFound: "warning",
    HealthPlansNotFound: "warning",
    HealthPlansUpdated: "success",
    HealthPlansDeleted: "success",
    HealthPlansCreated: "success",
    HealthPlansCreationFailed: "error",
    HealthPlansUpdateFailed: "error",
    HealthPlansDeleteFailed: "error",

    NoMedicineFound: "warning",
    MedicineNotFound: "warning",
    MedicineUpdated: "success",
    MedicineDeleted: "success",
    MedicineCreated: "success",
    MedicineCreationFailed: "error",
    MedicineUpdateFailed: "error",
    MedicineDeleteFailed: "error",

    MedicineScheduleEmpty: "warning",
    NoMedicineScheduleBySelectedDay: "warning",
    MedicineScheduleFound: "success",
    MedicineScheduleNotFound: "warning",
    MedicineScheduleDeleted: "success",
    MedicineScheduleCreated: "success",

    NoMedicineForToday: "info",

    InvalidDateInterval: "error",

    ExportFailed: "error",
    ImportFailed: "error",
    P2PExportFailed: "error",
    P2PImportFailed: "error",
    P2PConnectionInterrupted: "warning",
    P2PReceiveFailed: "error",
    HostConnectionFailed: "error",
    JSONImportSuccess: "success",
    exportJSONSuccess: "success",
    QRCodeGenFailed: "error",

    InvalidBackupFile: "error",

    HostNotFound: "error",
    OfflineDevice: "warning",
    linkCopied: "info"
}

export const formCommonFields = {
    observation: {
        id: "observations",
        tag: "textarea",
        name: "observations",
        for: "observations"
    },
    caregiverWithDynamicData: {
        id: "caregiverId",
        tag: INPUT_TYPE.SELECT,
        name: "caregiverId",
        for: "caregiverId",
        dynamicKey: SYS_PAGE.CAREGIVERS,
        required: true
    },
    dateTimeInput: {
        id: "dateTime",
        tag: INPUT_TYPE.INPUT,
        name: "dateTime",
        for: "dateTime",
        inputType: "datetime-local",
        isDefaultNow: true,
        required: true
    },
    phoneInput: {
        id: "phone",
        tag: INPUT_TYPE.INPUT,
        inputType: "tel",
        name: "phone",
        for: "phone",
        required: true
    }
} as const

export const formTemplates = [
    {
        id: "name",
        main: {
            inputs: [
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    name: "name",
                    for: "name",
                    inputType: "text",
                    autoCapitalize: "words",
                    required: true
                }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: "birthDate",
        main: {
            inputs: [
                {
                    id: "birthDate",
                    tag: INPUT_TYPE.INPUT,
                    name: "birthDate",
                    for: "birthDate",
                    inputType: "date",
                    required: true
                }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: "bloodType",
        main: {
            inputs: [
                {
                    id: "bloodType",
                    tag: INPUT_TYPE.SELECT,
                    name: "bloodType",
                    for: "bloodType",
                    required: true,
                    options: [
                        {
                            id: "o_negative",
                            value: "o_negative"
                        },
                        {
                            id: "o_positive",
                            value: "o_positive",
                        },
                        {
                            id: "a_negative",
                            value: "a_negative",
                        },
                        {
                            id: "a_positive",
                            value: "a_positive",
                        },
                        {
                            id: "b_negative",
                            value: "b_negative"
                        },
                        {
                            id: "b_positive",
                            value: "b_positive",
                        },
                        {
                            id: "ab_negative",
                            value: "ab_negative",
                        },
                        {
                            id: "ab_positive",
                            value: "ab_positive",
                        }
                    ]
                }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: "address",
        main: {
            inputs: [
                {
                    id: "address",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "address",
                    for: "address",
                    autoCapitalize: "sentences",
                    required: true
                }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.MEDICINES,
        main: {
            inputs: [
                {
                    id: "administrationWeekDays",
                    tag: INPUT_TYPE.MULT_DAY,
                    name: "administrationWeekDays"
                },
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "name",
                    for: "name",
                    autoCapitalize: "words",
                    required: true
                },
                {
                    id: "routeAdmin",
                    tag: INPUT_TYPE.RADIO_LIST,
                    name: "routeAdmin",
                    for: "routeAdmin",
                    required: true,
                    options: [
                        {
                            id: ROUTE_ADMIN.ORAL,
                            value: ROUTE_ADMIN.ORAL,
                            label: `options.routeAdmin.${ROUTE_ADMIN.ORAL}`
                        },
                        {
                            id: ROUTE_ADMIN.TOPICAL,
                            value: ROUTE_ADMIN.TOPICAL,
                            label: `options.routeAdmin.${ROUTE_ADMIN.TOPICAL}`
                        },
                        {
                            id: ROUTE_ADMIN.INTRAVENOUS,
                            value: ROUTE_ADMIN.INTRAVENOUS,
                            label: `options.routeAdmin.${ROUTE_ADMIN.INTRAVENOUS}`
                        },
                        {
                            id: ROUTE_ADMIN.SUSPENSORION,
                            value: ROUTE_ADMIN.SUSPENSORION,
                            label: `options.routeAdmin.${ROUTE_ADMIN.SUSPENSORION}`
                        },
                    ]
                },
                {
                    id: "administrationTimes",
                    tag: INPUT_TYPE.MULT_TIME,
                    inputType: "time",
                    name: "administrationTimes",
                    for: "administrationTimes",
                    required: true
                },
                { ...formCommonFields.observation },
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.CAREGIVERS,
        main: {
            inputs: [
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "name",
                    for: "name",
                    autoCapitalize: "words",
                    required: true
                },
                {
                    id: "startDate",
                    tag: INPUT_TYPE.INPUT,
                    name: "startDate",
                    for: "startDate",
                    required: true,
                    inputType: "date",
                    isDefaultNow: true
                },
                { ...formCommonFields.phoneInput }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.DOCTORS,
        main: {
            inputs: [
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "name",
                    for: "name",
                    autoCapitalize: "words",
                    required: true
                },
                {
                    id: "speciality",
                    tag: INPUT_TYPE.SELECT,
                    name: "speciality",
                    for: "speciality",
                    required: true,
                    options: [
                        {
                            id: "cardiology",
                            value: "cardiology"
                        },
                        {
                            id: "dermatology",
                            value: "dermatology"
                        },
                        {
                            id: "endocrinology",
                            value: "endocrinology"
                        },
                        {
                            id: "geriatrics",
                            value: "geriatrics"
                        },
                        {
                            id: "gynecology",
                            value: "gynecology"
                        },
                        {
                            id: "neurology",
                            value: "neurology"
                        },
                        {
                            id: "ophthalmology",
                            value: "ophthalmology"
                        },
                        {
                            id: "orthopedics",
                            value: "orthopedics"
                        },
                        {
                            id: "pediatrics",
                            value: "pediatrics"
                        },
                        {
                            id: "psychiatry",
                            value: "psychiatry"
                        },
                        {
                            id: "generalPractice",
                            value: "generalPractice"
                        },
                        {
                            id: "other",
                            value: "other"
                        }
                    ]
                },
                { ...formCommonFields.phoneInput }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.ALLERGIES,
        main: {
            inputs: [
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "name",
                    for: "name",
                    autoCapitalize: "sentences",
                    required: true
                }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.HEALTH_PLANS,
        main: {
            inputs: [
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "name",
                    for: "name",
                    autoCapitalize: "words",
                    required: true
                }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.EMERGENCY_CONTACTS,
        main: {
            inputs: [
                {
                    id: "name",
                    tag: INPUT_TYPE.INPUT,
                    inputType: "text",
                    name: "name",
                    for: "name",
                    autoCapitalize: "words",
                    required: true
                },
                {
                    id: "kinship",
                    tag: INPUT_TYPE.SELECT,
                    name: "kinship",
                    for: "kinship",
                    required: true,
                    options: [
                        {
                            id: "father",
                            value: "father"
                        },
                        {
                          id: "mother",
                          value: "mother"
                        },
                        {
                            id: "husband",
                            value: "husband"
                        },
                        {
                            id: "wife",
                            value: "wife"
                        },
                        {
                            id: "son",
                            value: "son"
                        },
                        {
                            id: "daughter",
                            value: "daughter"
                        },
                        {
                            id: "uncle",
                            value: "uncle"
                        },
                        {
                            id: "auntie",
                            value: "auntie"
                        },
                        {
                            id: "grandfather",
                            value: "grandfather"
                        },
                        {
                            id: "grandmother",
                            value: "grandmother"
                        },
                        {
                            id: "cousin",
                            value: "cousin"
                        },
                        {
                            id: "friend",
                            value: "friend"
                        },
                        {
                            id: "other",
                            value: "other"
                        }
                    ]
                },
                { ...formCommonFields.phoneInput }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },

    {
        id: SYS_PAGE.BODY_TEMPERATURE,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 3,
                    decimalDigits: 1,
                    modelValue: 36,
                    maxVisibleNumber: [1, 9 , 9, 9],
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.BODY_TEMPERATURE
                    },
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.BLOOD_PRESSURE,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.BLOOD_PRESSURE,
                    name: "value",
                    for: "value",
                    inputType: "text",
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.BLOOD_PRESSURE
                    },
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.OXYGEN_SATURATION,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 2,
                    decimalDigits: 0,
                    modelValue: 98,
                    maxVisibleNumber: [9, 9],
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.OXYGEN_SATURATION
                    }
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.BLOOD_GLUCOSE,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 3,
                    decimalDigits: 0,
                    modelValue: 120,
                    maxVisibleNumber: [3, 9, 9],
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.BLOOD_GLUCOSE
                    }
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.HEART_RATE,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 3,
                    decimalDigits: 0,
                    modelValue: 70,
                    maxVisibleNumber: [1, 9, 9],
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.HEART_RATE
                    }
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }]

        }
    },

    {
      id: SYS_PAGE.MOOD,
      main: {
          inputs: [
              {
                  id: "value",
                  tag: INPUT_TYPE.RADIO_LIST,
                  name: "value",
                  options: Object.values(userMoods),
                  autoCapitalize: "sentences",
                  required: true
              },
              { ...formCommonFields.dateTimeInput },
              { ...formCommonFields.caregiverWithDynamicData },
              { ...formCommonFields.observation }
          ],
          buttons: [
              { id: "submit" }
          ]
      }
    },
    {
        id: SYS_PAGE.PAIN_LEVEL,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 1,
                    decimalDigits: 0,
                    modelValue: 3,
                    maxVisibleNumber: [9],
                    required: true
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.SLEEP,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 1,
                    decimalDigits: 0,
                    modelValue: 7,
                    maxVisibleNumber: [9],
                    required: true
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.WATER_INTAKE,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 3,
                    decimalDigits: 0,
                    modelValue: 250,
                    maxVisibleNumber: [9, 9, 9],
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.WATER_INTAKE
                    }
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
      id: SYS_PAGE.MEAL_ACCEPTANCE,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.INPUT,
                    name: "value",
                    for: "value",
                    inputType: "text",
                    autoCapitalize: "sentence",
                    required: true
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.WEIGHT,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.NUMBER_PICKER,
                    name: "value",
                    for: "value",
                    integerDigits: 3,
                    decimalDigits: 1,
                    modelValue: 90,
                    maxVisibleNumber: [5, 9, 9],
                    required: true,
                    mods: {
                        hasMeasurementUnit: true,
                        measurementUnitType: SYS_PAGE.WEIGHT
                    }
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
    {
        id: SYS_PAGE.NECESSITIES,
        main: {
            inputs: [
                {
                    id: "value",
                    tag: INPUT_TYPE.INPUT,
                    name: "value",
                    for: "value",
                    inputType: "text",
                    autoCapitalize: "sentence",
                    required: true
                },
                { ...formCommonFields.dateTimeInput },
                { ...formCommonFields.caregiverWithDynamicData },
                { ...formCommonFields.observation }
            ],
            buttons: [
                { id: "submit" }
            ]
        }
    },
] satisfies FormRegularTemplate[]

export const footers = [
    {
        id: SYS_PAGE.BODY_TEMPERATURE,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.BODY_TEMPERATURE].iconFill,
                link: `/register/${SYS_PAGE['BODY_TEMPERATURE']}`
            }
        ]
    },
    {
        id: SYS_PAGE.BLOOD_PRESSURE,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.BLOOD_PRESSURE].iconFill,
                link: `/register/${SYS_PAGE['BLOOD_PRESSURE']}`
            }
        ]
    },
    {
        id: SYS_PAGE.OXYGEN_SATURATION,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.OXYGEN_SATURATION].iconFill,
                link: `/register/${SYS_PAGE['OXYGEN_SATURATION']}`
            }
        ]
    },
    {
        id: SYS_PAGE.BLOOD_GLUCOSE,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.BLOOD_GLUCOSE].iconFill,
                link: `/register/${SYS_PAGE['BLOOD_GLUCOSE']}`
            }
        ]
    },
    {
        id: SYS_PAGE.HEART_RATE,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.HEART_RATE].iconFill,
                link: `/register/${SYS_PAGE['HEART_RATE']}`
            }
        ]
    },

    {
        id: SYS_PAGE.MOOD,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.MOOD].iconFill,
                link: `/register/${SYS_PAGE['MOOD']}`
            }
        ]
    },
    {
        id: SYS_PAGE.PAIN_LEVEL,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.PAIN_LEVEL].iconFill,
                link: `/register/${SYS_PAGE['PAIN_LEVEL']}`
            }
        ]
    },
    {
        id: SYS_PAGE.SLEEP,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.SLEEP].iconFill,
                link: `/register/${SYS_PAGE['SLEEP']}`
            }
        ]
    },
    {
        id: SYS_PAGE.WATER_INTAKE,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.WATER_INTAKE].iconFill,
                link: `/register/${SYS_PAGE['WATER_INTAKE']}`
            }
        ]
    },
    {
        id: SYS_PAGE.MEAL_ACCEPTANCE,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.MEAL_ACCEPTANCE].iconFill,
                link: `/register/${SYS_PAGE['MEAL_ACCEPTANCE']}`
            }
        ]
    },
    {
        id: SYS_PAGE.WEIGHT,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.WEIGHT].iconFill,
                link: `/register/${SYS_PAGE['WEIGHT']}`
            }
        ]
    },
    {
        id: SYS_PAGE.NECESSITIES,
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.NECESSITIES].iconFill,
                link: `/register/${SYS_PAGE['NECESSITIES']}`
            }
        ]
    },

    {
        id: SYS_PAGE['MEDICINES'],
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.MEDICINES].iconFill,
                link: `/register/${SYS_PAGE['MEDICINES']}`
            }
        ]
    },
    {
        id: SYS_PAGE['ALLERGIES'],
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.ALLERGIES].iconFill,
                link: `/register/${SYS_PAGE['ALLERGIES']}`
            }
        ]
    },
    {
        id: SYS_PAGE['DOCTORS'],
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.DOCTORS].iconFill,
                link: `/register/${SYS_PAGE['DOCTORS']}`,
            }
        ]
    },
    {
        id: SYS_PAGE['CAREGIVERS'],
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.CAREGIVERS].iconFill,
                link: `/register/${SYS_PAGE['CAREGIVERS']}`
            }
        ]
    },
    {
        id: SYS_PAGE['HEALTH_PLANS'],
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.HEALTH_PLANS].iconFill,
                link: `/register/${SYS_PAGE['HEALTH_PLANS']}`
            }
        ]
    },
    {
        id: SYS_PAGE['EMERGENCY_CONTACTS'],
        buttons: [
            {
                id: "primary",
                leftIcon: pages[SYS_PAGE.EMERGENCY_CONTACTS].iconFill,
                link: `/register/${SYS_PAGE['EMERGENCY_CONTACTS']}`
            }
        ]
    }
]

export const popupTypes = {
    create: {
        title: "create",
        submitLabel: "add",
        readOnly: false,
        showSubmit: true
    },
    edit: {
        title: "edit",
        submitLabel: "save",
        readOnly: false,
        showSubmit: true
    }
} satisfies Record<
    FormType,
    {
        title: string
        submitLabel: string
        readOnly: boolean
        showSubmit: boolean
    }
>

export const mainNavigationBar = [
    pages[SYS_PAGE.HOME],
    pages[SYS_PAGE.REGISTRIES],
    pages[SYS_PAGE.WEEK_SCHEDULE],
    pages[SYS_PAGE.PATIENT_DATA]
]

export const socialMedias = {
    github: {
        id: "github",
        iconFill: iconFill["github"],
        iconLine: iconLine["github"],
        href: "https://github.com/LuizGustavo1001",
        name: "GitHub"
    }
}

export const aboutView = {
    social: [
        socialMedias['github']
    ],
    version: "2.4.1"
}

export const weekScheculeView = {
    weekDaysFormat
}