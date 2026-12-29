import type { FormInputTag } from "../../types/components/forms"
import type {ButtonTag} from "../../types/components/buttons";

export interface FormPopupTemplate {
    id: string
    [key: string]: unknown
}

export interface FormOption {
    id?: string | number
    label?: string
    value?: string | number
    icon?: string
}

export interface FormInput {
    id: string
    name: string
    tag: FormInputTag
    inputType?: string
    for?: string
    label?: string
    placeholder?: string
    required?: boolean
    autoCapitalize?: string
    autofocus?: boolean
    step?: number | string
    min?: number | string
    max?: number | string
    isDefaultNow?: boolean
    measurementType?: string
    dynamicKey?: string
    options?: FormOption[]
    mods?: {
        hasMeasurementUnit?: boolean
        measurementUnitType?: string
    }
    modelValue?: string | number | null,
    integerDigits?: number,
    decimalDigits?: number,
    maxVisibleNumber?: number[]
}

export interface FormButton {
    id?: string
    tag?: ButtonTag
    type?: string
}

export interface FormRegularTemplate {
    id: string
    main?: {
        inputs?: FormInput[]
        buttons?: FormButton[]
    }
}

export interface SelectOption {
    placeholder: string
    value: string | number
}

export interface PopupSettings {
    readOnly?: boolean
}

export interface DynamicOption {
    id?: string | number
    _id?: string | number
    name?: string
    title?: string
    label?: string
}
