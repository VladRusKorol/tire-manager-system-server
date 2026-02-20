import { Injectable, Scope } from "@nestjs/common";
import { EquipmentService } from "./equipment.service";
import * as DataLoader from "dataloader";
import { Equipment } from "./entities/equipment.entity";

@Injectable({scope: Scope.REQUEST})
export class EquipmentDataLoader {
    constructor(
        private readonly equipmentService: EquipmentService
    ) {}

    public readonly batchEquipmentsByEquipmentTypes = new DataLoader( async (types: number[]) => {
        const equipments: Equipment[] = await this.equipmentService.findAllEquipmentsByEquipmentTypes(types); 
        return types.map((id: number) => equipments.filter((value: Equipment) => value.idEquipmentType === id));
    })

    public readonly batchEquipmentsByEquipmentModels = new DataLoader( async (models: number[]) => {
        const equipments: Equipment[] = await this.equipmentService.findAllEquipmentsByEquipmentModels(models); 
        return models.map((id: number) => equipments.filter((value: Equipment) => value.idEquipmentModel === id));
    })
}