export const SYS_THEME = {
    LIGHT: "light",
    DARK: "dark",
    HIGH_CONTRAST: "highContrast"
} as const

export const THEME_PREFERENCE = {
    ...SYS_THEME,
    SYSTEM: "system"
} as const
