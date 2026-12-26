import type { Component, MaybeRef } from "vue"
import { ref, unref } from "vue"

import { useUnitSystem } from "../useUnitSystem"
import { useDate } from "../useDate"
import { useUtils } from "../useUtils"

import type { DynamicOption, FormButton, FormInput, FormRegularTemplate, PopupSettings, SelectOption } from "../../interfaces/components/IForm"
import type { ActionButtonProps } from "../../interfaces/components/IButton"

import type { DynamicData, FormRecord, Converter, FormValues, FormInputTag } from "../../types/components/forms"
import type { ButtonTag } from "../../types/components/buttons"

import { BUTTON_PADDING } from "../../constants/components/buttons"
import { BORDER_RADIUS } from "../../constants/sysStylish"
import { INPUT_TYPE } from "../../constants/components/forms"
import { BUTTON_TAG } from "../../constants/components/tags"

import ToggleInput from "../../components/inputs/clickable/ToggleInput.vue"
import RadioInputList from "../../components/inputs/clickable/radio/RadioInputList.vue"
import RegularInput from "../../components/inputs/digitizable/RegularInput.vue"
import TextArea from "../../components/inputs/digitizable/TextArea.vue"
import AppSelect from "../../components/inputs/clickable/AppSelect.vue"
import MultipleTimeInput from "../../components/inputs/digitizable/MultipleTimeInput.vue"
import WeekdaysInput from "../../components/inputs/clickable/choice/WeekdaysInput.vue"
import NumberPicker from "../../components/inputs/slidable/NumberPicker.vue"
import BloodPressureInput from "../../components/inputs/digitizable/BloodPressureInput.vue"

export function useForm(){
    const isSubmitting = ref<boolean>(false)
    const formWarning = ref<string | null>(null)

    // COMPOSABLES
    const unit = useUnitSystem()
    const date = useDate()
    const utils = useUtils()

    /**
     * Converts the form fields that have explict measurement unit.
     *
     * If the field does not have measurement unit, just
     * skip for the next one.
     */
    const convertFormValues = (data: FormValues, template: FormRegularTemplate, converter: Converter): FormValues => {
        const result: FormValues = { ...data }

        for(const input of template?.main?.inputs ?? []) {
            if(!input.measurementType || result[input.name] === undefined) continue

            // convert value
            result[input.name] = converter(
                input.measurementType,
                result[input.name]
            )
        }
        return result
    }

    /**
     * Prepares database values for form inputs.
     *
     * @param dataSource - Database data source (e.g. `patient.value`, `patient.value.emergencyContacts`)
     * @param idKey - Specifies the id format (e.g. _id, id or doctorId)
     * @param template - Selected popup template
     **/
    const getInputValue = (dataSource: FormRecord | FormRecord[] | null | undefined, template: FormRegularTemplate, idKey:string = "_id"): FormValues | FormValues[] | null => {
        if(!dataSource || !template.main?.inputs) {
            return Array.isArray(dataSource)
                ? []
                : {}
        }

        const extractFields = (dataObj: FormRecord): FormValues => {
            const values: FormValues = {}

            if(dataObj[idKey] !== undefined) {
                values[idKey] = dataObj[idKey]
            }

            for(const input of template.main?.inputs ?? []) {
                values[input.name] = dataObj[input.name]
            }

            return values
        }

        return Array.isArray(dataSource)
            ? dataSource.map(extractFields)
            : extractFields(dataSource)
    }

    /**
     * Normalizes form values to metric units (if needed)
     * before persistence.
     */
    const normalizeFormValues = (data: FormValues, template: FormRegularTemplate): FormValues => {
        return convertFormValues(
            data,
            template,
            (type: string, value: unknown) => unit.toMetric(type, value as string | number)
        )
    }

    /**
     * Extracts data from a submit event.
     */
    const extractData = (event: SubmitEvent, template: FormRegularTemplate): FormValues => {
        // Event does not come from an HTML Form Element
        if(!(event.currentTarget instanceof HTMLFormElement)) {
            return {}
        }

        const formData = new FormData(event.currentTarget)
        const data: FormValues = {}

        // Extract weekday fields
        const weekDayFields = new Set(
            (template.main?.inputs ?? [])
                .filter(input => input.tag === "mpDays")
                .map(input => input.name)
        )

        // Initialize weekday fields as arrays
        for(const name of weekDayFields) {
            data[name] = []
        }

        // Generic extraction
        for(const [rawName, value] of formData.entries()) {
            const isArray = rawName.endsWith("[]")
            const name = isArray
                ? rawName.slice(0, -2)
                : rawName

            if(isArray) {
                const current = data[name]
                const values = Array.isArray(current) ? current : []

                values.push(
                    weekDayFields.has(name)
                        ? Number(value)
                        : value
                )

                data[name] = values
            } else {
                data[name] = value
            }
        }

        return data
    }

    /**
     * Returns the Vue component associated to an input tag.
     *
     * By default, returns `null` *(Element Tag not found)*.
     **/
    const getInputComponent = (tag: FormInputTag): Component | null => {
        switch (tag) {
            case INPUT_TYPE.INPUT:
                return RegularInput

            case INPUT_TYPE.TEXT_AREA:
                return TextArea

            case INPUT_TYPE.SELECT:
                return AppSelect

            case INPUT_TYPE.MULT_TIME:
                return MultipleTimeInput

            case INPUT_TYPE.MULT_DAY:
                return WeekdaysInput

            case INPUT_TYPE.RADIO_LIST:
                return RadioInputList

            case INPUT_TYPE.NUMBER_PICKER:
                return NumberPicker

            case INPUT_TYPE.BLOOD_PRESSURE:
                return BloodPressureInput

            case INPUT_TYPE.TOGGLE_BUTTON:
                return ToggleInput

            default:
                return null
        }
    }

    /**
     * Returns the translated input label *(i18n)*.
     *
     * Concatenates the measurement unit after the input label *(if exists)*.
     **/
    const getInputLabel = (templateId: string | null | undefined, input: FormInput | null | undefined): string => {
        if (!input || !templateId) return ""

        const labelKey = `formTemplates.${templateId}.main.inputs.${input.id}.label`
        let title = utils.getTranslate(labelKey)

        if(input.mods?.hasMeasurementUnit) {
            let measurementUnit
            if(typeof input !== null && typeof input != undefined) {
                measurementUnit = unit.getUnit(<string>input.mods.measurementUnitType)
            }

            if(measurementUnit) {
                title += ` (${measurementUnit})`
            }
        }

        return title
    }

    /**
     * Returns the translated input placeholder (i18n).
     */
    const getInputPlaceholder = (templateId: string | null | undefined, input: FormInput | null | undefined) => {
        if(!input || !templateId) return

        const placeholderKey = `formTemplates.${templateId}.main.inputs.${input.id}.placeholder`
        return utils.getTranslate(placeholderKey)
    }

    /**
     * Returns the component properties required by an input component.
     *
     * If no currentValue found -> fill with default value.
     **/
    const getInputProps = (input: FormInput, popupConfig: MaybeRef<PopupSettings | null | undefined>, templateId: string | null | undefined, inputValue: FormValues | null = null, dynamicData = {}): Record<string, unknown> | undefined => {
        if(!templateId) return

        let currentValue = inputValue?.[input.name] ?? null

        const isEmpty = currentValue === null || currentValue === undefined || currentValue === ""

        // Default values
        if(isEmpty) {
            if(input.inputType === 'datetime-local' && input.isDefaultNow) {
                currentValue = date.getCurrentDateTimeLocal()
            } else if(input.inputType === 'date') {
                currentValue = date.getToday()
            } else if(input.inputType === 'time') {
                currentValue = date.dateToTime()
            }

            if(input.tag === INPUT_TYPE.MULT_TIME) {
                currentValue = Array.isArray(currentValue) && currentValue.length
                    ? currentValue
                    : [date.dateToTime()] // fallback values
            }

            if(input.tag === INPUT_TYPE.MULT_DAY) {
                currentValue = Array.isArray(currentValue)
                    ? currentValue
                    : [0, 1] // fallback values
            }
        }

        const title = getInputLabel(templateId, input)
        const placeholder = getInputPlaceholder(templateId, input)
        const readOnly = unref(popupConfig)?.readOnly ?? null

        switch(input.tag) {
            case INPUT_TYPE.INPUT:
                return {
                    label: input.inputType === "hidden"
                        ? ""
                        : title,
                    placeholder: placeholder,

                    for: input.for,
                    name: input.name,

                    inputType: input.inputType,

                    step: input.step ?? null,
                    min: input.min ?? null,
                    max: input.inputType === "date"
                        ? (input.max ?? date.getToday())
                        : (input.max ?? null),
                    modelValue: currentValue ?? "",

                    translate: "no",
                    required: input.required ?? false,
                    autoComplete: false,
                    autoCapitalize: input.autoCapitalize ?? null,
                    autofocus: input.inputType !== "hidden"
                }

            case INPUT_TYPE.SELECT:
                return {
                    label: title,

                    for: input.for,
                    name: input.name,

                    options: getSelectOptions(input, dynamicData),
                    modelValue: currentValue ?? "",

                    translate: "no",
                    disabled: readOnly,
                    autoComplete: false
                }

            case INPUT_TYPE.TEXT_AREA:
                return {
                    label: title,
                    placeholder: placeholder,

                    for: input.for,
                    name: input.name,

                    modelValue: currentValue ?? "",

                    translate: "no",
                    readonly: readOnly,
                    autoComplete: false
                }

            case INPUT_TYPE.MULT_TIME:
                return {
                    label: title,
                    placeholder: placeholder,

                    for: input.for,
                    name: input.name,

                    modelValue: currentValue,

                    translate: "no",
                    readonly: readOnly,
                    autoComplete: false
                }
            case INPUT_TYPE.MULT_DAY:
                return {
                    label: title ?? "",
                    name: input.name,

                    modelValue: currentValue ?? []
                }

            case INPUT_TYPE.RADIO_LIST:
                return {
                    listLabel: title ?? "",
                    itemList: input.options ?? [],
                    modelValue: currentValue ?? ""
                }

            case INPUT_TYPE.NUMBER_PICKER: {
                const min = Number(input.min ?? 0)

                const getModelValue = () => {
                    if(!isEmpty) return Number(currentValue)

                    if(input.modelValue) {
                        return input.modelValue
                    }

                    return min
                }

                return {
                    label: title ?? "",

                    name: input.name,

                    modelValue: getModelValue(),
                    integerDigits: input.integerDigits ?? 1,
                    decimalDigits: input.decimalDigits ?? 0,
                    maxVisibleNumber: input.maxVisibleNumber ?? [9],

                    required: input.required,
                    style: "margin: 0 auto"
                }
            }

            case INPUT_TYPE.BLOOD_PRESSURE: {
                return {
                    name: input.name,
                    inputType: input.inputType ?? "number",
                    modelValue: currentValue ?? ""
                }
            }

            case INPUT_TYPE.TOGGLE_BUTTON:
                return {
                    label: title ?? "",
                    name: input.name,
                    modelValue: currentValue ?? "",
                    options: input.options
                }

            default:
                return {}
        }
    }

    /**
     * Generates options for select input supporting:
     * - Fixed options.
     * - Dynamic database records.
     *
     * @param input - Input settings object
     * @param dynamicData - Object containing dynamic dataset (e.g. { caregivers: [...] })
     */
    const getSelectOptions = (input: FormInput, dynamicData: DynamicData = {}): SelectOption[] => {
        let options: SelectOption[] = []

        // 1. Static options
        if(Array.isArray(input.options)) {
            for(const option of input.options) {
                const label = utils.getOptionTranslate(input.id, String(option.id))

                options.push({
                    placeholder: label || option.label || String(option.value),
                    value: option.value ?? ""
                })
            }
        }

        // 2. Dynamic options from database
        if(input.dynamicKey && dynamicData[input.dynamicKey]) {
            const dbItems = dynamicData[input.dynamicKey]
                .map((item: DynamicOption): SelectOption | null => {
                    const placeholder =
                        item.name ?? item.title ?? item.label

                    const value =
                        item.id ?? item._id ?? item.name

                    if(placeholder === undefined || value === undefined) {
                        return null
                    }

                    return {
                        placeholder,
                        value
                    }
                })
                .filter((item): item is SelectOption => item !== null)

            options = [...options, ...dbItems]
        }

        return options
    }

    /**
     * Returns form submit button component properties.
     */
    const getBtnProps = (btn: FormButton, type: string): ActionButtonProps => {
        const key = `formPopupTypes.${type}.title`
        const title = utils.getTranslate(key)

        return {
            title: title,
            padding: BUTTON_PADDING.EXTRA_LARGE,
            borderRadius: BORDER_RADIUS.FULL,
            alignCenter: true,
            tag: btn.tag as ButtonTag ?? BUTTON_TAG.BUTTON
        }
    }

    return {
        extractData,
        isSubmitting,
        formWarning,
        getInputValue,
        normalizeFormValues,
        convertFormValues,
        getInputComponent,
        getInputProps,
        getSelectOptions,
        getBtnProps,
        getInputPlaceholder,
        getInputLabel
    }
}