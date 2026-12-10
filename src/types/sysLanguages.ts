import { FORMATTED_LANGUAGE, SYS_LANGUAGE } from "../constants/sysLanguages"

export type SysLanguage = typeof SYS_LANGUAGE[keyof typeof SYS_LANGUAGE]
export type SysFormattedLanguage = typeof FORMATTED_LANGUAGE[keyof typeof FORMATTED_LANGUAGE]