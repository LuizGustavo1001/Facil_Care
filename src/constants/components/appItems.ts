import { icons } from "../../assets/icons/icons"

export const USER_MOOD = {
    AWESOME: "awesome",
    HAPPY: "happy",
    FRUSTRATED: "frustrated",
    SAD: "sad",
    SCARED: "scared",
    STRESSED: "stressed",
    ANGRY: "angry"
} as const

export const USER_MOOD_ICON = {
    AWESOME: icons["mood-awesome"],
    HAPPY: icons["mood-happy"],
    FRUSTRATED: icons["mood-frustrated"],
    SAD: icons["mood-sad"],
    SCARED: icons["mood-scared"],
    STRESSED: icons["mood-stressed"],
    ANGRY: icons["mood-angry"]
} as const
