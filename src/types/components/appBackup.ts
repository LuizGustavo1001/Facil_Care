import { BACKUP_ITEM_CATEGORIES, BACKUP_ITEMS } from "../../constants/components/appBackup"

export type BackupItem = typeof BACKUP_ITEMS[keyof typeof BACKUP_ITEMS]
export type BackupItemCategory = typeof BACKUP_ITEM_CATEGORIES[keyof typeof BACKUP_ITEM_CATEGORIES]