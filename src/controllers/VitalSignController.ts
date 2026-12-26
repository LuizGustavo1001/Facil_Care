import PatientRecordController from "./PatientRecordController"
import type { IVitalSign } from "../interfaces/database/IVitalSign"
import { VitalSignModel } from "../models/VitalSignModel"
import { type ControllerResult, fallbackReturn } from "./settings"
import { VITAL_SIGNS_PAGE } from "../constants/sysPages"
import type { VitalSignType } from "../types/sysPages"

const codeLabel: string = "VitalSign"

export default class VitalSignController extends PatientRecordController<IVitalSign> {
    public constructor() {
        super(VitalSignModel, codeLabel);
    }

    public async create(newItem: IVitalSign, recordType: VitalSignType, patientId: number = 1): Promise<ControllerResult<IVitalSign>> {
        try {
            if(VITAL_SIGNS_PAGE.includes(recordType)) {
                return await super.create(newItem, recordType, patientId)
            }

            return {
                success: false,
                code: `${codeLabel}NotFound`,
                data: null
            }
        } catch(err) {
            return fallbackReturn(err, false, `${codeLabel}CreationFailed`)
        }
    }
}