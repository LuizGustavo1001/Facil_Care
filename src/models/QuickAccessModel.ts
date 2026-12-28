import type { Table } from "dexie"
import type { IQuickAccess } from "../interfaces/database/IQuickAccess"
import type { QuickAccessItem } from "../types/components/quickAccess"

export class QuickAccessModel {
    private readonly table: Table<IQuickAccess, number>;

    public constructor(db: { table: (name: string) => Table<IQuickAccess, number> }) {
        this.table = db.table("quickAccessItems")
    }

    public getAll(): Promise<IQuickAccess[]> {
        return this.table.toCollection().toArray()
    }

    public async create(name: QuickAccessItem): Promise<boolean> {
        await this.table.add({ name })

        return true
    }

    public async remove(itemName: QuickAccessItem): Promise<boolean> {
        const deleted = await this.table
            .where("name")
            .equals(itemName)
            .delete()

        return deleted > 0
    }
}