import { HEADER_TYPE, HEADER_VARIANT, INFO_CARD_TYPE, SNACKBAR_TYPE } from "../../constants/components/layouts"
import { infoCardMessages, warningMessages } from "../../locales/projectConfig"

// 1. Header
export type AppHeaderType = typeof HEADER_TYPE[keyof typeof HEADER_TYPE]
export type AppHeaderVariant = typeof HEADER_VARIANT[keyof typeof HEADER_VARIANT]

// 2. Snackbar
export type SnackbarType = typeof SNACKBAR_TYPE[keyof typeof SNACKBAR_TYPE]
export type WarningCode = keyof typeof warningMessages

// 3. Info Card
export type InfoCardType = typeof INFO_CARD_TYPE[keyof typeof INFO_CARD_TYPE]
export type InfoCardCode =  keyof typeof infoCardMessages
