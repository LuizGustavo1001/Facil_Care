import type { FormOption } from "./IForm"

/*
* ===================
* GENERICS
* ===================
*/
export interface AppInputProps {
    value?: string | number
    inputId?: string
    name?: string
    inputType?: string
}

export interface InputWithLabel extends AppInputProps {
    label?: string
}

/*
* ===================
* REGULAR INPUT
* ===================
*/
export interface RegularInputProps extends InputWithLabel {
    for?: string
}

/*
* ===================
* BLOOD PRESSURE
* ===================
*/
export interface BloodPressureInputProps extends InputWithLabel {
    systolicValue?: number
    diastolicValue?: number
}

/*
* ===================
* MULTIPLE TIME
* ===================
*/
export interface MultipleTimeInputProps extends RegularInputProps {
    readonly?: boolean
}

/*
* ===================
* APP CHOICE
* ===================
*/
export interface AppChoiceInputProps extends InputWithLabel {}

/*
* ===================
* COLOR SCHEME PICKER
* ===================
*/
export interface ColorSchemePickerProps extends AppChoiceInputProps {}

/*
* ===================
* WEEK DAYS
* ===================
*/
export interface WeekDaysInputProps extends AppChoiceInputProps {}

/*
* ===================
* TOGGLE WRAPPER
* ===================
*/
export interface ToggleWrapperProps {
    label?: string
    options: FormOption[]
}

export interface ToggleInputProps extends ToggleWrapperProps, AppInputProps {}

/*
* ===================
* SELECT
* ===================
*/
export interface SelectOptionObj {
    placeholder?: string | number
    label?: string | number
    value: string | number
}

export interface NormalizedOption {
    label: string | number
    value: string | number
}