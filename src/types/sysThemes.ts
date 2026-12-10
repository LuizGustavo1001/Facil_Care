import { THEME_PREFERENCE, SYS_THEME } from "../constants/sysThemes"

export type SysTheme = typeof SYS_THEME[keyof typeof SYS_THEME]
export type SysThemePreference = typeof THEME_PREFERENCE[keyof typeof THEME_PREFERENCE]