import { BACKUP_ITEM_CATEGORY, BACKUP_ITEM } from "../../constants/components/backups"

export type BackupItem = typeof BACKUP_ITEM[keyof typeof BACKUP_ITEM]
export type BackupItemCategory = typeof BACKUP_ITEM_CATEGORY[keyof typeof BACKUP_ITEM_CATEGORY]