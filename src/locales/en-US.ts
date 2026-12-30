import { SYS_PAGE } from "../constants/sysPages"
import { THEME_PREFERENCE as THEMES } from "../constants/sysThemes"
import { SYS_LANGUAGE } from "../constants/sysLanguages"
import { SYS_UNIT } from "../constants/sysUnits"
import { FORM_TYPE } from "../constants/components/forms"
import { USER_MOOD } from "../constants/components/appItems"
import { DAY_PERIOD } from "../constants/dates"
import { SYS_COLOR_THEME } from "../constants/sysColorSchemes"
import { SYS_PREFERENCE } from "../constants/sysPreferences"
import { ROUTE_ADMIN } from "./projectConfig"

export default {
    pageTitle: {
        [SYS_PAGE.HOME]: "Home Page",
        [SYS_PAGE.REGISTRIES]: "Manage Medical Data",
        [SYS_PAGE.PATIENT_DATA]: "Patient Data",
        [SYS_PAGE.WEEK_SCHEDULE]: "Week Medication Schedule",

        [SYS_PAGE.QUICK_ACCESS]: "Customize Quick Access",

        [SYS_PAGE.VITAL_SIGNS]: "Vital Signs",
        [SYS_PAGE.FOLLOW_UPS]: "Physiological and Behavioral Monitoring",
        [SYS_PAGE.REGISTER]: "Register",

        [SYS_PAGE.EMERGENCY_DATA]: "Emergency Data",

        [SYS_PAGE.MEDICINES]: "Medications",
        [SYS_PAGE.ALLERGIES]: "Allergies",
        [SYS_PAGE.DOCTORS]: "Doctors",
        [SYS_PAGE.CAREGIVERS]: "Caregivers",
        [SYS_PAGE.HEALTH_PLANS]: "Health Plans",
        [SYS_PAGE.EMERGENCY_CONTACTS]: "Emergency Contacts",

        [SYS_PAGE.DATA_MANAGEMENT]: "Data Management",

        [SYS_PAGE.IMPORT]: "Import Data",
        [SYS_PAGE.IMPORT_P2P]: "Import Via P2P",
        [SYS_PAGE.IMPORT_QR_CODE]: "Import Via QR Code",
        [SYS_PAGE.IMPORT_FILE]: "Import Backup File",

        [SYS_PAGE.EXPORT]: "Export Data",
        [SYS_PAGE.EXPORT_JSON]: "Export Backup File",
        [SYS_PAGE.EXPORT_QR_CODE]: "Export Via QR Code",

        [SYS_PAGE.USER_MANUAL]: "User's Manual",
        [SYS_PAGE.TERMS]: "Terms",

        [SYS_PAGE.BODY_TEMPERATURE]: "Body Temperature",
        [SYS_PAGE.BLOOD_PRESSURE]: "Blood Pressure",
        [SYS_PAGE.OXYGEN_SATURATION]: "Oxygen Saturation",
        [SYS_PAGE.BLOOD_GLUCOSE]: "Blood Glucose",
        [SYS_PAGE.HEART_RATE]: "Heart Rate",

        [SYS_PAGE.MOOD]: "Mood",
        [SYS_PAGE.PAIN_LEVEL]: "Pain Level",
        [SYS_PAGE.SLEEP]: "Slee Quality",
        [SYS_PAGE.WATER_INTAKE]: "Water Intake",
        [SYS_PAGE.MEAL_ACCEPTANCE]: "Meal Acceptance",
        [SYS_PAGE.WEIGHT]: "Weight",
        [SYS_PAGE.NECESSITIES]: "Monitoring of Bowel and Urine",

        [SYS_PAGE.NOTIFICATIONS]: "Notifications",
        [SYS_PAGE.ERASE]: "Erase Data",
        [SYS_PAGE.PREFERENCES]: "Preferences",
        [SYS_PAGE.ABOUT]: "About FacilCare"
    },

    meta: {
        [SYS_PAGE.HOME]: "Home",
        [SYS_PAGE.REGISTRIES]: "Registries",
        [SYS_PAGE.PATIENT_DATA]: "Patient Data",
        [SYS_PAGE.WEEK_SCHEDULE]: "Week Medication Schedule",

        [SYS_PAGE.QUICK_ACCESS]: "Customize Quick Access",

        [SYS_PAGE.MONITORING]: "Monitoring",
        [SYS_PAGE.MANAGE]: "Manage",
        [SYS_PAGE.EMERGENCY_DATA]: "Emergency Data",
        [SYS_PAGE.PREFERENCES]: "Preferences",
        register: "Register",
        [SYS_PAGE.USER_MANUAL]: "User's Manual",
        [SYS_PAGE.TERMS]: "Terms",
        notFound: 'Page not Found',
        [SYS_PAGE.ERASE]: "Erase Data",
        [SYS_PAGE.DATA_MANAGEMENT]: "Data Management",
        [SYS_PAGE.IMPORT]: "Import Data",
        [SYS_PAGE.EXPORT]: "Export Data",
        [SYS_PAGE.ABOUT]: "About"
    },

    utils: {
        hello: "Hello",
        edit: "Edit",
        understood: "Understood",
        later: "Later",
        quickAccess: "Quick Access",
        updateNow: "Update Now",
        developedBy: "Developed by",
        addSchedule: "Add Schedule",

        administered: "Administered",
        pending: "Pending",

        all: "All",
        today: "Today",

        dropHere: "Drop the file here",

        confirm: "Confirm",
        cancel: "Cancel",

        yes: "Yes",
        no: "No",

        deleteAccount: "Erase Data",
        homePage: "Back to home page",
        years: "years",
        back: "Click here to get back",
        selectOption: "Select an option",
        pageFallback: {
            title: "Page not found",
            button: "Click to go to the homepage",
        },
        notFoundCard: {
            item: "No item found..",
            notification: "No new notification found...",
            noMedicinesToday: "There are no medications to be administered today!"
        },
        vitalSign: "Vital Sign",
        followUp: "Follow Up",
        measurements: "Measurement",

        bloodPressure: "Blood Pressure",
        systolic: "Systolic",
        diastolic: "Diastolic",

        delete: "Delete",
        viewAdministered: "View Administered Medications"
    },

    dayPeriod: {
        [DAY_PERIOD.MORNING]: {
            label: "Morning",
            greetings: "Good morning",
        },

        [DAY_PERIOD.EVENING]: {
            label: "Evening",
            greetings: "Good evening",
        },

        [DAY_PERIOD.AFTERNOON]: {
            label: "Afternoon",
            greetings: "Good afternoon",
        }
    },

    options: {
        speciality: {
            cardiology: "Cardiology",
            dermatology: "Dermatology",
            endocrinology: "Endocrinology",
            geriatrics: "Geriatrics",
            gynecology: "Gynecology",
            neurology: "Neurology",
            ophthalmology: "Ophthalmology",
            orthopedics: "Orthopedics",
            pediatrics: "Pediatrics",
            psychiatry: "Psychiatry",
            psychologist: "Psychologist",
            generalPractice: "General Practice",
            other: "Other"
        },
        kinship: {
            son: "Son",
            daughter: "Daughter",
            father: "Father",
            mother: "Mother",
            uncle: "Uncle",
            auntie: "Auntie",
            grandmother: "Grandmother",
            grandfather: "Grandfather",
            husband: "Husband",
            cousin: "Cousin",
            wife: "Wife",
            friend: "Friend",
            other: "Other"
        },
        routeAdmin: {
            [ROUTE_ADMIN.ORAL]: "Oral",
            [ROUTE_ADMIN.TOPICAL]: "Topical (Cutaneous)",
            [ROUTE_ADMIN.INTRAVENOUS]: "Intravenous",
            [ROUTE_ADMIN.SUSPENSORION]: "Suspensorion"
        },
        bloodType: {
            o_negative: "O-",
            o_positive: "O+",
            a_negative: "A-",
            a_positive: "A+",
            b_negative: "B-",
            b_positive: "B+",
            ab_negative: "AB-",
            ab_positive: "AB+"
        },
        [SYS_PREFERENCE.UNIT]: {
            [SYS_UNIT.METRIC]: "Metric",
            [SYS_UNIT.IMPERIAL]: "Imperial"
        },
        [SYS_PREFERENCE.THEME]: {
            [THEMES.LIGHT]: "Light Mode",
            [THEMES.DARK]: "Dark Mode",
            [THEMES.SYSTEM]: "Follow System",
            [THEMES.HIGH_CONTRAST]: "High Contrast"
        },
        [SYS_PREFERENCE.LANGUAGE]: {
            [SYS_LANGUAGE.PT_BR]: "Portuguese Brazil",
            [SYS_LANGUAGE.EN_US]: "English"
        },
        [SYS_PREFERENCE.SCHEME]: {
            [SYS_COLOR_THEME.BLUE]: "Blue",
            [SYS_COLOR_THEME.RED]: "Red",
            [SYS_COLOR_THEME.GREEN]: "Green",
            [SYS_COLOR_THEME.YELLOW]: "Yellow",
            [SYS_COLOR_THEME.PURPLE]: "Purple",
            [SYS_COLOR_THEME.ORANGE]: "Orange",
        }
    },

    views: {
        [SYS_PAGE.HOME]: {
            todaysMedicines: "Daily Medications",
            newMedicine: "New Medication",
            quickAccess: {
                [SYS_PAGE.VITAL_SIGNS]: { title: "Vital Signs" },
                [SYS_PAGE.FOLLOW_UPS]: { title: "Follow Ups" },

                [SYS_PAGE.MOOD]: { title: "Mood" },
                [SYS_PAGE.PAIN_LEVEL]: { title: "Pain" },
                [SYS_PAGE.SLEEP]: { title: "Sleepness" },
                [SYS_PAGE.WATER_INTAKE]: { title: "Water" },
                [SYS_PAGE.MEAL_ACCEPTANCE]: { title: "Meal" },
                [SYS_PAGE.WEIGHT]: { title: "Weight" },
                [SYS_PAGE.NECESSITIES]: { title: "Necessities" },

                [SYS_PAGE.BODY_TEMPERATURE]: { title: "Body Temperature" },
                [SYS_PAGE.BLOOD_PRESSURE]: { title: "Pressure" },
                [SYS_PAGE.OXYGEN_SATURATION]: { title: "Oxygen" },
                [SYS_PAGE.BLOOD_GLUCOSE]: { title: "Glucose" },
                [SYS_PAGE.HEART_RATE]: { title: "Heart Rate" },

                [SYS_PAGE.ALLERGIES]: { title: "Allergies" },
                [SYS_PAGE.DOCTORS]: { title: "Doctors" },
                [SYS_PAGE.CAREGIVERS]: { title: "Caregivers" },
                [SYS_PAGE.MEDICINES]: { title: "Medications" },
                [SYS_PAGE.MEDICINE_REGISTRIES]: { title: "Registries" },
                [SYS_PAGE.HEALTH_PLANS]: { title: "Plans" },
                [SYS_PAGE.EMERGENCY_CONTACTS]: { title: "Contacts" },

                [SYS_PAGE.EMERGENCY_DATA]: { title: "Emergency" },

                [SYS_PAGE.IMPORT]: { title: "Import" },
                [SYS_PAGE.EXPORT]: { title: "Export" },

                [SYS_PAGE.PREFERENCES]: { title: "Preferences" }
            }
        },

        [SYS_PAGE.QUICK_ACCESS]: {
            descriptions: [
                "Here you can toggle the home page shortcuts displayed at \"quick access\"",
                "Click an item bellow to remove or add a shortcut to the quick access"
            ],
            selected: {
                title: "Selected Items"
            },
            available: {
                title: "Available Items",
            }
        },

        [SYS_PAGE.REGISTRIES]: {
            registers: { title: "Registers" },
            patient: { title: "Patient" },
            others: { title: "Others" }
        },

        [SYS_PAGE.PATIENT_DATA]: {
            general: { title: "General" },
            manageData: { title: "Manage Data" },
            others: { title: "Others" }
        },

        [SYS_PAGE.WEEK_SCHEDULE]: {
            subtitle: "View here the medications the patient should take each day of the week"
        },

        [SYS_PAGE.REGISTER]: {
            categories: {
                [SYS_PAGE.MEDICINES]: { title: "Medication" },

                [SYS_PAGE.BODY_TEMPERATURE]: { title: "Body Temperature" },
                [SYS_PAGE.BLOOD_PRESSURE]: { title: "Blood Pressure" },
                [SYS_PAGE.OXYGEN_SATURATION]: { title: "Oxygen Saturation" },
                [SYS_PAGE.BLOOD_GLUCOSE]: { title: "Blood Glucose" },
                [SYS_PAGE.HEART_RATE]: { title: "Heart Rate" },

                [SYS_PAGE.MOOD]: { title: "Mood" },
                [SYS_PAGE.PAIN_LEVEL]: { title: "Pain Level" },
                [SYS_PAGE.SLEEP]: { title: "Sleep Quality" },
                [SYS_PAGE.WATER_INTAKE]: { title: "Water Intake" },
                [SYS_PAGE.MEAL_ACCEPTANCE]: { title: "Meal Acceptance" },
                [SYS_PAGE.WEIGHT]: { title: "Weight" },
                [SYS_PAGE.NECESSITIES]: { title: "Necessities" },

                [SYS_PAGE.ALLERGIES]: { title: "Allergy" },
                [SYS_PAGE.DOCTORS]: { title: "Doctor" },
                [SYS_PAGE.CAREGIVERS]: { title: "Caregiver" },
                [SYS_PAGE.HEALTH_PLANS]: { title: "Health Plan" },
                [SYS_PAGE.EMERGENCY_CONTACTS]: { title: "Emergency Contact" }
            }
        },

        [SYS_PAGE.MONITORING]: {
            [SYS_PAGE.VITAL_SIGNS]: {
                subtitle: "Select one of the options bellow to view the desired information individualy",

                items: {
                    [SYS_PAGE.BODY_TEMPERATURE]: { title: "Body Temperature" },
                    [SYS_PAGE.BLOOD_PRESSURE]: { title: "Blood Pressure" },
                    [SYS_PAGE.OXYGEN_SATURATION]: { title: "Oxygen Saturation" },
                    [SYS_PAGE.BLOOD_GLUCOSE]: { title: "Glucose" },
                    [SYS_PAGE.HEART_RATE]: { title: "Heartbeat" }
                }
            },

            [SYS_PAGE.FOLLOW_UPS]: {
                subtitle: "Select one of the options bellow to view the desired information individualy",

                items: {
                    [SYS_PAGE.MOOD]: { title: "Mood" },
                    [SYS_PAGE.PAIN_LEVEL]: { title: "Pain Level" },
                    [SYS_PAGE.SLEEP]: { title: "Sleep Quality" },
                    [SYS_PAGE.WATER_INTAKE]: { title: "Water Intake" },
                    [SYS_PAGE.MEAL_ACCEPTANCE]: { title: "Meal Acceptance" },
                    [SYS_PAGE.WEIGHT]: { title: "Weight" },
                    [SYS_PAGE.NECESSITIES]: { title: "Bowel and Urine" }
                }
            }
        },

        [SYS_PAGE.EMERGENCY_DATA]: {
            categories: {
                patient: {
                    title: "Patient Information",
                    subtitle: "Click in a option to edit patient data",
                    buttons: {
                        name: {  title: "Full Name" },
                        birthDate: { title: "Birth Date", },
                        bloodType: { title: "Blood Type", },
                        address: { title: "Address" }
                    }
                },

                [SYS_PAGE.EMERGENCY_CONTACTS]: { title: "Emergency Contacts" },

                [SYS_PAGE.ALLERGIES]: { title: "Known Allergies" },

                [SYS_PAGE.HEALTH_PLANS]: { title: "Health Ensure Plans" },

                others: {
                    title: "Others",
                    buttons: {
                        [SYS_PAGE.DOCTORS]: { title: "Registered Doctors" },
                        [SYS_PAGE.MEDICINES]: { title: "Registered Medications" },
                        [SYS_PAGE.CAREGIVERS]: { title: "Registered Caregivers" }
                    }
                }
            },

            fallback: "No Information founded for this category"
        },

        [SYS_PAGE.MEDICINES]: {
            categories: {
                registers: { title: "Registered Medication" }
            }
        },

        [SYS_PAGE.ALLERGIES]: {
            categories: {
                registers: {
                    title: "Registered Allergies"
                }
            }
        },

        [SYS_PAGE.DOCTORS]: {
            categories: {
                registers: { title: "Registered Doctors" }
            }
        },

        [SYS_PAGE.CAREGIVERS]: {
            categories: {
                registers: { title: "Registered Caregivers" }
            }
        },

        [SYS_PAGE.HEALTH_PLANS]: {
            categories: {
                registers: { title: "Registered Health Plans" }
            }
        },

        [SYS_PAGE.EMERGENCY_CONTACTS]: {
            categories: {
                registers: { title: "Registered Emergency Contacts" }
            }
        },

        [SYS_PAGE.PREFERENCES]: {
            categories: {
                general: {
                    title: "General",
                    items: {
                        [SYS_PREFERENCE.THEME]: { title: "System Theme" },
                        [SYS_PREFERENCE.LANGUAGE]: { title: "System Language" },
                        [SYS_PREFERENCE.UNIT]: { title: "Unit of Measurement" },
                        [SYS_PREFERENCE.SCHEME]: { title: "Color Scheme" }
                    }
                }
            }
        },

        [SYS_PAGE.DATA_MANAGEMENT]: {
            categories: {
                [SYS_PAGE.EXPORT]: {
                    buttons: {
                        [SYS_PAGE.EXPORT_QR_CODE]: {
                            title: "Via QR Code",
                            description: "QR code scanning for P2P connection between 2 devices"
                        },
                        [SYS_PAGE.EXPORT_JSON]: {
                            title: "Generate Backup File",
                            description: "Download a file in JSON format to perform a manual backup in the future"
                        }
                    }
                },
                [SYS_PAGE.IMPORT]: {
                    buttons: {
                        [SYS_PAGE.IMPORT_QR_CODE]: {
                            title: "QR Code Scanning",
                            description: "Scan the QR Code with your device câmera to retrieve the patient data"
                        },
                        [SYS_PAGE.IMPORT_FILE]: {
                            title: "Backup File",
                            description: "Select a valid backup file to import the patient data"
                        }
                    }
                }
            }
        },

        [SYS_PAGE.IMPORT]: {
            subtitle: "Select one of the options down bellow to import patient data",
            successImport: "Patient Data was imported successfully",

            categories: {
                [SYS_PAGE.IMPORT_P2P]: {
                    title: "Connecting to Emitter",
                    badges: {
                        finding: "Locating emitter device",
                        receiving: "Receiving and applying patient data on database",
                        done: "Patient data imported with success"
                    }
                },

                [SYS_PAGE.IMPORT_QR_CODE]: {
                    title: "Scan QR Code",

                    regularSubtitles: [
                        "Position the QR Code within the reading area",
                        "The transferring process will start right after the code scanning"
                    ],
                    destructiveSubtitles: [
                        "Obs: You needs a network connection to process the transferring"
                    ],

                    badges: {
                        UnavailableDeviceCamera: "Unavailable Device Camera",
                        InvalidQrCode: "Invalid QR Code",
                        readQRCode: "Read QR Code",
                        scanning: "Align the QR code at the center of the camera"
                    }
                },

                [SYS_PAGE.IMPORT_FILE]: {
                    title: "Import Data via Local File",

                    regularSubtitles: [
                        "Select a previously exported backup file to restore patient information",
                    ],

                    badges: {
                        restoring: "Importing Data",
                        selectFile:  "Select Backup File"
                    }
                }
            }
        },

        [SYS_PAGE.EXPORT]: {
            subtitle: "Select one of the options down bellow to export patient data",

            categories: {
                [SYS_PAGE.EXPORT_QR_CODE]: {
                    title: "Via QR Code",

                    regularSubtitles: [
                        "Scan the QR code below to transfer patient data from your device to another",
                        "The devices do not need to be connected to the same internet for the process to work"
                    ],
                    destructiveSubtitles: [
                        "Obs: You needs a network connection to generate QR Code"
                    ],

                    badges: {
                        generate: "Generate Tranfer QR Code",
                        generating: "Creating QR Code",
                        awaiting: "Waiting another device scan",
                        cancel: "Cancel QR Code",
                        conectionEstablished: "Connection Established! Sending data",
                        done: "Transferring concluded succesfully"
                    },
                },
                [SYS_PAGE.EXPORT_JSON]: {
                    title: "Via Backup File",

                    regularSubtitles: [
                        "Download a raw copy of the patient data",
                        "To backup manually, access the 'import' page at patient options"
                    ],

                    badges: {
                        exporting: "Exporting",
                        download: "Download Backup File"
                    }
                }
            }
        },

        [SYS_PAGE.ERASE]: {
            categories: {
                erase: {
                    title: "Erase Patient Data",

                    regularSubtitles: [
                        "By clicking the button below, ALL patient data will be reset to the default"
                    ],
                    destructiveSubtitles: [
                        "Make sure to export the patient data if you want to save them"
                    ],

                    buttons: [
                        "Reset Patient Data"
                    ],

                    confirmDelete: "Are you sure you want to reset patient data to the default",
                    successDelete: "Patient data has been reset to the default with success"
                }
            }
        },

        [SYS_PAGE.USER_MANUAL]: {},

        [SYS_PAGE.TERMS]: {
            categories: {
                consciousUse: {
                    title: "Disclaimer and Conscious Use",
                    contents: [
                        {
                            title: "Registered Data Responsiblity",
                            regularSubtitles: [
                                `FacilCare acts strictly as a tool to assist with and organize the caregiver's routine`,
                                `We are not responsible for incorrect dosage, schedules, or the medication name registered, as it 
                                is the sole responsibility of the user to register and verify the data correctly`
                            ]
                        },
                        {
                            title: "Medical Warning",
                            regularSubtitles: [
                                `This app does not replace professional medical opinion, diagnosis, prescription, or monitoring. 
                                In case of a health emergency, immediately contact the emergency services or the doctors listed in the patient's record`
                            ]
                        }
                    ]
                },
                dataPrivacy: {
                    title: "Data Privacy",
                    contents: [
                        {
                            title: "Where is Your Data Stored?",
                            regularSubtitles: [
                                `All personal data (name, age, blood type, and emergency contacts, for example), 
                                 physiological registries (vital signs, mood, sleep, and others), and medical history are stored only 
                                 on the user's device, using the embedded browser's database (IndexedDB)`
                            ]
                        },
                        {
                            title: "Without Cloud Servers",
                            regularSubtitles: [
                                `FacilCare does not have a cloud database or central storage servers. Personal patient data will never be sent, 
                                collected, or processed by developers or third parties in a deliberate way`
                            ]
                        }
                    ]
                },
                telemetry: {
                    title: "Absence of Trackers and Telemetry",
                    contents: [
                        {
                            title: "No Accounts or External Sign-in",
                            regularSubtitles: [
                                `The system does not require sign-up with an e-mail, passwords, or remote server authentication`
                            ]
                        },
                        {
                            title: "No Tracker Cookies or Analytics",
                            regularSubtitles: [
                                `The system does not use tracking cookies or external telemetry and behavior analytics tools`
                            ]
                        }
                    ]
                },
                devicePermissions: {
                    title: "Device Permissions",
                    subtitle: `To offer a complete experience, the system requires some specific permissions that operate strictly on the user’s device`,
                    contents: [
                        {
                            title: "Device Camera",
                            regularSubtitles: [
                                "Device camera are used only at patient data backup throught the QR code scan"
                            ]
                        },
                        {
                            title: "Notifications (under development)",
                            regularSubtitles: [
                                `Notifications are used only to trigger visual and sound alerts at the exact administration time for each registered medication`
                            ]
                        },
                        {
                            title: "Storage Persistence",
                            regularSubtitles: [
                                `The application requests permission from the browser to ensure that the operating system does not delete the database during 
                                the device's automatic memory-clearing routines`
                            ]
                        }
                    ]
                },
                dataManagement: {
                    title: "Data Exchange, Backups and Transfer Between Device",
                    contents: [
                        {
                            title: "Manual Backup (JSON)",
                            regularSubtitles: [
                                `The user is responsible for preventing the physical loss of the device and may generate and download a backup file in '.JSON' 
                                format at any time`
                            ]
                        },
                        {
                            title: "Data Tranfer",
                            regularSubtitles: [
                                `When choosing to transfer data to another device via QR Code, FácilCare establishes a direct peer-to-peer connection between the two devices`,
                                `Network Note: A temporary internet connection is required to initially establish P2P pairing via QR code. No patient data is stored on that 
                                server—data traffic moves directly between the two devices`
                            ]
                        }
                    ]
                },
                dataExclusion: {
                    title: "Data Exclusion",
                    contents: [
                        {
                            title: "Cleaning Cache/Browser Storage",
                            regularSubtitles: [
                                `Since the data resides strictly within your browser, you can permanently delete it at any time by clearing the browser cache/storage for this site or by 
                                using the system's own reset option`
                            ]
                        }
                    ]
                }
            }
        },
    },

    footer: {
        [SYS_PAGE.HOME]: {
            buttons: {
                primary: {
                    title: "Administer Medication"
                }
            }
        },

        [SYS_PAGE.BODY_TEMPERATURE]: {
            buttons: {
                primary: {
                    title: "Record New Body Temperature"
                }
            }
        },
        [SYS_PAGE.BLOOD_PRESSURE]: {
            buttons: {
                primary: {
                    title: "Record New Blood Pressure"
                }
            }
        },
        [SYS_PAGE.OXYGEN_SATURATION]: {
            buttons: {
                primary: {
                    title: "Record New Oxygen Saturation"
                }
            }
        },
        [SYS_PAGE.BLOOD_GLUCOSE]: {
            buttons: {
                primary: {
                    title: "Record New Blood Glucose"
                }
            }
        },
        [SYS_PAGE.HEART_RATE]: {
            buttons: {
                primary: {
                    title: "Record New Heart Rate"
                }
            }
        },

        [SYS_PAGE.MOOD]: {
            buttons: {
                primary: {
                    title: "Record New Mood"
                }
            }
        },
        [SYS_PAGE.PAIN_LEVEL]: {
            buttons: {
                primary: {
                    title: "Record New Pain Level"
                }
            }
        },
        [SYS_PAGE.SLEEP]: {
            buttons: {
                primary: {
                    title: "Record New Sleep Quality"
                }
            }
        },
        [SYS_PAGE.WATER_INTAKE]: {
            buttons: {
                primary: {
                    title: "Record New Water Intake"
                }
            }
        },
        [SYS_PAGE.MEAL_ACCEPTANCE]: {
            buttons: {
                primary: {
                    title: "Record New Meal Acceptance"
                }
            }
        },
        [SYS_PAGE.WEIGHT]: {
            buttons: {
                primary: {
                    title: "Record New Weight"
                }
            }
        },
        [SYS_PAGE.NECESSITIES]: {
            buttons: {
                primary: {
                    title: "Record New Necessities"
                }
            }
        },

        [SYS_PAGE.MEDICINES]: {
            buttons: {
                primary: {
                    title: "Record New Medication"
                }
            }
        },

        [SYS_PAGE.ALLERGIES]: {
            buttons: {
                primary: {
                    title: "Record new Allergy"
                }
            }
        },

        [SYS_PAGE.DOCTORS]: {
            buttons: {
                primary: {
                    title: "Record New Doctor"
                }
            }
        },

        [SYS_PAGE.CAREGIVERS]: {
            buttons: {
                primary: {
                    title: "Record New Caregiver"
                }
            }
        },

        [SYS_PAGE.HEALTH_PLANS]: {
            buttons: {
                primary: {
                    title: "Record New Health Plan"
                }
            }
        },

        [SYS_PAGE.EMERGENCY_CONTACTS]: {
            buttons: {
                primary: {
                    title: "Record New Emergency Contact"
                }
            }
        }
    },

    [SYS_PAGE.NOTIFICATIONS]: {
        title: "Notifications",
        markAsRead: "Mark all as read"
    },

    charts: {
        filters: {
            today: { title: "Today" },
            week: { title: "7 days" },
            twoWeeks: { title: "14 days" },
            threeWeeks: { title: "21 days" },
            month: { title: "30 days" },
            twoMonths: { title: "60 days" },
            all: { title: "All" }
        },

        fallback: "No chart to the selected element",

        [SYS_PAGE.VITAL_SIGNS]: {
            fallback: "No valid measurement to display",

            [SYS_PAGE.BLOOD_PRESSURE]: {
                y_axis: "Blood Pressure",
                x_axis: "Measurement Date",
                values: {
                    systolic: "Systolic",
                    diastolic: "Diastolic"
                }
            },
            [SYS_PAGE.BODY_TEMPERATURE]: {
                y_axis: "Body Temperature",
                x_axis: "Measurement Date",
                values: {
                    value: "Body Temperature"
                }
            },
            [SYS_PAGE.OXYGEN_SATURATION]: {
                y_axis: "Oxygen Saturation",
                x_axis: "Measurement Date",
                values: {
                    value: "Oxygen Saturation"
                }
            },
            [SYS_PAGE.BLOOD_GLUCOSE]: {
                y_axis: "Blood Glucose",
                x_axis: "Measurement Date",
                values: {
                    value: "Blood Glucose"
                }
            },
            [SYS_PAGE.HEART_RATE]: {
                y_axis: "Heart Rate",
                x_axis: "Measurement Date",
                values: {
                    value: "Heart Rate"
                }
            }
        }
    },

    formPopupTypes: {
        [FORM_TYPE.CREATE]: { title: "Create" },
        [FORM_TYPE.EDIT]: { title: "Update" }
    },

    formTemplates: {
        name: {
            header: {
                title: "Patient Name"
            },

            main: {
                inputs: {
                    name: {
                        label: "Patient Name",
                        placeholder: "ex: Joshua Canny"
                    }
                }
            }
        },
        birthDate: {
            header: {
                title: "Birth Date"
            },

            main: {
                inputs: {
                    birthDate: {
                        label: "Birth Date"
                    }
                }
            }
        },
        bloodType: {
            header: {
                title: "Blood Type"
            },

            main: {
                inputs: {
                    bloodType: {
                        label: "Blood Type"
                    }
                }
            }
        },
        address: {
            header: {
                title: "Patient Address"
            },

            main: {
                inputs: {
                    address: {
                        label: "Address",
                        placeholder: "969 Cox Rd - Gastonia, NC"
                    }
                }
            }
        },

        [SYS_PAGE.BODY_TEMPERATURE]: {
            header: {
                title: "Body Temperature Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Temperature"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.BLOOD_PRESSURE]: {
            header: {
                title: "Blood Pressure Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Blood Pressure"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.OXYGEN_SATURATION]: {
            header: {
                title: "Oxygen Saturation Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Saturation"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.BLOOD_GLUCOSE]: {
            header: {
                title: "Blood Glucose Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Glucose"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.HEART_RATE]: {
            header: {
                title: "Heart Rate Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Heart Rate"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.MOOD]: {
            header: {
                title: "Mood Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "How are you feeling?"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.PAIN_LEVEL]: {
            header: {
                title: "Pain Level Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Pain Level"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.SLEEP]: {
            header: {
                title: "Sleep Quality Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Sleep Quality"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.WATER_INTAKE]: {
            header: {
                title: "Water Intake Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Amount"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.MEAL_ACCEPTANCE]: {
            header: {
                title: "Meal Acceptance Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Acceptance Description",
                        placeholder: "ex: The patient ate without any chewing difficulties...."
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.WEIGHT]: {
            header: {
                title: "Weight Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Weight"
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.NECESSITIES]: {
            header: {
                title: "Necessities Registry"
            },

            main: {
                inputs: {
                    value: {
                        label: "Description",
                        placeholder: "ex: Patient evacuating normally..."
                    },
                    dateTime: {
                        label: "Measurement Date-Time"
                    },
                    caregiverId: {
                        label: "Caregiver Responsible"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Mention any specific detail..."
                    }
                }
            }
        },

        [SYS_PAGE.MEDICINES]: {
            header: {
                title: "Medication Data"
            },

            main: {
                inputs: {
                    administrationWeekDays: {
                        label: "Administration Days"
                    },
                    name: {
                        label: "Medication Name",
                        placeholder: "Tylenol - 500mg"
                    },
                    routeAdmin: {
                        label: "Administration Route"
                    },
                    administrationTimes: {
                        label: "Horários de Administração"
                    },
                    observations: {
                        label: "Observations",
                        placeholder: "Observations here"
                    }
                }
            }
        },

        [SYS_PAGE.CAREGIVERS]: {
            header: {
                title: "Caregiver Data"
            },

            main: {
                inputs: {
                    name: {
                        label: "Caregiver's Name",
                        placeholder: "ex: Jane Doe"
                    },
                    startDate: {
                        label: "Care Start Date"
                    },
                    phone: {
                        label: "Contact Number",
                        placeholder: "(XXX) XXX-XXXX"
                    }
                }
            }
        },
        [SYS_PAGE.DOCTORS]: {
            header: {
                title: "Doctor Data"
            },

            main: {
                inputs: {
                    name: {
                        label: "Doctor's Name",
                        placeholder: "ex: Robert Johnson"
                    },
                    speciality: {
                        label: "Speciality"
                    },
                    phone: {
                        label: "Contact Number",
                        placeholder: "(XXX) XXX-XXXX"
                    }
                }
            }
        },
        [SYS_PAGE.ALLERGIES]: {
            header: {
                title: "Allergy Data"
            },

            main: {
                inputs: {
                    name: {
                        label: "Allergy's Name",
                        placeholder: "ex: Penicillin allergy"
                    }
                }
            }
        },
        [SYS_PAGE.HEALTH_PLANS]: {
            header: {
                title: "Health Plan Data"
            },

            main: {
                inputs: {
                    name: {
                        label: "Plan's Name",
                        plan: "SUS plan"
                    }
                }
            }
        },
        [SYS_PAGE.EMERGENCY_CONTACTS]: {
            header: {
                title: "Emergency Contact Data"
            },

            main: {
                inputs: {
                    name: {
                        label: "Contact's Name",
                        placeholder: "ex: William Larkin"
                    },
                    kinship: {
                        label: "Kinship"
                    },
                    phone: {
                        label: "Contact Number",
                        placeholder: "(XXX) XXX-XXXX"
                    }
                }
            }
        }
    },

    confirmPopupTemplates: {
        deleteConfirm: {
            title: "Are you sure that you want to remove the selected {item}"
        },
        resetData: {
            title: "Are you sure that you want to reset patient's data to default"
        }
    },

    infoCardMessages: {
        successDelete: {
            title: "Patient data has been reset to the default with success"
        },
        p2pDone: {
            title: "Patient data imported with success"
        },
        qrCodeDone: {
            title: "Transferring concluded succesfully"
        },
        successImport: {
            title: "Patient Data was imported successfully"
        }
    },

    warningMessages: {
        PatientNotFound: {
            title: "Patient not found"
        },
        PatientUpdated: {
            title: "Patient's data updated with success"
        },
        ItemNotFound: {
            title: "Item not found"
        },

        SystemDataReset: {
            title: "The patient data was reset successfully"
        },
        NotificationNotFound: {
            title: "The selected notification was not found"
        },

        NoVitalSignFound: {
            title: "No vital sign was found"
        },
        NoVitalSignByField: {
            title: "No vital sign was found based on the selected field"
        },
        NoVitalSignByDate: {
            title: "No vital sign was found based on the selected date interval"
        },
        NoVitalSignByFieldAndDate: {
            title: "No vital sign was found based on the selected date interval, and the field"
        },
        VitalSignNotFound: {
            title: "The selected vital sign not found"
        },
        VitalSignUpdated: {
            title: "The selected vital sign was updated successfully"
        },
        VitalSignDeleted: {
            title: "The selected vital sing was deleted successfully"
        },
        VitalSignCreated: {
            title:  "The vital sign was added successfully"
        },

        NoFollowUpFound: {
            title: "No follow up was found"
        },
        NoFollowUpByField: {
            title: "No follow up was found based on the selected field"
        },
        NoFollowUpByDate: {
            title: "No follow up was found based on the selected date interval"
        },
        NoFollowUpByFieldAndDate: {
            title: "No follow up was found based on the selected date interval, and the field"
        },
        FollowUpNotFound: {
            title: "The selected follow up was not found"
        },
        FollowUpUpdated: {
            title: "The selected follow up was updated successfully"
        },
        FollowUpDeleted: {
            title: "The selected follow up was deleted successfully"
        },
        FollowUpCreated: {
            title:  "The allergy was added successfully"
        },

        NoAllergyFound: {
            title: "No allergy was found"
        },
        AllergyNotFound: {
            title: "The selected allergy was not found"
        },
        AllergyUpdated: {
            title: "The selected allergy was updated successfully"
        },
        AllergyDeleted: {
            title: "The selected allergy was deleted successfully"
        },
        AllergyCreated: {
            title:  "The allergy was added successfully"
        },
        AllergyCreationFailed: {
            title: "Error trying to add new allergy, try again later"
        },
        AllergyUpdateFailed: {
            title: "Error trying to update allergy data, try again later"
        },
        AllergyDeleteFailed: {
            title: "Error trying to remove allergy, try again later"
        },

        NoCaregiverFound: {
            title:  "No caregiver was found"
        },
        CaregiverNotFound: {
            title: "The selected caregiver was not found"
        },
        CaregiverUpdated: {
            title:  "The selected caregiver was updated successfully"
        },
        CaregiverDeleted: {
            title: "The selected caregiver was deleted successfully"
        },
        CaregiverCreated: {
            title: "The caregiver was added successfully"
        },
        CaregiverCreationFailed: {
            title: "Error trying to add new caregiver, try again later"
        },
        CaregiverUpdateFailed: {
            title: "Error trying to update caregiver data, try again later"
        },
        CaregiverDeleteFailed: {
            title: "Error trying to remove caregiver, try again later"
        },

        NoDoctorFound: {
            title:  "No doctor was found"
        },
        DoctorNotFound: {
            title: "The selected doctor was not found"
        },
        DoctorUpdated: {
            title: "The selected doctor was updated successfully"
        },
        DoctorDeleted: {
            title: "The selected doctor was deleted successfully"
        },
        DoctorCreated: {
            title: "The doctor was added successfully"
        },
        DoctorCreationFailed: {
            title: "Error trying to add new doctor, try again later"
        },
        DoctorUpdateFailed: {
            title: "Error trying to update doctor data, try again later"
        },
        DoctorDeleteFailed: {
            title: "Error trying to remove doctor, try again later"
        },

        NoEmergencyContactFound: {
            title:  "No emergency contact was found"
        },
        EmergencyContactNotFound: {
            title: "The selected emergency contact was not found"
        },
        EmergencyContactUpdated: {
            title: "The selected emergency contact was updated successfully"
        },
        EmergencyContactDeleted: {
            title: "The selected emergency contact was deleted successfully"
        },
        EmergencyContactCreated: {
            title: "The emergency contact was added successfully"
        },
        EmergencyContactCreationFailed: {
            title: "Error trying to add new emergency contact, try again later"
        },
        EmergencyContactUpdateFailed: {
            title: "Error trying to update emergency contact data, try again later"
        },
        EmergencyContactDeleteFailed: {
            title: "Error trying to remove emergency contact, try again later"
        },

        NoHealthPlanFound: {
            title:  "No health plan was found"
        },
        HealthPlanNotFound: {
            title: "The selected health plan contact was not found"
        },
        HealthPlanUpdated: {
            title: "The selected health plan was updated successfully"
        },
        HealthPlanDeleted: {
            title: "The selected health plan was deleted successfully"
        },
        HealthPlanCreated: {
            title: "The health plan was added successfully"
        },
        HealthPlanCreationFailed: {
            title: "Error trying to add new health plan, try again later"
        },
        HealthPlanUpdateFailed: {
            title: "Error trying to update health plan data, try again later"
        },
        HealthPlanDeleteFailed: {
            title: "Error trying to remove health plan, try again later"
        },

        NoMedicineFound: {
            title: "No medcation was found"
        },
        MedicineNotFound: {
            title: "The selected medication was not found"
        },
        MedicineUpdated: {
            title: "The selected medication was updated successfully"
        },
        MedicineDeleted: {
            title: "The selected medication was deleted successfully"
        },
        MedicineCreated: {
            title: "The medication was added successfully"
        },
        MedicineCreationFailed: {
            title: "Error trying to add new medication, try again later"
        },
        MedicineUpdateFailed: {
            title: "Error trying to update medication data, try again later"
        },
        MedicineDeleteFailed: {
            title: "Error trying to remove medication, try again later"
        },

        QuickAccessListEmpty: {
            title: "No quick access shortcut was found"
        },
        QuickAccessItemNotFound: {
            title: "Shortcut added to the quick access was not found"
        },
        QuickAccessItemFound: {
            title: "Shortcut added to the quick access with success"
        },
        QuickAccessItemRemoved: {
            title: "Shortcut removed from the quick access successfully"
        },

        MedicineScheduleEmpty: {
            title: "No administration founded"
        },
        NoMedicineScheduleBySelectedDay: {
            title: "No administration founded within the selected week day"
        },
        MedicineScheduleFound: {
            title: "Administration founded"
        },
        MedicineScheduleNotFound: {
            title: "The specified administration was not found."
        },
        MedicineScheduleDeleted: {
            title: "The administration was removed successfully"
        },
        MedicineScheduleCreated: {
            title: "The administration was added successfully"
        },

        NoMedicineForToday: {
            title: "There are no medication to be administered today!"
        },

        InvalidDateInterval: {
            title: "Invalid date interval. Minimum date needs to be lower than maximum date"
        },

        ExportFailed: {
            title: "Error trying to export patient data"
        },
        ImportFailed: {
            title: "Error trying to import patient data"
        },
        P2PExportFailed: {
            title: "Error trying export patient data via QR Code"
        },
        P2PConnectionInterrupted: {
            title: "Connection between emitter and receiver interrupted befere conclusion"
        },
        P2PImportFailed: {
            title: "Error trying to import patient data via QR Code"
        },
        P2PReceiveFailed: {
            title: "Error receiving patient data via QR Code"
        },
        HostConnectionFailed: {
            title: "Error trying to connect to the other device"
        },
        HostNotFound: {
            title: "Data emitter not found. Try again later "
        },
        OfflineDevice: {
            title: "Your device is offline. Try again when online"
        },
        QRCodeGenFailed: {
            title: "Error generating QR Code"
        },
        JSONImportSuccess: {
            title: "Data imported with success"
        },
        exportJSONSuccess: {
            title: "Data exported with success"
        },

        InvalidBackupFile: {
            title: "Invalid backup file. Try again with another file"
        },
        linkCopied: {
            title: "Link copied to the clipboard!"
        },

        generic: {
            title: "An unexpected error occurred. Try again later"
        }
    },

    mainNavigationBar: {
        [SYS_PAGE.HOME]: { title: "Home" },
        [SYS_PAGE.REGISTRIES]: { title: "Registries" },
        [SYS_PAGE.WEEK_SCHEDULE]: { title: "Calendar" },
        [SYS_PAGE.PATIENT_DATA]: { title: "Others" }
    },

    pwaUpdate: {
        newVersion: {
            title: "New Version Available",
            description: "A new FacilCare version is available now. Update and enjoy the improvements"
        },
        upToDate: {
            title: "FacilCare ready to be used offline",
            description: "System updated successfully"
        }
    },

    userMoods: {
        [USER_MOOD.AWESOME]: {
            label: "Awesome"
        },
        [USER_MOOD.ANGRY]: {
            label: "Angry"
        },
        [USER_MOOD.FRUSTRATED]: {
            label: "Frustrated"
        },
        [USER_MOOD.HAPPY]: {
            label: "Happy"
        },
        [USER_MOOD.SAD]: {
            label: "Sad"
        },
        [USER_MOOD.SCARED]: {
            label: "Scared"
        },
        [USER_MOOD.STRESSED]: {
            label: "Stressed"
        }
    }
}