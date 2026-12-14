import type { Component } from "vue"
import { RouterLink } from "vue-router"

import { ACTION_BUTTON_VARIANT, APP_BUTTON_VARIANT, BUTTON_COLOR } from "../../constants/components/buttons"
import { BUTTON_TAG } from "../../constants/components/tags"

import type { AppButtonVariant, ButtonColor, ButtonTag } from "../../types/components/buttons"

export function useButton() {

    /**
     * Returns a boolean representing if the selected `componentTag` is button tag.
     */
    const isButton = (componentTag: ButtonTag): boolean => {
        return componentTag === BUTTON_TAG.BUTTON
    }

    /**
     * Returns a boolean representing if the selected `componentTag` is router link tag.
     */
    const isRouterLink = (componentTag: ButtonTag): boolean => {
        return componentTag === BUTTON_TAG.ROUTER
    }

    /**
     * Returns the string that represents the component tag.
     */
    const getComponentTag = (componentTag: ButtonTag): ButtonTag | Component => {
        if(isRouterLink(componentTag)) {
            return RouterLink as Component
        }

        return componentTag
    }

    /**
     * Returns the component color variant if the `BUTTON_COLOR`
     * includes the selected color.
     */
    const getColorVariant = (componentColor: ButtonColor | string): ButtonColor => {
        return Object.values(BUTTON_COLOR).includes(componentColor as ButtonColor)
            ? componentColor as ButtonColor
            : BUTTON_COLOR.BLUE
    }

    /**
     * Returns the link target.
     */
    const getTarget = (componentTarget: string): string => {
        return componentTarget === "external"
            ? "_blank"
            : "internal"
    }

    /**
     * Returns the link rel.
     */
    const getLinkRel = (target: string): string | undefined => {
        return !isButton && target === '_blank'
            ? 'noopener noreferrer'
            : undefined
    }

    /**
     * Returns the variant class if the `APP_BUTTON_VARIANT`
     * includes the selected variant.
     */
    const getVariantClass = (variant: AppButtonVariant): AppButtonVariant => {
        return Object.values(APP_BUTTON_VARIANT).includes(variant)
            ? variant
            : ACTION_BUTTON_VARIANT.BRAND
    }

    return {
        isButton,
        isRouterLink,
        getComponentTag,
        getColorVariant,
        getTarget,
        getLinkRel,
        getVariantClass
    }
}