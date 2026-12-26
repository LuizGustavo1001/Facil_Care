import Dexie from "dexie"
import type { ICaregiver } from "../interfaces/database/ICaregiver"
import { PatientSubCategoryModel } from "./PatientSubCategoryModel"

export class CaregiverModel extends PatientSubCategoryModel<ICaregiver> {
    public constructor(db: Dexie) {
        super(db, "caregivers")
    }
}
