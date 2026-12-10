import {
    APP_BUTTON_VARIANT,
    BUTTON_FONT_SIZE,
    BUTTON_PADDING
} from "../../constants/components/buttons"
import { BUTTON_COLOR } from "../../constants/components/buttons"
import { BUTTON_TAG } from "../../constants/components/tags"

export type AppButtonVariant = typeof APP_BUTTON_VARIANT[keyof typeof APP_BUTTON_VARIANT]

export type ButtonColor = typeof BUTTON_COLOR[keyof typeof BUTTON_COLOR]
export type ButtonTag = typeof BUTTON_TAG[keyof typeof BUTTON_TAG]
export type ButtonPadding = typeof BUTTON_PADDING[keyof typeof BUTTON_PADDING]
export type ButtonFontSize = typeof BUTTON_FONT_SIZE[keyof typeof BUTTON_FONT_SIZE]
