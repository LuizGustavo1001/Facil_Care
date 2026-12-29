import Dexie from "dexie"
import type { IEmergencyContact } from "../interfaces/database/IEmergencyContact"
import { PatientSubCategoryModel } from "./PatientSubCategoryModel"

export class EmergencyContactModel extends PatientSubCategoryModel<IEmergencyContact> {
    public constructor(db: Dexie) {
        super(db, "emergencyContacts")
    }
}
