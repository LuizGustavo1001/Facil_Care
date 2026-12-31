import { FOLLOW_UPS_PAGE, MANAGE_PAGE, MONITORING_PAGE, SYS_PAGE, VITAL_SIGNS_PAGE } from "../sysPages"
import type { pages } from "../../locales/projectConfig"

export const QUICK_ACCESS_ITEM = [
    ...MONITORING_PAGE,
    ...FOLLOW_UPS_PAGE,
    ...VITAL_SIGNS_PAGE,

    ...MANAGE_PAGE,

    SYS_PAGE.EMERGENCY_DATA,

    SYS_PAGE.IMPORT,
    SYS_PAGE.EXPORT,

    SYS_PAGE.PREFERENCES
] as const satisfies readonly (keyof typeof pages)[]