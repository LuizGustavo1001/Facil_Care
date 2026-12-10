import { useI18n } from "vue-i18n"

import type { BorderSize, PaddingSize } from "../types/sysStylish"
import type { DayPeriod } from "../types/dates"
import type { ButtonColor } from "../types/components/buttons"

import { DAY_PERIOD } from "../constants/dates"
import { BUTTON_COLOR } from "../constants/components/buttons"
import {BORDER_RADIUS, PADDING_SIZE} from "../constants/sysStylish"

import { useDate } from "./useDate"
import { useSnackbar } from "./components/useSnackbar"
import type {WarningCode} from "../types/components/layout";

export function useUtils() {
    const { t, te } = useI18n()
    const date = useDate()
    const snackbar = useSnackbar()

    /**
     * @param page - From lang or PAGES{}.
     **/
    const getPageTitle = (page: string): string => {
        const key = `pageTitle.${page}`
        return getTranslate(key)
    }

    /**
     * Returns if the page exists based in the translation options.
     *
     * @param page - Desired page identifier.
     **/
    const pageExists = (page: string) => {
        return te(`pageTitle.${page}`)
    }

    /**
     * Returns select input options label translated to the current language.
     *
     * @param type - Option Type (Unit, Language etc.).
     * @param translationKey - i18n translate key.
     **/
    const getOptionTranslate = (type: string, translationKey: string) => {
        const key = `options.${type}.${translationKey}`
        return getTranslate(key)
    }

    /**
     * Returns the string that represents the `translationKey` localed by the current language.
     * Returns an `empty string`, if the translationKey doesn't represent a key
     **/
    const getTranslate = (translationKey: string) => {
        return te(translationKey)
            ? t(translationKey)
            : ""
    }

    // Returns the time badge color based at the current day period
    const getBadgeColor = (schedule: string): ButtonColor => {
        const formattedTime = date.timeToDate(schedule) as Date

        const dayPeriod: DayPeriod = date.getDayPeriod(formattedTime)

        switch (dayPeriod) {
            case DAY_PERIOD.AFTERNOON:
                return BUTTON_COLOR.ORANGE

            case DAY_PERIOD.EVENING:
                return BUTTON_COLOR.PURPLE

            default:
                return BUTTON_COLOR.BLUE
        }
    }

    // Returns the translated medicine route admin
    const getRouteAdminLabel = (route: string): string => {
        const key = `options.routeAdmin.${route}`
        return getTranslate(key)
    }

    // Returns the CSS styles that represents the selected radius key
    const getBorderRadius = (radiusKey: BorderSize)=> {
        if(radiusKey === BORDER_RADIUS.NONE) return ""

        return Object.values(BORDER_RADIUS).includes(radiusKey)
            ? { borderRadius: `var(--radius-${radiusKey})` }
            : {}
    }

    // Returns the padding CSS style based on the selected padding
    const getPaddingStyle = (padding: PaddingSize) => {
        if(padding === PADDING_SIZE.NONE) return ""

        return Object.values(PADDING_SIZE).includes(padding)
            ? { padding: `var(--spacing-${padding})` }
            : {}

    }

    // Copies the selected valeu to the clipboard
    const copyClipboard = async(value: string): Promise<void> => {
        try {
            await navigator.clipboard.writeText(value)

            snackbar.open("linkCopied" as WarningCode)
        } catch(error) {
            console.error("Failed to copy QR Code URL:", error)
        }
    }

    // Returns the CSS Variable that represents the selected varName
    const getCssVar = (varName: string, element: HTMLElement = document.documentElement, fallback = "#FFFFFF"): string => {
        if(typeof window === "undefined") return fallback

        const value = getComputedStyle(element)
            .getPropertyValue(varName)
            .trim()

        return value || fallback
    }

    return {
        getPageTitle,
        pageExists,
        getOptionTranslate,
        getTranslate,
        getBadgeColor,
        getRouteAdminLabel,
        getBorderRadius,
        getPaddingStyle,
        copyClipboard,
        getCssVar
    }
}