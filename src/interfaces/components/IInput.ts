import type { FormOption } from "./IForm"

export interface AppInputProps {
    value?: string | number
    inputId?: string
    name?: string
    inputType?: string
}

export interface InputWithLabel extends AppInputProps {
    label?: string
}

export interface RegularInputProps extends InputWithLabel {
    for?: string
}

export interface BloodPressureInputProps extends InputWithLabel {
    systolicValue?: number
    diastolicValue?: number
}

export interface MultipleTimeInputProps extends RegularInputProps {
    readonly?: boolean
}

export interface AppChoiceInputProps extends InputWithLabel {}

export interface ColorSchemePickerProps extends AppChoiceInputProps {}

export interface WeekDaysInputProps extends AppChoiceInputProps {}

export interface ToggleWrapperProps {
    label?: string
    options: FormOption[]
}

export interface ToggleInputProps extends ToggleWrapperProps, AppInputProps {}