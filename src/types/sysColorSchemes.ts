import type { SYS_COLOR_THEME } from "../constants/sysColorSchemes"

export type ColorScheme = typeof SYS_COLOR_THEME[keyof typeof SYS_COLOR_THEME]