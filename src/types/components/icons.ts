import { ICON_WITH_BG_VARIANT } from "../../constants/components/icons"
import type { ButtonColor } from "./buttons"

// 1. Icon With Background
export type IconBgColor = ButtonColor | "transparent"
export type IconWithBgVariant = typeof ICON_WITH_BG_VARIANT[keyof typeof ICON_WITH_BG_VARIANT]