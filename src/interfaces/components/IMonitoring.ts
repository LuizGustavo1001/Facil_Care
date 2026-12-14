import type { MonitoringRecord } from "../../types/sysPages"

export interface FormattedMonitoringItem {
    id: number | undefined
    value: string
    description: string[]
    type: string
    originalRecord: MonitoringRecord
}