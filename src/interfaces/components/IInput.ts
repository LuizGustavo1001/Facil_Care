export interface AppInputProps {
    value?: string | number
    inputId?: string
    inputName?: string
    inputType?: string
}

export interface InputWithLabel extends AppInputProps {
    label?: string
}

export interface RegularInputProps extends InputWithLabel {
    label?: string,
    for?: string
}

export interface BloodPressureInputProps extends InputWithLabel {
    systolicValue?: number,
    diastolicValue?: number
}

export interface AppChoiceInputProps extends InputWithLabel {}

export interface ColorSchemePickerProps extends AppChoiceInputProps {}