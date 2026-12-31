import QuickAccessController from "../../../controllers/QuickAccessController"

import { useSnackbar } from "../useSnackbar"

import type { WarningCode } from "../../../types/components/layout"
import type { QuickAccessItem } from "../../../types/components/quickAccess"

import { QUICK_ACCESS_ITEM } from "../../../constants/components/quickAccess"
import { SYS_PAGE } from "../../../constants/sysPages"

import { useUtils } from "../../useUtils"

import { pages } from "../../../locales/projectConfig"

export function useQuickAccess() {
    const quickAccessController = new QuickAccessController()
    const snackbar = useSnackbar()
    const utils = useUtils()

    const loadItems = async () => {
        try {
            const result = await quickAccessController.getAll()

            if (!result?.success || !Array.isArray(result.data)) {
                snackbar.open(result?.code as WarningCode)

                return {
                    selected: [],
                    available: [...QUICK_ACCESS_ITEM]
                }
            }

            const selected = result.data.map(item => item.name)

            const available = QUICK_ACCESS_ITEM.filter(item => !selected.includes(item))

            return {
                selected,
                available
            }
        } catch(err) {
            console.error("Error loading quick access items:", err)

            return {
                selected: [],
                available: [...QUICK_ACCESS_ITEM]
            }
        }
    }

    const addItem = async (item: QuickAccessItem) => {
        try {
            const result = await quickAccessController.create(item)

            if(!result?.success) {
                snackbar.open(result?.code as WarningCode)
            }
        } catch(err) {
            console.error("Error adding item:", err)
        }
    }

    const removeItem = async (item: QuickAccessItem) => {
        try {
            const result = await quickAccessController.remove(item)

            if(!result?.success) {
                snackbar.open(result?.code as WarningCode)
            }
        } catch(err) {
            console.log("Error removing item: ", err)
        }
    }

    const getItemTranslated = (item: QuickAccessItem) => {
        return {
            title: utils.getTranslate(`views.${SYS_PAGE.HOME}.quickAccess.${item}.title`),
            ...pages[item]
        }
    }

    return {
        loadItems,
        getItemTranslated,
        addItem,
        removeItem
    }
}