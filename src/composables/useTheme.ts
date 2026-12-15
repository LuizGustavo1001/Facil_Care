import { ref } from "vue"

import { THEME_PREFERENCE, SYS_THEME } from "../constants/sysThemes"
import type { SysTheme, SysThemePreference } from "../types/sysThemes"

export const currentTheme = ref<SysTheme>(SYS_THEME.LIGHT) // current applied theme
const currentPreference = ref<SysThemePreference>(THEME_PREFERENCE.SYSTEM) // user's preference selection

export function useTheme() {

    /**
     * Initializes or updates the application's theme.
     * The theme selection follows a hierarchy:
     * - Explicity provided theme
     * - Saved theme in `localStorage`
     * - System preference (or browser preference)
     *
     * @param nextPreference - The specific theme code (ex: `dark`, `system`, `light` or `highContrast`). Defaults to `null`.
     **/
    const initToggleTheme = (nextPreference: SysThemePreference | null = null): void => {
        let preference: string | null = null

        // 1. Specific preference required
        if(nextPreference &&  Object.values(THEME_PREFERENCE).includes(nextPreference)) {
            preference = nextPreference
        }

        // 2. Try to get preference from localStorage
        const savedPreference: string | null = localStorage.getItem("theme")
        if(!preference && savedPreference && Object.values(THEME_PREFERENCE).includes(savedPreference as SysThemePreference)) {
            preference = savedPreference
        }

        // 3. No local storage item -> set browser default
        if(!preference) {
            preference = THEME_PREFERENCE.SYSTEM
        }

        toggleTheme(preference as SysThemePreference)
    }

    /**
     * Updates the local storage variable that represents
     * the system theme and set the theme dataset at body.
     */
    const toggleTheme = (nextPreference: SysThemePreference | null = null): void => {
        if(!nextPreference || !Object.values(THEME_PREFERENCE).includes(nextPreference)) return

        // Update user's preference
        currentPreference.value = nextPreference

        // save user's preference
        setLocalStorage(nextPreference)

        // System preference
        if(nextPreference === THEME_PREFERENCE.SYSTEM) {
            setSystemPreference()
            return
        }

        // Specific theme
        setBodyDataset(nextPreference)
    }

    /**
     * Set the `body` dataset representing the selected theme
     * and update current apllied theme.
     */
    const setBodyDataset = (nextTheme: SysTheme): void => {
        if(!Object.values(SYS_THEME).includes(nextTheme)) return

        document.body.dataset.theme = nextTheme

        // Update current applied theme
        currentTheme.value = nextTheme
    }

    /**
     * Set `localStorage` item that represents the current `theme`.
     */
    const setLocalStorage = (nextTheme: SysThemePreference): void => {
        localStorage.setItem("theme", nextTheme)
    }

    /**
     * Set system preference theme *(navigator preference)*
     */
    const setSystemPreference = (): void => {
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches

        setBodyDataset(systemDark
            ? SYS_THEME.DARK
            : SYS_THEME.LIGHT
        )
    }

    return {
        initToggleTheme,
        currentTheme,
        currentPreference
    }
}