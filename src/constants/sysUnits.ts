import { SYS_PAGE } from "./sysPages.js"

export const SYS_UNIT = {
    METRIC: "metric",
    IMPERIAL: "imperial"
} as const

export const UNIT_TRANSLATABLE_ITEM = [
    SYS_PAGE.BODY_TEMPERATURE,
    SYS_PAGE.WATER_INTAKE,
    SYS_PAGE.WEIGHT
] as const
