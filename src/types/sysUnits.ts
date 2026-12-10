import { UNIT_TRANSLATABLE_ITEM, SYS_UNIT } from "../constants/sysUnits"

export type UnitSystem = typeof SYS_UNIT[keyof typeof SYS_UNIT]
export type TranslatableUnitItem = typeof UNIT_TRANSLATABLE_ITEM[number]