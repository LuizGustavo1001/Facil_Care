import { ref } from "vue"

import { createPopupState, usePopup } from "./usePopup"

import { FORM_TYPE } from "../../constants/components/forms"

import type { FormRegularTemplate } from "../../interfaces/components/IForm"

import type { FormContext } from "../../types/components/forms"
import type { FormType, FormValues } from "../../types/components/forms"

const popupState = createPopupState()

const template = ref<FormRegularTemplate | null>(null) // Represents the desired popup data, based on the select popup template
const values = ref<FormValues | null>(null) // Represents the value of each input within the popup form
const context = ref<FormContext | null>(null) // Guide the form behavior when `handleSubmit` is triggered (ex: { sectionId: 'patient', fieldId: 'weight' })
const type = ref<FormType>(FORM_TYPE.CREATE) // Represents the form type

export function useFormPopup() {

    // COMPOSABLES
    const popup = usePopup(popupState)

    /**
     * Updates/Clears the content data and opens the
     * form popup.
     */
    const open = (nextTemplate: FormRegularTemplate, nextValues?: FormValues, nextContext?: FormContext, nextType: FormType = FORM_TYPE.CREATE): void => {
        clear()

        template.value = nextTemplate
        values.value = nextValues ?? null
        context.value = nextContext ?? null
        type.value = nextType

        popup.open()
    }

    /**
     * Cleans the popup contenet data.
     */
    const clear = (): void => {
        template.value = null
        values.value = null
        context.value = null
        type.value = FORM_TYPE.CREATE
    }

    /**
     * Closes the popup and clears its content data.
     */
    const close = (): void => {
        popup.close()
        clear()
    }

    return {
        open,
        clear,
        close,
        template,
        values,
        context,
        type,
        isOpen : popup.isOpen,
        popupRef: popup.popupRef,
        triggerRef: popup.triggerRef
    }
}