import { QuickAccessModel } from "../models/QuickAccessModel"
import db from "../database/db"
import { type ControllerResult, fallbackReturn } from "./settings"

import type { IQuickAccess } from "../interfaces/database/IQuickAccess"
import type { QuickAccessItem } from "../types/components/quickAccess"

export default class QuickAccessController {
    private readonly model: QuickAccessModel

    public constructor() {
        this.model = new QuickAccessModel(db)
    }

    public async getAll(): Promise<ControllerResult<IQuickAccess[]>> {
        try {
            const result = await this.model.getAll()

            if(result.length === 0) {
                return {
                    success: false,
                    code: "QuickAccessListEmpty",
                    data: null
                }
            }

            return {
                success: true,
                code: null,
                data: result
            }
        } catch (err: any) {
            console.log("DB error: ", err)

            return {
                success: false,
                code: "DatabaseError",
                data: null
            }
        }
    }

    public async create(name: QuickAccessItem): Promise<ControllerResult<IQuickAccess>> {
        try {
            const result = await this.model.create(name)

            if(!result) {
                return {
                    success: false,
                    code: "QuickAccessItemNotFound",
                    data: null
                }
            }

            return {
                success: true,
                code: "QuickAccessItemFound",
                data: null
            }
        } catch (err: any) {
            return fallbackReturn(err, false)
        }
    }

    public async remove(itemName: QuickAccessItem): Promise<ControllerResult<IQuickAccess>> {
        try {
            const result = await this.model.remove(itemName)

            if(!result) {
                return {
                    success: false,
                    code: "QuickAccessItemNoutFound",
                    data: null
                }
            }

            return {
                success: true,
                code: "QuickAccessItemRemoved",
                data: null
            }
        } catch(err: any) {
            return fallbackReturn(err, false)
        }
    }
}
