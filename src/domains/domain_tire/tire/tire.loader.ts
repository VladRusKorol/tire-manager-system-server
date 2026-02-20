import { Injectable, Scope } from "@nestjs/common";
import { TireService } from "./tire.service";
import * as DataLoader from "dataloader";
import { Tire } from "./entities/tire.entity";

@Injectable({scope: Scope.REQUEST})
export class TireDataLoader {
    constructor(
        private readonly tireService: TireService 
    ) {}

    public readonly batchTiresByTireModels = new DataLoader( async (tireModelsIds: number[]) => {
        const tires: Tire[] = await this.tireService.batchTiresByModels(tireModelsIds); 
        return tireModelsIds.map((id: number) => tires.filter((value: Tire) => value.idTireModel === id));
    })
}