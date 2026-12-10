import { BUTTON_COLOR } from "./buttons"

// 1. App Icon
export const ICON_BG_COLOR = {
    ...BUTTON_COLOR,
    TRANSPARENT: "transparent"
} as const

// 2. Icon With Background
export const ICON_WITH_BG_VARIANT = {
    ...BUTTON_COLOR,
    PRIMARY: "primary",
    SUBTLE: "subtle"
} as const