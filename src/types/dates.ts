import { DAY_PERIOD, WEEK_DAY } from "../constants/dates"

export type DayPeriod = typeof DAY_PERIOD[keyof typeof DAY_PERIOD]
export type WeekDay = typeof WEEK_DAY[keyof typeof WEEK_DAY]
export type DateInput = Date | string | number | null | undefined

export type DateFormatOptions = Intl.DateTimeFormatOptions