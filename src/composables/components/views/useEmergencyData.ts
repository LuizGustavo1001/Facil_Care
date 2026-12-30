import type { Component }  from "vue"

import type { ButtonConfig, CategoryConfig } from "../../../interfaces/components/IEmergencyData"

import { ACTION_BUTTON_COMPONENT } from "../../../constants/components/tags"

import { useUtils } from "../../useUtils"

import ActionButtonColorful from "../../../components/buttons/ActionButtonColorful.vue"
import ActionButton from "../../../components/buttons/ActionButton.vue"
import EmergencyItem from "../../../components/elements/item/EmergencyItem.vue"

export function useEmergencyData () {
    const utils = useUtils()

    // Returns the current button component
    const getButtonComponent = (category: CategoryConfig): Component => {
        switch(category.component) {
            case ACTION_BUTTON_COMPONENT.COLORFUL:
                return ActionButtonColorful
            case ACTION_BUTTON_COMPONENT.REGULAR:
                return ActionButton
            default:
                return EmergencyItem
        }
    }

    // Returns the translated button title
    const getButtonTitle = (category: CategoryConfig, button: ButtonConfig): string => {
        return button.title
            ? button.title
            : utils.getTranslate(`views.emergencyData.categories.${category.id}.buttons.${button.id}.title`)
    }

    // Returns the translated button subtitle
    const getButtonSubtitle = (category: CategoryConfig, button: ButtonConfig): string[] => {
        // 1. Gets from database
        if(button.subtitle) return button.subtitle

        // 2. Gets from translate or Fallback
        const key = `views.emergencyData.categories.${category.id}.buttons.${button.id}.subtitle`
        return [utils.getTranslate(key)]
    }

    // Returns the category translated title
    const getCategoryTitle = (category: CategoryConfig): string => {
        const key = `views.emergencyData.categories.${category.id}.title`
        return utils.getTranslate(key)
    }

    // Returns the category translated subtitle
    const getCategorySubtitle = (category: CategoryConfig): string => {
        const key = `views.emergencyData.categories.${category.id}.subtitle`
        return utils.getTranslate(key)
    }

    return {
        getButtonComponent,
        getButtonTitle,
        getButtonSubtitle,
        getCategoryTitle,
        getCategorySubtitle,
    }
}