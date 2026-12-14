import type { Preference, SysPreferenceComponent } from "../../types/sysPreferences"

export interface PreferenceItem {
    id: string
    name: string
    component: SysPreferenceComponent
    options?: Preference[]
}

export interface PreferenceHandler {
    getValue: () => string
    setValue: (value: string) => void
}