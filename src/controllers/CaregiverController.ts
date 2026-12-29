import SubCategoryController from "./SubCategoryController"
import { CaregiverModel } from "../models/CaregiverModel"
import type { ICaregiver } from "../interfaces/database/ICaregiver"

export default class CaregiverController extends SubCategoryController<ICaregiver> {
    public constructor() {
        super(CaregiverModel, "Caregiver")
    }
}