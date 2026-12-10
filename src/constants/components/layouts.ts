// 1. Header
export const HEADER_TYPE: Record<string, string> = {
    DEFAULT: "default",
    NO_BUTTON: "noButton"
} as const

export const HEADER_VARIANT: Record<string, string> = {
    SUBTLE: "subtle",
    TRANSPARENT: "transparent"
} as const

// 2. Snackbar
export const SNACKBAR_TYPE = {
    SUCCESS: 'success',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info'
} as const

// 3. Info Card
export const INFO_CARD_TYPE = {
    SUCCESS: 'success',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info'
} as const
