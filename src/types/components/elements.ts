import { BADGE_FONT_SIZE, CHIPS_VARIANT } from "../../constants/components/elements"

// 1. Chips
export type ChipsVariant = typeof CHIPS_VARIANT[keyof typeof CHIPS_VARIANT]

// 2. Badge
export type BadgeFontSize = typeof BADGE_FONT_SIZE[keyof typeof BADGE_FONT_SIZE]
