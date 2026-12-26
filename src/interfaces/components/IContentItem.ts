import type { ButtonColor, ButtonFontSize } from "../../types/components/buttons"
import type { MoodIcon } from "../../types/components/appItems"
import type { BaseContainerProps } from "./sysStylish"
import type { ActionButtonProps } from "./IButton"

type MonitoringActionProps = Partial<
    Pick<ActionButtonProps, "to" | "target" | "variant" | "padding">
>

export interface AppContentItemProps extends BaseContainerProps {}

export interface MonitoringItemProps extends AppContentItemProps, MonitoringActionProps {
    titleFontSize?: ButtonFontSize
    descriptionFontSize?: ButtonFontSize

    title?: string
    description?: string[]

    hasDeleteIcon?: boolean
}

export interface MoodItemProps extends AppContentItemProps {
    moodIcon?: MoodIcon
    moodLabel?: string
    moodDescription?: string[]
    hasDeleteIcon?: boolean
}

export interface MonitoringMetricItemProps extends AppContentItemProps {
    metricValue?: number
    observations?: string[]
    hasDeleteIcon?: boolean

    maxLevel?: number
}

export interface MedicineItemProps extends AppContentItemProps {
    medicineName?: string
    observation?: string

    medicineNameFontSize?: ButtonFontSize
    observationFontSize?: ButtonFontSize

    hasCheckBox?: boolean
    isChecked?: boolean

    isDisabled?: boolean

    scheduleTime?: string
    scheduledBadgeColor?: ButtonColor
}
