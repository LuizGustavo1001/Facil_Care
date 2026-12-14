import { FORM_TYPE, INPUT_TYPE } from "../../constants/components/forms"
import type { DynamicOption } from "../../interfaces/components/IForm"

export type Converter = (type: string, value: unknown) => unknown
export type FormInputTag = typeof INPUT_TYPE[keyof typeof INPUT_TYPE]
export type FormType = typeof FORM_TYPE[keyof typeof FORM_TYPE]
export type FormRecord = Record<string, unknown>
export type DynamicData = Record<string, DynamicOption[]>
export type FormValues = Record<string, unknown>

export type FormContext = Record<string, unknown>
