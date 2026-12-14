import { ref } from "vue"

import type { ColorScheme } from "../types/sysColorSchemes"
import { SYS_COLOR_THEME } from "../constants/sysColorSchemes"

const defaultColorScheme = SYS_COLOR_THEME.BLUE
export const currentScheme = ref<ColorScheme>(defaultColorScheme)

export function useColorScheme() {

    /**
     * Initializes or updates the application's color scheme.
     **/
    const initColorScheme = (nextScheme: ColorScheme | null = null):void => {
        // 1. Next color scheme already set
        if(nextScheme && nextScheme === currentScheme.value) {
            return
        }

        // 2. Specific scheme required
        if(nextScheme) {
            setColorScheme(nextScheme)
            return
        }

        // 3. Color scheme not specified -> try get from localStorage
        const savedColorScheme = localStorage.getItem("colorScheme") as ColorScheme
        if(savedColorScheme && Object.values(SYS_COLOR_THEME).includes(savedColorScheme)) {
            setColorScheme(savedColorScheme)
            return
        }

        // 4. Fallback
        setColorScheme()
    }

    /**
     * Updates the application's color scheme, and sets the new scheme at localStorage.
     **/
    const setColorScheme = (colorScheme: ColorScheme = defaultColorScheme): void => {
        if(!Object.values(SYS_COLOR_THEME).includes(colorScheme)) return

        currentScheme.value = colorScheme
        localStorage.setItem("colorScheme", colorScheme)
        setBodyDataset(colorScheme)
    }

    /**
     * Set the `body` dataset representing the selected color scheme.
     **/
    const setBodyDataset = (nextScheme: ColorScheme = defaultColorScheme): void => {
        document.body.dataset.colorScheme = nextScheme
    }

    return {
        initColorScheme,
        setColorScheme,
        currentScheme
    }
}