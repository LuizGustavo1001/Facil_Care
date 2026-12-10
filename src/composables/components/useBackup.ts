import { useUtils } from "../useUtils"
import { useI18n } from "vue-i18n"
import type { BackupItem, BackupItemCategory } from "../../types/components/backups"

export function useBackup() {
    const utils = useUtils()
    const { tm } = useI18n()

    // Returns the translated title of the selected import way (title & subtitle)
    const getCategoryTitle = (backupType: BackupItem, category: BackupItemCategory): string => {
        const key = `views.${backupType}.categories.${category}.title`

       return utils.getTranslate(key)
    }

    // Returns selected export option description
    const getSubTypeDescription = (backupType: BackupItem, category: BackupItemCategory):  Record<string, any> => {
        const regularKeys = `views.${backupType}.categories.${category}.regularSubtitles`
        const destructiveKeys = `views.${backupType}.categories.${category}.destructiveSubtitles`

        const regulars = tm(regularKeys)
        const destructives = tm(destructiveKeys)

        return {
            regulars,
            destructives
        }
    }

    const getCurrentBackupType = (category: string | string[]) => {
        if(typeof category !== "string") return null
        return category !== "string" ? category : null
    }

    // Returns the current translated backup type status
    const getActionLabel = (backupType: BackupItem, category: BackupItemCategory, action: string): string => {
        const key = `views.${backupType}.categories.${category}.badges.${action}`
        return utils.getTranslate(key)
    }

    return { getCategoryTitle, getSubTypeDescription, getCurrentBackupType, getActionLabel }
}