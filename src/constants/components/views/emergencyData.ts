import { ACTION_BUTTON_COMPONENT } from "../tags"

export const BUTTON_ACTION = {
    POPUP: "popup",
    INTERNAL_LINK: "internal-link",
    EXTERNAL_LINK: "external-link",
    NONE: "none"
} as const

export const EMERGENCY_CATEGORY_COMPONENT = {
    COLORFUL: ACTION_BUTTON_COMPONENT.COLORFUL,
    ITEM_CARD: "item-card"
}
