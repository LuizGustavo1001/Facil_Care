import { computed } from "vue"
import { currentLanguage } from "./useLanguage"
import { FORMATTED_LANGUAGE, SYS_LANGUAGE } from "../constants/sysLanguages"
import { DAY_PERIOD } from "../constants/dates"
import { BUTTON_COLOR } from "../constants/components/buttons"

import type { DateInput, DayPeriod, DateFormatOptions, WeekDayNumber } from "../types/dates"
import type { ButtonColor } from "../types/components/buttons"

// Returns the formatted language value to use as locale.
export const formattedLanguage = computed<string>(() => {
    switch(currentLanguage.value) {
        case SYS_LANGUAGE.PT_BR:
            return FORMATTED_LANGUAGE.PT_BR

        default:
            return FORMATTED_LANGUAGE.EN_US
    }
})

/**
 * Creates a date time format using the current language.
 **/
const createFormatter = (options: DateFormatOptions): Intl.DateTimeFormat => {
    return new Intl.DateTimeFormat(formattedLanguage.value, options)
}

/**
 * Default date formatters.
 *
 * Automatically update when the application language changes.
 */
const formatters = {
    fullDate: computed(() =>
        createFormatter({
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        })
    ),
    shortFullDate: computed(() =>
        createFormatter({
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric"
        })
    ),
    numericDate: computed(() =>
        createFormatter({
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        })
    ),
    numericTime: computed(() =>
        createFormatter({
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        })
    ),
    numericDateTime: computed(() =>
        createFormatter({
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        })
    )
}

export function useDate() {
    /**
     * Time number format. (e.g. 8:0 -> 08:00)
     */
    const pad = (value: number): string =>
        String(value).padStart(2, "0")

    /**
     * Validates a Date instance.
     **/
    const isValidDate = (date: unknown): date is Date => {
        return date instanceof Date && !Number.isNaN(date.getTime())
    }

    /**
     * Checks whether a string represents a standalone time `(HH:mm)`.
     **/
    const isTimeString = (value: string) => {
        return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)
    }

    /**
     * Returns the current local date in `YYYY-MM-DD` format.
     **/
    const getToday = (): string => {
        const today = new Date()

        return [
            today.getFullYear(),
            pad(today.getMonth() + 1),
            pad(today.getDate())
        ].join("-")
    }

    /**
     * Returns the current local date and time in `datetime-local` format.
     *
     * Uses the `current date` unless a reference date is provided.
     *
     * @example
     * getCurrentDateTimeLocal() // 2026-10-11T18:00
     **/
    const getCurrentDateTimeLocal = (date: DateInput = new Date()): string => {
        const parsedDate = parseDate(date)

        if(!parsedDate) return ""

        const year = parsedDate.getFullYear()
        const month = pad(parsedDate.getMonth() + 1)
        const day = pad(parsedDate.getDate())

        const hours = pad(parsedDate.getHours())
        const minutes = pad(parsedDate.getMinutes())

        return `${year}-${month}-${day}T${hours}:${minutes}`
    }

    /**
     * Converts a Date into a standalone local time `(HH:mm)` without locale.
     */
    const dateToTime = (input: DateInput = new Date()): string => {
        const date = parseDate(input)

        if (!date) return ""

        return `${pad(date.getHours())}:${pad(date.getMinutes())}`
    }

    /**
     * Returns the number that represents the selected day.
     *
     * Uses the `current date` unless a reference date is provided.
     **/
    const getDayNumber = (day: DateInput = new Date()): WeekDayNumber => {
        const date = parseDate(day)

        if(!date) return 0

        return date.getDay() as WeekDayNumber
    }

    /**
     * Converts an input into a valid Date instance.
     *
     * Date-only strings `(YYYY-MM-DD)` are interpreted as *local calendar dates*,
     * avoiding `UTC` date shifts.
     **/
    const parseDate = (input: DateInput): Date | null => {
        // 1. Invalid input
        if(input === null || input === undefined || input === "") return null

        // 2. input is already a class of the Object Date
        if(input instanceof Date) {
            return isValidDate(input)
                ? new Date(input.getTime())
                : null
        }

        // 3. Input is a number
        if(typeof input === "number") {
            const date = new Date(input)

            return isValidDate(date)
                ? date
                : null
        }

        // 4. Invalid input
        if(typeof input !== "string") return null

        // 5. Standalone dates: YYYY-MM-DD
        const dateOnlyMatch = input.match(/^(\d{4})-(\d{2})-(\d{2})$/)

        if(dateOnlyMatch) {
            const [, year, month, day] = dateOnlyMatch.map(Number)

            const date = new Date(year, month -1, day)

            // Prevent invalid dates such as February 30
            if(date.getFullYear() !== year || date.getMonth() !== month -1 || date.getDate() !== day) {
                return null
            }

            return date
        }

        // 6. Fallback
        const date = new Date(input)

        return isValidDate(date)
            ? date
            : null
    }

    /**
     * Sorts a standalone-time vector `([HH:mm])` *(ascending or descending)*.
     */
    const sortTimes = (times: string[], ascending: boolean = true): string[] => {
        if(ascending) {
            return times.filter(Boolean)
                .sort((a, b) => {
                    const [hourA, minuteA] = a.split(":").map(Number)
                    const [hourB, minuteB] = b.split(":").map(Number)

                    return (hourA * 60 + minuteA) - (hourB * 60 + minuteB)
                })
        }

        return times.filter(Boolean)
            .sort((a, b) => {
                const [hourA, minuteA] = a.split(":").map(Number)
                const [hourB, minuteB] = b.split(":").map(Number)

                return (hourB * 60 + minuteB) - (hourA * 60 + minuteA)
            })
    }

    /**
     * Converts standalone-time `(HH:mm)` into `Date Object`.
     *
     * Uses the `current date` unless a reference date is provided.
     */
    const timeToDate = (time: string, referenceDate: DateInput = new Date()): Date | null => {
        if(!isTimeString(time)) return null

        const date = parseDate(referenceDate)

        if(!date) return null

        const [hours, minutes] = time.split(":").map(Number)

        date.setHours(hours, minutes, 0, 0)

        return date
    }

    /**
     * Converts a date into the `datetime-local` input format.
     *
     * ISO timestamps are converted to local time.
     **/
    const formatToDateTimeLocal = (input: DateInput): string => {
        return getCurrentDateTimeLocal(input)
    }

    /**
     * Converts a datetime-local value into a valid `Date Object`.
     *
     * The input is interpreted as local time.
     **/
    const parseDateTimeLocal = (input: string): Date | null => {
        if(!input) return null

        // YYYY-MM-DDThh:mm:ss
        const match = input.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/)

        if(!match) return null

        const [, year, month, day, hours, minutes, seconds = "0"] = match

        const date = new Date(
            Number(year),
            Number(month) - 1,
            Number(day),
            Number(hours),
            Number(minutes),
            Number(seconds)
        )

        if(date.getFullYear() !== Number(year) ||
            date.getMonth() !== Number(month) - 1 ||
            date.getDate() !== Number(day) ||
            date.getHours() !== Number(hours) ||
            date.getMinutes() !== Number(minutes) ||
            date.getSeconds() !== Number(seconds)
        ) return null

        return date
    }

    /**
     * Returns age based on an `ISO` or `String` birthdate.
     **/
    const getAge = (birthDate: DateInput): number | null => {
        const date = parseDate(birthDate)

        if(!date) return null

        const today = new Date()

        let age = today.getFullYear() - date.getFullYear()
        const monthDiff = today.getMonth() - date.getMonth()

        if(monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
            age --
        }

        return age
    }

    /**
     * Returns a `full date` formatted according to the `current system language`.
     *
     * Uses the `current date` unless a reference date is provided.
     **/
    const getFullDate = (type: "short" | "full" = "full", dateInput: DateInput = new Date()): string => {
        const date = parseDate(dateInput)

        if(!date) return ""

        return type === "short"
            ? formatters.shortFullDate.value.format(date)
            : formatters.fullDate.value.format(date)
    }

    /**
     * Returns a numeric date `(YYYY-MM-DD)`.
     *
     * Uses the current date unless a reference date is provided.
     **/
    const getNumericDate = (dateInput: DateInput = new Date()): string => {
        const date = parseDate(dateInput)

        if(!date) return ""

        return formatters.numericDate.value.format(date)
    }

    /**
     * Returns a `numeric date` and time `(YYYY-MM-DDThh:mm:ss)`.
     *
     * Uses the `current date` unless a reference date is provided.
     **/
    const getNumericDateTime = (dateInput: DateInput = new Date()): string => {
        const date = parseDate(dateInput)

        if(!date) return ""

        return formatters.numericDateTime.value.format(date)
    }

    /**
     * General-purpose formatter.
     *
     * By default, returns `date and time`.
     * Set includeTime as false to return only the `date`.
     *
     * Supports standalone times `(HH:mm)`.
     */
    const getFormatted = (dateInput: DateInput, includeTime: boolean = true): string => {
        if(!dateInput) return ""

        // 1. Handle standalone times (HH:mm)
        if(typeof dateInput === "string" && isTimeString(dateInput)) {
            return getNumericHour(dateInput)
        }

        // 2. ISO String
        return includeTime
            ? getNumericDateTime(dateInput)
            : getNumericDate(dateInput)
    }

    /**
     * Returns a `numeric hour` (HH:MM) formatted based on the current application language.
     *
     * Uses the `current date` unless a reference date is provided.
     */
    const getNumericHour = (dateInput: DateInput = new Date()): string => {
        const date = parseDate(dateInput)

        if(!date) return ""

        return formatters.numericTime.value.format(date)
    }

    /**
     * Returns current `day period` based in the current hour of the `date`.
     *
     * Uses the current date unless a reference date is provided.
     **/
    const getDayPeriod = (time: string = getNumericHour()): DayPeriod => {
        const date = timeToDate(time)

        if(!date) return DAY_PERIOD.AFTERNOON

        const hours = date.getHours()

        if(hours >= 5 && hours < 12) return DAY_PERIOD.MORNING
        if(hours >= 12 && hours < 18) return DAY_PERIOD.AFTERNOON

        return DAY_PERIOD.EVENING
    }

    /**
     * Returns the label that represents the selected day.
     *
     * @example
     * getDayLabel(0, "long"): "sunday"
     *
     * getDayLabel(2, "short"): "tue" // (tuesday)
     *
     * getDayLabel(2, "narrow"): "t" // (tuesday)
     **/
    const getDayLabel = (dayNumber: number, type: "narrow" | "short" | "long" = "long"): string => {
        // 05/01/2025 it's a sunday (constant date)
        const date = new Date(2025, 0, 5 + dayNumber)

        return date.toLocaleString(formattedLanguage.value, {
            weekday: type
        })
    }

    /**
     * Returns the time badge color based at the current day period.
     */
    const getDayPeriodColor = (schedule: string = getNumericHour()): ButtonColor => {
        const dayPeriod = getDayPeriod(schedule)

        switch(dayPeriod) {
            case DAY_PERIOD.MORNING:
                return BUTTON_COLOR.BLUE

            case DAY_PERIOD.AFTERNOON:
                return BUTTON_COLOR.YELLOW

            case DAY_PERIOD.EVENING:
                return BUTTON_COLOR.PURPLE

            default:
                return BUTTON_COLOR.BLUE
        }
    }

    const currentWeekDay: WeekDayNumber = getDayNumber()

    return {
        parseDate,
        parseDateTimeLocal,
        timeToDate,
        dateToTime,
        formatToDateTimeLocal,
        sortTimes,

        getAge,
        getFormatted,
        getFullDate,
        getNumericDate,
        getNumericHour,
        getNumericDateTime,

        getDayPeriod,
        getDayPeriodColor,

        getToday,
        getCurrentDateTimeLocal,

        getDayLabel,
        getDayNumber,

        currentWeekDay
    }
}