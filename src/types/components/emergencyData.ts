import { BUTTON_ACTION } from "../../constants/components/emergencyData"
import { EMERGENCY_CATEGORY_COMPONENT } from "../../constants/components/emergencyData"

export type EmergencyButtonAction = typeof BUTTON_ACTION[keyof typeof BUTTON_ACTION]

export type EmergencyCategoryComponent = typeof EMERGENCY_CATEGORY_COMPONENT[keyof typeof EMERGENCY_CATEGORY_COMPONENT]