export type ConfirmPopupTitle = string
export type ConfirmPopupMessage = string | null
export type ConfirmPopupAction = (() => void | Promise<void>) | null
