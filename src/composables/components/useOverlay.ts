import { computed, ref } from "vue"

/**
 * Number of active components using the overlay.
 *
 * Each component that shows the overlay increments the count,
 * and decrements it when the overlay is no longer needed.
 */
const activeCount = ref<number>(0)

const isActive = computed((): boolean => activeCount.value > 0)

export function useOverlay() {
    const show = (): void => {
        activeCount.value++
    }

    const hide = (): void => {
        if(activeCount.value > 0) {
            activeCount.value--
        }
    }

    const reset = (): void => {
        activeCount.value = 0
    }

    return {
        isActive,
        show,
        hide,
        reset
    }
}
