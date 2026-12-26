import { FOLLOW_UPS_PAGE, MANAGE_PAGE, MONITORING_PAGE, VITAL_SIGNS_PAGE } from "../constants/sysPages"
import type { IVitalSign } from "../interfaces/database/IVitalSign"
import type { IFollowUp } from "../interfaces/database/IFollowUp"

export type FollowUpType = typeof FOLLOW_UPS_PAGE[number]
export type VitalSignType = typeof VITAL_SIGNS_PAGE[number]
export type MonitoringType = FollowUpType | VitalSignType
export type ManagePageType = typeof MANAGE_PAGE[number]
export type MonitoringPageType = typeof MONITORING_PAGE[number]

export type MonitoringRecord = IVitalSign | IFollowUp