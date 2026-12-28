import { BADGE_FONT_SIZE, CHIPS_VARIANT, EDIT_LINK_VARIANT } from "../../constants/components/elements"

// 1. Chips
export type ChipsVariant = typeof CHIPS_VARIANT[keyof typeof CHIPS_VARIANT]

// 2. Badge
export type BadgeFontSize = typeof BADGE_FONT_SIZE[keyof typeof BADGE_FONT_SIZE]

// 3. Edit Link
export type EditLinkVariant = typeof EDIT_LINK_VARIANT[keyof typeof EDIT_LINK_VARIANT]