import { Injectable, Scope } from "@nestjs/common";
import { EquipmentModelService } from "./equipment-model.service";
import * as DataLoader from "dataloader";
import { EquipmentModel } from "./entities/equipment-model.entity";

@Injectable({scope: Scope.REQUEST})
export class EquipmentModelDataLoader {
    constructor(
        private readonly equipmentModelService: EquipmentModelService
    ) {}
    
    public readonly batchEquipmentModelsByWheelSchemas = new DataLoader( async (schemas: number[]) => {
        const eqModels: EquipmentModel[] = await this.equipmentModelService.findAllEquipmentModelByWheelSchemas(schemas);
        return schemas.map((id: number) => eqModels.filter((value: EquipmentModel) => value.idWheelSchema === id));
    })
}
