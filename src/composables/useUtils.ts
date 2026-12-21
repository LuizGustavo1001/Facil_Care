import { useI18n } from "vue-i18n"

import type { BorderSize, PaddingSize } from "../types/sysStylish"

import { BORDER_RADIUS, PADDING_SIZE } from "../constants/sysStylish"

import { useSnackbar } from "./components/useSnackbar"

import type { WarningCode } from "../types/components/layout"
import type { DayPeriod } from "../types/dates"

import { useRoute } from "vue-router"
import { useDate } from "./useDate"

export function useUtils() {
    const { t, te } = useI18n()
    const date = useDate()
    const snackbar = useSnackbar()
    const route = useRoute()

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
     * Returns select input options label translated to
     * the current language.
     *
     * @param type - Option Type (Unit, Language etc.).
     * @param translationKey - i18n translate key.
     */
    const getOptionTranslate = (type: string, translationKey: string) => {
        const key = `options.${type}.${translationKey}`
        return getTranslate(key)
    }

    /**
     * Returns the string that represents the `translationKey`
     * localed by the current language.
     *
     * Returns an `empty string`, if the translationKey doesn't
     * represent a key.
     */
    const getTranslate = (translationKey: string) => {
        return te(translationKey)
            ? t(translationKey)
            : ""
    }

    /**
     * Returns the translated medicine route admin.
     */
    const getRouteAdminLabel = (route: string): string => {
        const key = `options.routeAdmin.${route}`
        return getTranslate(key)
    }

    const getDayPeriodTranslatedLabel = (dayPeriod: DayPeriod) => {
        return getTranslate(`dayPeriod.${dayPeriod}.label`)
    }

    /**
     * Returns the CSS styles that represents the selected radius key.
     */
    const getBorderRadius = (radiusKey: BorderSize)=> {
        if(radiusKey === BORDER_RADIUS.NONE) return ""

        return Object.values(BORDER_RADIUS).includes(radiusKey)
            ? { borderRadius: `var(--radius-${radiusKey})` }
            : {}
    }

    /**
     * Returns the padding CSS style based on the selected padding.
     */
    const getPaddingStyle = (padding: PaddingSize) => {
        if(padding === PADDING_SIZE.NONE) return ""

        return Object.values(PADDING_SIZE).includes(padding)
            ? { padding: `var(--spacing-${padding})` }
            : {}

    }

    /**
     * Copies the selected value to the clipboard.
     */
    const copyClipboard = async(value: string): Promise<void> => {
        try {
            await navigator.clipboard.writeText(value)

            snackbar.open("linkCopied" as WarningCode)
        } catch(error) {
            console.error("Failed to copy QR Code URL:", error)
        }
    }

    /**
     * Returns the CSS Variable that represents the selected `varName`.
     */
    const getCssVar = (varName: string, element: HTMLElement = document.documentElement, fallback = "#FFFFFF"): string => {
        if(typeof window === "undefined") return fallback

        const value = getComputedStyle(element)
            .getPropertyValue(varName)
            .trim()

        return value || fallback
    }

    const getCurrentPageCategory = () => {
        const category = route.params.category
        return typeof category === "string"
            ? category
            : null
    }

    return {
        getPageTitle,
        pageExists,
        getOptionTranslate,
        getTranslate,
        getRouteAdminLabel,
        getBorderRadius,
        getPaddingStyle,
        copyClipboard,
        getCssVar,

        getDayPeriodTranslatedLabel,

        getCurrentPageCategory
    }
}