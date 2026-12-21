import { icons } from "../assets/icons/icons"
import {iconFill} from "../assets/icons/iconFill";
import {iconLine} from "../assets/icons/iconLine";

export const DAY_PERIOD = {
    MORNING: "morning",
    AFTERNOON: "afternoon",
    EVENING: "night"
} as const

export const DAY_PERIOD_ICON = {
    [DAY_PERIOD.MORNING]: {
        iconFill: iconFill["morning"],
        iconLine: iconLine["morning"],
    },
    [DAY_PERIOD.AFTERNOON]: {
        iconFill: iconFill["afternoon"],
        iconLine: iconLine["afternoon"],
    },
    [DAY_PERIOD.EVENING]: {
        iconFill: iconFill["night"],
        iconLine: iconLine["night"],
    }
}

export const WEEK_DAY = {
    MONDAY: "monday",
    TUESDAY: "tuesday",
    WEDNESDAY: "wednesday",
    THURSDAY: "thursday",
    FRIDAY: "friday",
    SATURDAY: "saturday",
    SUNDAY: "sunday"
} as const
