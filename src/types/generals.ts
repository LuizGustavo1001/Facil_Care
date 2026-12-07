import { type USER_MOOD_ICON } from "../constants/generals"
import type { ComponentPublicInstance, MaybeRef } from "vue"

// 1. Mood
export type UserMood = keyof typeof USER_MOOD_ICON
export type MoodIcon = typeof USER_MOOD_ICON[keyof typeof USER_MOOD_ICON]

// 2. HTML
export type DOMReference =
    | HTMLElement
    | ComponentPublicInstance
    | DOMReference[]
    | null

export type ClickOutsideTarget = MaybeRef<DOMReference>