// 1. App Chips
export const CHIPS_VARIANT = {
    BRAND: "brand",
    PRIMARY: "primary",
    TRANSPARENT: "transparent",
    SUBTLE: "subtle",
    W_BORDER: "wBorder"
} as const

// 2. App Badge
export const BADGE_FONT_SIZE = {
    SMALL: { fontSize: `var(--font-caption)` },
    NORMAL: { fontSize: `var(--font-body-sm)` }
} as const

// 3. Edit Link
export const EDIT_LINK_VARIANT = {
    PRIMARY: "primary",
    MUTED: "muted"
} as const