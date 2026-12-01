import { CHIPS_VARIANTS } from "../../constants/components/elements"
import type { ITEM_CARD_VARIANTS } from "../../constants/components/elements"

export type ChipsVariant = typeof CHIPS_VARIANTS[keyof typeof CHIPS_VARIANTS]

export type ItemCardVariant = typeof ITEM_CARD_VARIANTS[keyof typeof ITEM_CARD_VARIANTS]