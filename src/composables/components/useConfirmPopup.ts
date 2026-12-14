import { ref } from "vue"

import { createPopupState, usePopup } from "./usePopup"
import type { ConfirmPopupAction, ConfirmPopupMessage, ConfirmPopupTitle } from "../../types/components/popup"

const popupState = createPopupState()

const title = ref<ConfirmPopupTitle>("")
const message = ref<ConfirmPopupMessage>("")
const action = ref<ConfirmPopupAction>(null)

export function useConfirmPopup(){

    // COMPOSABLES
    const popup = usePopup(popupState)

    /**
     * Updates the content data and opens the
     * confirmation popup.
     */
    const open = (nextTitle: ConfirmPopupTitle, nextMessage?: ConfirmPopupMessage, nextAction?: ConfirmPopupAction): void => {
        clear()

        title.value = nextTitle
        message.value = nextMessage ?? null
        action.value = nextAction ?? null

        popup.open()
    }

    /**
     * Clears the popup content data.
     */
    const clear = ():void => {
        title.value = ""
        message.value = null
        action.value = null
    }

    /**
     * Closes the popup and clears its content data.
     */
    const close = ():void => {
        popup.close()
        clear()
    }

    /**
     * Executes the action emitted by the confirm button.
     */
    const handleSubmit = async (): Promise<void> => {
        const confirmAction = action.value

        if(!confirmAction) {
            close()
            return
        }

        try {
            await confirmAction()
        } finally {
            close()
        }
    }

    return {
        isOpen: popup.isOpen,
        popupRef: popup.popupRef,
        triggerRef: popup.triggerRef,
        title,
        message,
        open,
        close,
        clear,
        handleSubmit
    }
}