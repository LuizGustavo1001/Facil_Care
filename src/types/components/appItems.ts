// 1. Mood
import type { USER_MOOD_ICON } from "../../constants/components/appItems"

export type UserMood = keyof typeof USER_MOOD_ICON
export type MoodIcon = typeof USER_MOOD_ICON[keyof typeof USER_MOOD_ICON]
