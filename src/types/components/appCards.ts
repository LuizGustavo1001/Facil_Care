import type { ITEM_CARD_VARIANTS } from "../../constants/components/appCards"

export type ItemCardVariant = typeof ITEM_CARD_VARIANTS[keyof typeof ITEM_CARD_VARIANTS]