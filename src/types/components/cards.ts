import {
    FALLBACK_CARD_ICON,
    FALLBACK_CARD_ICON_SIZE,
    FALLBACK_CARD_TYPE
} from "../../constants/components/cards"

// 1. Fallback Card
export type FallbackCardType = typeof FALLBACK_CARD_TYPE[keyof typeof FALLBACK_CARD_TYPE]
export type FallbackCardSize = typeof FALLBACK_CARD_ICON_SIZE[keyof typeof FALLBACK_CARD_ICON_SIZE]
export type FallbackCardIcon = typeof FALLBACK_CARD_ICON[keyof typeof FALLBACK_CARD_ICON]
