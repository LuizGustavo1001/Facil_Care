import { DAY_PERIOD, WEEK_DAY } from "../constants/dates"

export type DayPeriod = typeof DAY_PERIOD[keyof typeof DAY_PERIOD]
export type WeekDay = typeof WEEK_DAY[keyof typeof WEEK_DAY]
export type DateInput = Date | string | number | null | undefined

export type WeekDayNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type DateFormatOptions = Intl.DateTimeFormatOptions