import Dexie from "dexie"
import type { IDoctor } from "../interfaces/database/IDoctor"
import { PatientSubCategoryModel } from "./PatientSubCategoryModel"

export class DoctorModel extends PatientSubCategoryModel<IDoctor> {
    public constructor(db: Dexie) {
        super(db, "doctors")
    }
}
