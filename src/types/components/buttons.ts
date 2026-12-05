import {
    ACTION_BUTTON_COLORFUL_VARIANTS,
    ACTION_BUTTON_VARIANTS,
    BUTTON_FONT_SIZE,
    BUTTON_PADDING,
    ICON_BTN_VARIANTS
} from "../../constants/components/buttons"
import { BUTTON_COLORS, BUTTON_TAGS } from "../../constants/components/buttons"

export type IconBtnVariant = typeof ICON_BTN_VARIANTS[keyof typeof ICON_BTN_VARIANTS]
export type ActionBtnVariant = typeof ACTION_BUTTON_VARIANTS[keyof typeof ACTION_BUTTON_VARIANTS]
export type ActionBtnColorfulVariant = typeof ACTION_BUTTON_COLORFUL_VARIANTS[keyof typeof ACTION_BUTTON_COLORFUL_VARIANTS]

export type ButtonColor = typeof BUTTON_COLORS[keyof typeof BUTTON_COLORS]
export type ButtonTag = typeof BUTTON_TAGS[keyof typeof BUTTON_TAGS]
export type ButtonPadding = typeof BUTTON_PADDING[keyof typeof BUTTON_PADDING]
export type ButtonFontSize = typeof BUTTON_FONT_SIZE[keyof typeof BUTTON_FONT_SIZE]