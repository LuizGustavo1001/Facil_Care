import { SYS_PREFERENCE, SYS_PREFERENCE_COMPONENT } from "../constants/sysPreferences"
import { SYS_COLOR_THEME } from "../constants/sysColorSchemes"
import { SYS_UNIT } from "../constants/sysUnits"
import type { SYS_LANGUAGE } from "../constants/sysLanguages"
import type {THEME_PREFERENCE } from "../constants/sysThemes"

export type Preference =
    | typeof THEME_PREFERENCE
    | typeof SYS_LANGUAGE
    | typeof SYS_UNIT
    | typeof SYS_COLOR_THEME

export type SystemPreference = typeof SYS_PREFERENCE[keyof typeof SYS_PREFERENCE]

export type SysPreferenceComponent = typeof SYS_PREFERENCE_COMPONENT[keyof typeof SYS_PREFERENCE_COMPONENT]
