import { useRoute } from "vue-router"
import { useDate } from "../useDate"
import { useSnackbar } from "./useSnackbar"
import { useUtils } from "../useUtils"

import { FOLLOW_UPS_PAGE, SYS_PAGE, VITAL_SIGNS_PAGE } from "../../constants/sysPages"

import type { FollowUpType, MonitoringRecord, VitalSignType } from "../../types/sysPages"
import type  { WarningCode } from "../../types/components/layout"

import FollowUpController from "../../controllers/FollowUpController"
import VitalSignController from "../../controllers/VitalSignController"
import CaregiverController from "../../controllers/CaregiverController"

import type { FormattedMonitoringItem } from "../../interfaces/components/IMonitoring"

export function useMonitoring() {
    const route = useRoute()
    const date = useDate()
    const utils = useUtils()
    const snackbar = useSnackbar()

    const followUpsController = new FollowUpController()
    const vitalSignsController = new VitalSignController()
    const caregiverController = new CaregiverController()

    const getCurrentMonitoringLabel = () => {
        const monitoring = route.params.monitoring

        return typeof monitoring === "string"
            ? monitoring
            : null
    }

    const getItemTitle = (item: FormattedMonitoringItem): string => {
        if(item.type === "mood") {
            return utils.getTranslate(`userMoods.${item.value}.label`)
        }

        return item.value
    }

    /**
     * Returns the current week period (7 days) split into:
     * - start: First day of the period
     * - end: Last day of the period
     *
     * @example
     * getCurrentPeriod(1)
     * // start: Tue Dec 08 2026 00:00:00 GMT-0300 (Brasília Standard Time)
     * // end: Mon Dec 14 2026 23:59:59 GMT-0300 (Brasília Standard Time)
     */
    const getCurrentPeriod = (weekOffset: number = 0) => {
        const end = new Date()

        end.setDate(end.getDate() - weekOffset * 7)
        end.setHours(23, 59, 59, 999)

        const start = new Date(end)

        start.setDate(start.getDate() - 6)
        start.setHours(0, 0, 0, 0)

        return {
            start: start,
            end: end
        }
    }

    /**
     * Returns the current week period (7 days) to be displayed.
     *
     * @example
     * getCurrentPeriod(Tue Dec 08 2026 00:00:00 GMT-0300, Mon Dec 14 2026 23:59:59 GMT-0300)
     * // 12/08/2026 - 12/14/2026 (American Format)
     */
    const getPeriodLabel = (start: Date, end: Date) => {
        return `${date.getFormatted(start, false)} - ${date.getFormatted(end, false)}`
    }

    const monitoringPageExists = (currentCategory: string | null, currentMonitoringLabel: string | null): boolean => {
        if(currentCategory === SYS_PAGE['FOLLOW_UPS']) {
            return FOLLOW_UPS_PAGE.includes(currentMonitoringLabel as FollowUpType)
        }

        if(currentCategory === SYS_PAGE['VITAL_SIGNS']) {
            return VITAL_SIGNS_PAGE.includes(currentMonitoringLabel as VitalSignType)
        }

        return false
    }

    const getMonitoringRecords = async (currentCategory: string | null, currentMonitoringLabel: string | null) => {
        switch(currentCategory) {
            case SYS_PAGE.FOLLOW_UPS:
                return followUpsController.getByField(currentMonitoringLabel as FollowUpType)

            case SYS_PAGE.VITAL_SIGNS:
                return vitalSignsController.getByField(currentMonitoringLabel as VitalSignType)

            default:
                return null
        }
    }

    const loadMonitoringData = async (currentCategory: string | null, currentMonitoringLabel: string | null): Promise<MonitoringRecord[]> => {
        if(!monitoringPageExists(currentCategory, currentMonitoringLabel)) {
            return []
        }

        try {
            const result = await getMonitoringRecords(currentCategory, currentMonitoringLabel)

            if(result?.success && Array.isArray(result.data)) {
                return result.data
            }

            snackbar.open(result?.code as WarningCode)
            return []
        } catch (err) {
            console.error("Error loading monitoring records:", err)
            return []
        }
    }

    // Executes the database query to delete an item
    const handleDeleteConfirmed = async (item: FormattedMonitoringItem, currentCategory: string | null, currentMonitoring: string | null): Promise<MonitoringRecord[]> => {
        let result

        const itemId = item.id as number

        switch(currentCategory) {
            case SYS_PAGE.VITAL_SIGNS:
                result = await vitalSignsController.delete(itemId)
                break

            case SYS_PAGE.FOLLOW_UPS:
                result = await followUpsController.delete(itemId)
                break
        }

        if(!result) return []

        snackbar.open(result.code as WarningCode)

        if(result.success) {
            return loadMonitoringData(currentCategory, currentMonitoring)
        }

        return []
    }

    const formatItemDescription = async (item: MonitoringRecord): Promise<string[]> => {
        let description: string[] = []

        const formattedDate = item.dateTime
            ? date.getNumericDateTime(new Date(item.dateTime))
            : ""

        if(item.caregiverId) {
            const { data: caregiver } = await caregiverController.getById(Number(item.caregiverId))

            if(caregiver?.name) {
                description.push(caregiver.name)
            }
        }

        if(formattedDate) {
            description.push(formattedDate)
        }

        return description
    }

    return {
        getCurrentMonitoringLabel,
        getCurrentPeriod,
        getPeriodLabel,
        monitoringPageExists,
        getItemTitle,
        loadMonitoringData,
        handleDeleteConfirmed,
        formatItemDescription
    }
}