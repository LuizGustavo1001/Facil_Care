// Emegergency data button template
import type { EmergencyButtonAction } from "../../types/components/emergencyData"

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
    component?: string
    buttons?: ButtonConfig[]
    edit?: boolean
    href?: string
}