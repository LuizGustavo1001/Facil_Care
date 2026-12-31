// Emegergency data button template
import type { EmergencyButtonAction, EmergencyCategoryComponent } from "../../types/components/views/emergencyData"

export interface ButtonConfig {
    id: string
    title?: string
    subtitle?: string[]
    icon?: string
    iconFill?: string
    color?: string
    href?: string
}

// Emegergency data category template
export interface CategoryConfig {
    id: string
    action?: EmergencyButtonAction
    component?: EmergencyCategoryComponent
    buttons?: ButtonConfig[]
    edit?: boolean
    href?: string
}