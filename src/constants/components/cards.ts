import { icons } from "../../assets/icons/icons"
import { iconLine } from "../../assets/icons/iconLine"

import type { ComponentSize } from "../../types/sysStylish"

// 1. Fallback Card
export const FALLBACK_CARD_TYPE = {
    ITEM: "item",
    NOTIFICATION: "notification",
    MEDICINE: "medicine"
} as const

export const FALLBACK_CARD_ICON: Record<string, string> = {
    [FALLBACK_CARD_TYPE.ITEM]: icons['item-not-found'],
    [FALLBACK_CARD_TYPE.NOTIFICATION]: icons['no-notifications'],
    [FALLBACK_CARD_TYPE.MEDICINE]: iconLine['user-smile']
} as const

export const FALLBACK_CARD_ICON_SIZE: Record<string, ComponentSize> = {
    SMALL: "50px",
    MEDIUM: "150px",
    LARGE: "200px",
    XL: "300px"
} as const