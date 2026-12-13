import { SYS_PREFERENCE, SYS_PREFERENCE_COMPONENT } from "../constants/sysPreferences"
import { COLOR_SCHEME_OPTIONS, LANGUAGE_OPTIONS, THEME_OPTIONS, UNITS_OPTIONS } from "../locales/projectConfig"

export type Preference =
    | typeof THEME_OPTIONS[number]["id"]
    | typeof LANGUAGE_OPTIONS[number]["id"]
    | typeof UNITS_OPTIONS[number]["id"]
    | typeof COLOR_SCHEME_OPTIONS[number]["id"]

export type SystemPreference = typeof SYS_PREFERENCE[keyof typeof SYS_PREFERENCE]

export type SysPreferenceComponent = typeof SYS_PREFERENCE_COMPONENT[keyof typeof SYS_PREFERENCE_COMPONENT]
