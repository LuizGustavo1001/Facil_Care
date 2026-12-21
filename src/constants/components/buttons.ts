export const APP_BUTTON_VARIANT = {
    BRAND: "brand",
    W_BORDER: "wBorder",
    TRANSPARENT: "transparent",
    PRIMARY: "primary",
    SUBTLE: "subtle",
    DESTRUCTIVE: "destructive",
} as const

export const ICON_BTN_VARIANT = {
    BRAND: "brand",
    W_BORDER: "wBorder",
    PRIMARY: "primary",
    TRANSPARENT: "transparent",
    SUBTLE: "subtle",
    DESTRUCTIVE: "destructive"
} as const

export const ACTION_BUTTON_VARIANT = {
    BRAND: "brand",
    SUBTLE: "subtle",
    DESTRUCTIVE: "destructive",
    TRANSPARENT: "transparent",
    PRIMARY: "primary"
} as const

export const BUTTON_COLOR = {
    RED: "red",
    YELLOW: "yellow",
    PURPLE: "purple",
    GREEN: "green",
    ORANGE: "orange",
    BLUE: "blue"
} as const

export const BUTTON_PADDING = {
    NONE: { padding: 0 },
    EXTRA_SMALL_2: { paddingInline: `var(--spacing-2xs)`, paddingBloack: `var(--spacing-2xs)` },
    EXTRA_SMALL: { paddingInline: `var(--spacing-xs)`, paddingBlock: `var(--spacing-2xs)` },
    SMALL: { paddingInline: `var(--spacing-sm)`, paddingBlock: `var(--spacing-xs)` },
    MEDIUM: { paddingInline: `var(--spacing-md)`, paddingBlock: `var(--spacing-sm)` },
    LARGE: { paddingInline: `var(--spacing-lg)`, paddingBlock: `var(--spacing-md)` },
    EXTRA_LARGE: { paddingInline: `var(--spacing-xl)`, paddingBlock: `var(--spacing-md)` }
} as const

export const BUTTON_FONT_SIZE = {
    SMALL: { fontSize: `var(--font-button-sm)` },
    MEDIUM: { fontSize: `var(--font-button-md)` },
    LARGE: { fontSize: `var(--font-button-lg)` }
} as const

