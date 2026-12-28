import type { AppButtonVariant, ButtonColor, ButtonFontSize, ButtonPadding, ButtonTag} from "../../types/components/buttons"
import type {BorderSize, ComponentSize, PaddingSize} from "../../types/sysStylish"
import type { BaseContainerProps } from "./sysStylish"
import type {IconWithBgVariant} from "../../types/components/icons";

export interface ButtonTitleProps {
    title?: string
    titleFontSize?: ButtonFontSize
}

export interface ButtonStringDescriptionProps {
    description?: string
    descriptionFontSize?: ButtonFontSize
}

export interface ButtonArrayDescriptionProps {
    description?: string[]
    descriptionFontSize?: ButtonFontSize
}

export interface AppButtonProps
    extends BaseContainerProps, ButtonTitleProps, ButtonStringDescriptionProps {

    tag?: ButtonTag

    // Navigation
    to?: string
    target?: string
}


export interface ActionButtonProps extends AppButtonProps {
    variant?: AppButtonVariant

    // Icons
    leftIcon?: string
    rightIcon?: string

    leftIconSize?: ComponentSize
    rightIconSize?: ComponentSize

    // Styling
    padding?: ButtonPadding
}

export interface ColorfulButtonProps extends ActionButtonProps {
    color?: ButtonColor

    leftIconBorderRadius?: BorderSize

    // Styling
    padding?: ButtonPadding
}

export interface CardButtonProps extends AppButtonProps {
    variant?: AppButtonVariant

    // Icon
    topIcon?: string
    topIconSize?: ComponentSize
    topIconColor?: ButtonColor
}

export interface IconButtonProps extends AppButtonProps {
    variant?: AppButtonVariant

    // Icon
    icon?: string
    iconSize?: ComponentSize

    // Styling
    padding?: PaddingSize
}

export interface MonitoringButtonProps
    extends BaseContainerProps, ButtonTitleProps, ButtonArrayDescriptionProps {

    hasDeleteIcon?: boolean
}

export interface QuickAccessButtonProps extends BaseContainerProps, ButtonTitleProps {
    isActive?: boolean
    icon?: string
    iconColor?: IconWithBgVariant
}

export interface NavBarButtonProps extends AppButtonProps {
    label?: string

    // Icons
    iconLine?: string
    iconFill?: string

    // State
    isActive?: boolean
}

export interface ToggleButtonProps extends AppButtonProps {
    text?: string,
    isSelected?: boolean
}