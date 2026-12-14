import { BUTTON_ACTION } from "../../constants/components/emergencyData"

export type EmergencyButtonAction = typeof BUTTON_ACTION[keyof typeof BUTTON_ACTION]