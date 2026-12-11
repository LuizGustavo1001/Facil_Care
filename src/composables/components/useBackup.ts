import { useUtils } from "../useUtils"
import { useI18n } from "vue-i18n"
import type { BackupItem, BackupItemCategory } from "../../types/components/backups"

export function useBackup() {

    // COMPOSABLES
    const utils = useUtils()
    const { tm } = useI18n()

    /**
     * Returns the translated title content of the selected
     * import method (title & subtitle).
     */
    const getCategoryTitle = (backupType: BackupItem, category: BackupItemCategory): string => {
        const key = `views.${backupType}.categories.${category}.title`
        return utils.getTranslate(key)
    }

    /**
     * Returns selected export option description split
     * into regulars (regular text color) and destructive (red color).
     */
    const getSubTypeDescription = (backupType: BackupItem, category: BackupItemCategory): Record<string, any> => {
        const regularKeys = `views.${backupType}.categories.${category}.regularSubtitles`
        const destructiveKeys = `views.${backupType}.categories.${category}.destructiveSubtitles`

        const regulars = tm(regularKeys)
        const destructives = tm(destructiveKeys)

        return {
            regulars,
            destructives
        }
    }

    /**
     * Returns the selected backup method.
     */
    const getCurrentBackupMethod = (category: string | string[]) => {
        if(typeof category !== "string") return null

        return category !== "string"
            ? category
            : null
    }

    /**
     * Returns the current translated backup method status.
     */
    const getActionLabel = (backupMethod: BackupItem, category: BackupItemCategory, action: string): string => {
        const key = `views.${backupMethod}.categories.${category}.badges.${action}`
        return utils.getTranslate(key)
    }

    return { getCategoryTitle, getSubTypeDescription, getCurrentBackupMethod, getActionLabel }
}