import { ICON_WITH_BG_VARIANTS } from "../../constants/components/icons"
import type { ButtonColor } from "./buttons"

export type IconBgColor = ButtonColor | "transparent"
export type IconWithBgVariant = typeof ICON_WITH_BG_VARIANTS[keyof typeof ICON_WITH_BG_VARIANTS]