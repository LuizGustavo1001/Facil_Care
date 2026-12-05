import { onMounted, onUnmounted } from "vue"
import { ref } from "vue"

import type { Ref } from "vue"

import { useOverlay } from "./useOverlay"
import { useClickOutside } from "../useClickOutside"

import type { DOMReference } from "../../types/components/popup"

export interface PopupState {
    isOpen: Ref<boolean>
    popupRef: Ref<DOMReference>
    triggerRef: Ref<HTMLElement | null>
    hasHistoryEntry: boolean
}

export function createPopupState(): PopupState {
    return {
        isOpen: ref(false),
        popupRef: ref(null),
        triggerRef: ref(null),
        hasHistoryEntry: false
    }
}

export function usePopup(state: PopupState) {
    const overlay = useOverlay()

    const popupRefHolder = { ref: state.popupRef }

    /**
     * Opens Popup and add a history entry to
     * intercept the back button.
     **/
    const open = (): void => {
        if(state.isOpen.value) return

        state.isOpen.value = true
        overlay.show()

        window.history.pushState({ popup: true }, "")
        state.hasHistoryEntry = true
    }

    /**
     * Closes Popup.
     **/
    const close = (): void => {
        if(!state.isOpen.value) return

        state.isOpen.value = false
        overlay.hide()

        if(state.hasHistoryEntry) {
            state.hasHistoryEntry = false
            window.history.back()
        }
    }

    const toggle = (): void => {
        state.isOpen.value ? close() : open()
    }

    const handleKeydown = (event: KeyboardEvent): void => {
        if(event.key === "Escape" && state.isOpen.value) {
            close()
        }
    }

    const handlePopstate = (): void => {
        if(state.isOpen.value) {
            state.hasHistoryEntry = false
            close()
        }
    }

    useClickOutside(
        state.popupRef,
        () => {
            if(state.isOpen.value) close()
        },
        state.triggerRef
    )

    onMounted(() => {
        window.addEventListener("keydown", handleKeydown)
        window.addEventListener("popstate", handlePopstate)
    })

    onUnmounted(() => {
        window.removeEventListener("keydown", handleKeydown)
        window.removeEventListener("popstate", handlePopstate)
    })

    return {
        isOpen: state.isOpen,
        popupRef: popupRefHolder,
        triggerRef: state.triggerRef,
        open,
        close,
        toggle
    }
}