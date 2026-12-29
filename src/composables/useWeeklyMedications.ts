import type { IFormattedMedicine } from "../interfaces/database/IMedicine"

import type {DayPeriod, WeekDayNumber} from "../types/dates"

import type { WarningCode } from "../types/components/layout"

import { useDate } from "./useDate"
import { useSnackbar } from "./components/useSnackbar"

import WeeklyMedicineAdministrationController from "../controllers/WeeklyMedicineAdministrationController"

const weeklyAdministrationController = new WeeklyMedicineAdministrationController()

export function useWeeklyMedications() {
    const date = useDate()
    const snackbar = useSnackbar()

    const getTodayMedications = async (): Promise<IFormattedMedicine[]> => {
        try {
            return await getDailyMedicines(date.getDayNumber())
        } catch(err) {
            console.error("Error loading daily medicines:", err)
            snackbar.open("DBError" as WarningCode)

            return []
        }
    }

    const getDailyMedicines = async (weekDay: WeekDayNumber): Promise<IFormattedMedicine[]> => {
        try {
            return await weeklyAdministrationController.loadDailyMedicinesByDay(weekDay)
        } catch(err) {
            console.error("Error loading daily medicines:", err)
            snackbar.open("DBError" as WarningCode)

            return []
        }
    }

    const getByDayPeriod = (medicineList: IFormattedMedicine[], dayPeriod: DayPeriod, onlyAdministered: boolean = false): IFormattedMedicine[] => {
        return medicineList.filter((medicine) => {
            const medicineDayPeriod = date.getDayPeriod(medicine.scheduledTime)

            const matchesPeriod = medicineDayPeriod === dayPeriod
            const matchesStatus = !onlyAdministered || !!medicine.administeredAt

            return matchesPeriod && matchesStatus
        })
    }

    const toggleAdministration = async (medicineId: number, scheduledWeekDay: number, scheduledTime: string): Promise<void> => {
        try {
            await weeklyAdministrationController.toggleStatus(medicineId, scheduledWeekDay, scheduledTime)
        } catch(err) {
            console.error("Error toggling medicine administration:", err)
            snackbar.open("DBError" as WarningCode)
        }
    }

    return {
        getTodayMedications,
        getDailyMedicines,
        getByDayPeriod,
        toggleAdministration
    }
}