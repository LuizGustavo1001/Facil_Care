import Dexie from "dexie"
import type { IAllergy } from "../interfaces/database/IAllergy"
import { PatientSubCategoryModel } from "./PatientSubCategoryModel"

export class AllergyModel extends PatientSubCategoryModel<IAllergy> {
    public constructor(db: Dexie) {
        super(db, "allergies")
    }
}
