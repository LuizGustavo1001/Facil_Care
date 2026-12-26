import SubCategoryController from "./SubCategoryController"
import { AllergyModel } from "../models/AllergyModel"
import type { IAllergy } from "../interfaces/database/IAllergy"

export default class AllergyController extends SubCategoryController<IAllergy> {
    public constructor() {
        super(AllergyModel, "Allergy")
    }
}
