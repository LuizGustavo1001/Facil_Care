import { ACTION_BUTTON_VARIANT, APP_BUTTON_VARIANT, BUTTON_COLOR } from "../../constants/components/buttons"
import type {AppButtonVariant, ButtonColor, ButtonTag} from "../../types/components/buttons"
import type { Component } from "vue"
import { RouterLink } from "vue-router"
import { BUTTON_TAG } from "../../constants/components/tags"

export function useButton() {
    const isButton = (componentTag: ButtonTag): boolean => {
        return componentTag === BUTTON_TAG.BUTTON
    }

    const isRouterLink = (componentTag: ButtonTag): boolean => {
        return componentTag === BUTTON_TAG.ROUTER
    }

    const getComponentTag = (componentTag: ButtonTag): ButtonTag | Component => {
        if(isRouterLink(componentTag)) {
            return RouterLink as Component
        }

        return componentTag
    }

    const getColorVariant = (componentColor: ButtonColor | string): ButtonColor => {
        return Object.values(BUTTON_COLOR).includes(componentColor as ButtonColor)
            ? componentColor as ButtonColor
            : BUTTON_COLOR.BLUE
    }

    const getTarget = (componentTarget: string): string => {
        return componentTarget === "external"
            ? "_blank"
            : "internal"
    }

    const getLinkRel = (target: string): string | undefined => {
        return !isButton && target === '_blank'
            ? 'noopener noreferrer'
            : undefined
    }

    const getVariantClass = (variant: AppButtonVariant): AppButtonVariant => {
        return Object.values(APP_BUTTON_VARIANT).includes(variant)
            ? variant
            : ACTION_BUTTON_VARIANT.BRAND
    }

    return { isButton, isRouterLink, getComponentTag, getColorVariant, getTarget, getLinkRel, getVariantClass }
}