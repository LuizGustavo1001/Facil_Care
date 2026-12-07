import { reactive, ref } from "vue"
import { useI18n } from "vue-i18n"

import { warningMessages } from "../../locales/projectConfig"
import type { WarningCode } from "../../types/components/feedback"

const isActive = ref<boolean>(false)

const data = reactive({
    message: "",
    type: ""
})

// Timeout to close the snackbar
let timeout: ReturnType<typeof setTimeout> | null = null

export function useSnackbar() {
    const { t, te } = useI18n()

    /**
     * Defines the snackbar content based in:
     * - Warning message from translate files.
     * - Warning type (ex: "error", "success" or "warning").
     *
     * Automatically closes it after **5 seconds**.
     *
     * @param code - Desired warning code
     **/
    const open = (code: WarningCode): void => {
        clear()

        const warningTemplate = warningMessages[code]

        data.message = getWarningTitle(code)
        data.type = warningTemplate || ""
        isActive.value = true

        timeout = setTimeout(clear, 5000)
    }

    /**
     * Closes the snackbar and clears its timeout.
     */
    const clear = () => {
        if (timeout !== null) {
            clearTimeout(timeout)
            timeout = null
        }

        isActive.value = false
        data.message = ""
        data.type = ""
    }

    /**
     * Returns the translated warning message based on the selected `warning code`.
     * If key not found, returns the `current warning message key`
     */
    const getWarningTitle = (code: WarningCode): string => {
        const key = `warningMessages.${code}.title`
        return te(key)
            ? t(key)
            : t("warningMessages.generic.title")
    }

    return {
        data,
        open,
        isActive,
        clear,
        getWarningTitle
    }
}