import type { Component } from "vue"

import type { PreferenceHandler, PreferenceItem } from "../interfaces/components/IPreferences"
import type { SysPreferenceComponent, SystemPreference } from "../types/sysPreferences"

import { SYS_PREFERENCE, SYS_PREFERENCE_COMPONENT } from "../constants/sysPreferences"

import { useUtils } from "./useUtils"
import { useTheme } from "./useTheme"
import { useLanguage } from "./useLanguage"
import { useColorScheme } from "./useColorScheme"
import { useUnitSystem } from "./useUnitSystem"
import type { SysTheme } from "../types/sysThemes"
import type { SysLanguage } from "../types/sysLanguages"
import type { UnitSystem } from "../types/sysUnits"
import type { ColorScheme } from "../types/sysColorSchemes"

import ColorSchemePicker from "../components/inputs/clickable/choice/ColorSchemePicker.vue"
import AppSelect from "../components/inputs/clickable/AppSelect.vue"
import ToggleWrapper from "../components/buttons/toggle/ToggleWrapper.vue"

// COMPONENT REGISTRY
const PREFERENCE_COMPONENTS: Record<SysPreferenceComponent, Component> = {
    [SYS_PREFERENCE_COMPONENT.COLOR_SCHEME]: ColorSchemePicker,
    [SYS_PREFERENCE_COMPONENT.TOGGLE]: ToggleWrapper,
    [SYS_PREFERENCE_COMPONENT.SELECT]: AppSelect
}

export function usePreferences () {
    const utils = useUtils()
    const theme = useTheme()
    const language = useLanguage()
    const unit = useUnitSystem()
    const colorScheme = useColorScheme()

    const PREFERENCE_HANDLERS: Record<SystemPreference, PreferenceHandler> = {
        [SYS_PREFERENCE.THEME]: {
            getValue: () => theme.currentTheme.value,
            setValue: value => theme.initToggleTheme(value as SysTheme)
        },

        [SYS_PREFERENCE.LANGUAGE]: {
            getValue: () => language.currentLanguage.value,
            setValue: value => language.initLanguage(value as SysLanguage)
        },

        [SYS_PREFERENCE.UNIT]: {
            getValue: () => unit.currentUnit.value,
            setValue: value => unit.initUnitSystem(value as UnitSystem)
        },

        [SYS_PREFERENCE.SCHEME]: {
            getValue: () => colorScheme.currentScheme.value,
            setValue: value => colorScheme.initColorScheme(value as ColorScheme)
        }
    }

    const getInputComponent = (item: PreferenceItem): Component => {
        return PREFERENCE_COMPONENTS[item.component]
    }

    const getPreferenceValue = (id: SystemPreference): string => {
        return PREFERENCE_HANDLERS[id].getValue()
    }

    const updatePreference = (id: SystemPreference, value: string): void => {
        PREFERENCE_HANDLERS[id].setValue(value)
    }

    const getCategoryTitle = (categoryId: string): string => {
        const key = `views.preferences.categories.${categoryId}.title`
        return utils.getTranslate(key)
    }

    const getItemTitle = (categoryId: string, itemId: string): string => {
        return utils.getTranslate(
            `views.preferences.categories.${categoryId}.items.${itemId}.title`
        )
    }

    return {
        getInputComponent,
        getCategoryTitle,
        getItemTitle,
        updatePreference,
        getPreferenceValue
    }
}