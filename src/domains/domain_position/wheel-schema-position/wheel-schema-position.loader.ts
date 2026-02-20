import { Injectable, Scope } from "@nestjs/common";
import { WheelSchemaPositionService } from "./wheel-schema-position.service";
import * as DataLoader from "dataloader";
import { WheelSchemaPosition } from "./entities/wheel-schema-position.entity";

@Injectable({scope: Scope.REQUEST})
export class WheelSchemaPositionDataLoader{
    constructor(
        private readonly wheelSchemaPositionService: WheelSchemaPositionService 
    ){}

    public readonly batchwheelSchemaPositionsByWheelSchemas = new DataLoader( async (wheelSchemasIds: number[]) => {
        const wsp: WheelSchemaPosition[] = await this.wheelSchemaPositionService.findAllWheelSchemaPositionByWheelSchemas(wheelSchemasIds);
        return wheelSchemasIds.map((id: number) => wsp.filter((value: WheelSchemaPosition) => value.idWheelSchema === id));
    })

    public readonly batchwheelSchemaPositionsByTirePosition = new DataLoader( async (tirePosIds: number[]) => {
        const wsp: WheelSchemaPosition[] = await this.wheelSchemaPositionService.findAllWheelSchemaPositionByTirePosition(tirePosIds);
        return tirePosIds.map((id: number) => wsp.filter((value: WheelSchemaPosition) => value.idTirePosition === id));
    })
}