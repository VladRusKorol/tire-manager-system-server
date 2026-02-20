import { Injectable, Scope } from "@nestjs/common";
import { BuildingService } from "./building.service";
import * as DataLoader from "dataloader";
import { Building } from "./entities/building.entity";

@Injectable({scope: Scope.REQUEST})
export class BuildingDataLoader {
    constructor(
        private readonly buildingService: BuildingService
    ){}

    public readonly batchBuildingsByBuildingTypes = new DataLoader(async (buildingTypesIds: number[]) => {
        const buildings: Building[] = await this.buildingService.findAllBuildingsByBuildindTypes(buildingTypesIds);
        return buildingTypesIds.map((id: number) => buildings.filter((item:Building) => item.idBuildingType === id)); 
    })
}