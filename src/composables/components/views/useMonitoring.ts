import { toValue } from "vue"
import type { MaybeRefOrGetter } from "vue"

import { useDate } from "../../useDate"
import { useSnackbar } from "../useSnackbar"
import { useUtils } from "../../useUtils"

import { FOLLOW_UPS_PAGE, SYS_PAGE, VITAL_SIGNS_PAGE } from "../../../constants/sysPages"
import { METRIC_ITEM } from "../../../constants/components/monitoring"
import { USER_MOOD_ICON } from "../../../constants/components/appItems"

import type { FollowUpType, MonitoringRecord, VitalSignType } from "../../../types/sysPages"
import type  { WarningCode } from "../../../types/components/layout"
import type { UserMood } from "../../../types/components/appItems"
import type { MonitoringMetricItemType }  from "../../../types/components/monitoring"

import FollowUpController from "../../../controllers/FollowUpController"
import VitalSignController from "../../../controllers/VitalSignController"
import CaregiverController from "../../../controllers/CaregiverController"

import type { FormattedMonitoringItem } from "../../../interfaces/components/IMonitoring"

import MoodItem from "../../../components/elements/item/monitoring/MoodItem.vue"
import MonitoringItem from "../../../components/elements/item/monitoring/MonitoringItem.vue"
import GridList from "../../../components/lists/GridList.vue"
import GroupedContainer from "../../../components/lists/GroupedContainer.vue"
import MonitoringMetricItem from "../../../components/elements/item/monitoring/MonitoringMetricItem.vue"

export function useMonitoring(currentCategory: MaybeRefOrGetter<string | null>, currentMonitoring: MaybeRefOrGetter<string | null>) {
    const date = useDate()
    const utils = useUtils()
    const snackbar = useSnackbar()

    const followUpsController = new FollowUpController()
    const vitalSignsController = new VitalSignController()
    const caregiverController = new CaregiverController()

    const getCategory = () => toValue(currentCategory)
    const getMonitoring = () => toValue(currentMonitoring)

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

    const monitoringPageExists = (): boolean => {
        if(getCategory() === SYS_PAGE['FOLLOW_UPS']) {
            return FOLLOW_UPS_PAGE.includes(getMonitoring() as FollowUpType)
        }

        if(getCategory() === SYS_PAGE['VITAL_SIGNS']) {
            return VITAL_SIGNS_PAGE.includes(getMonitoring() as VitalSignType)
        }

        return false
    }

    const getMonitoringRecords = async () => {
        switch(getCategory()) {
            case SYS_PAGE.FOLLOW_UPS:
                return followUpsController.getByField(getMonitoring() as FollowUpType)

            case SYS_PAGE.VITAL_SIGNS:
                return vitalSignsController.getByField(getMonitoring() as VitalSignType)

            default:
                return null
        }
    }

    const loadMonitoringData = async (): Promise<MonitoringRecord[]> => {
        if(!monitoringPageExists()) {
            return []
        }

        try {
            const result = await getMonitoringRecords()

            if(result?.success && Array.isArray(result.data)) {
                return result.data
            }

            snackbar.open(result?.code as WarningCode)
            return []
        } catch(err) {
            console.error("Error loading monitoring records:", err)
            return []
        }
    }

    // Executes the database query to delete an item
    const handleDeleteConfirmed = async (item: FormattedMonitoringItem): Promise<MonitoringRecord[]> => {
        let result

        const itemId = item.id as number

        switch(getCategory()) {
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
            return loadMonitoringData()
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

    const isMetricItem = (): boolean => {
        return METRIC_ITEM.includes(getMonitoring() as MonitoringMetricItemType)
    }

    const getItemCardComponent = () => {
        if(getMonitoring() === SYS_PAGE['MOOD']) return MoodItem

        if(isMetricItem()) return MonitoringMetricItem

        return MonitoringItem
    }

    const getContainerComponent = () => {
        if(getMonitoring() === SYS_PAGE.MOOD || isMetricItem()) return GridList

        return GroupedContainer
    }

    const getItemCardProps = (item: FormattedMonitoringItem) => {
        if(getMonitoring() === SYS_PAGE['MOOD']) {
            return {
                moodLabel: getItemTitle(item),
                moodIcon: USER_MOOD_ICON[item.value.toUpperCase() as UserMood],
                moodDescription: item.description
            }
        }

        if(isMetricItem()) {
            return {
                metricValue: Number(item.value),
                observations: item.description
            }
        }

        return {
            title: getItemTitle(item),
            description: item.description
        }
    }

    return {
        getCurrentPeriod,
        getPeriodLabel,
        monitoringPageExists,
        getItemTitle,
        loadMonitoringData,
        handleDeleteConfirmed,
        formatItemDescription,
        getItemCardComponent,
        getContainerComponent,
        getItemCardProps
    }
}