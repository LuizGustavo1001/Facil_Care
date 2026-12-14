import Dexie from "dexie"
import type { IHealthPlan } from "../interfaces/IHealthPlan"
import { PatientSubCategoryModel } from "./PatientSubCategoryModel"

export class HealthPlanModel extends PatientSubCategoryModel<IHealthPlan> {
    public constructor(db: Dexie) {
        super(db, "healthPlans")
    }
}
