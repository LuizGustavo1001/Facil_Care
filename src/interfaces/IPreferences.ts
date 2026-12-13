import type { Preference, SysPreferenceComponent } from "../types/sysPreferences"

export interface PreferenceOption {
    id: Preference
}

export interface PreferenceItem {
    id: string
    name: string
    component: SysPreferenceComponent
    options?: PreferenceOption[]
}

export interface PreferenceHandler {
    getValue: () => string
    setValue: (value: string) => void
}