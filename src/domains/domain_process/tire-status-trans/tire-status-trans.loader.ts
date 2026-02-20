import { Injectable, Scope } from "@nestjs/common";
import { TireStatusTransService } from "./tire-status-trans.service";
import * as DataLoader from "dataloader";
import { ITireStatusTrans } from "./entities/tire-status-tran.entity.interface";

@Injectable({scope: Scope.REQUEST})
export class TireStatusTransDataLoader {
    constructor(
        private readonly tireStatusTransService: TireStatusTransService
    ){}

    public readonly batchCountTireStatusTransByIdProcessEvents = new DataLoader( async (processEvents: number[]) => {
        const tires: {idProcessEvent: number; cnt: number}[] = await this.tireStatusTransService.existProcessEventInTireStatusTrans(processEvents);
        const result = processEvents.map(id => 
            tires.find(t => t.idProcessEvent === id) || { idProcessEvent: id, cnt: 0 }
        );
        return result
    })

    public readonly batchCountTireStatusTransByIdStatuses = new DataLoader( async (statuses: number[]) => {
        const tires: {idStatus: number; cnt: number}[] = await this.tireStatusTransService.existStatusInTireStatusTrans(statuses);
        const result = statuses.map(id => 
            tires.find(t => t.idStatus === id) || { idStatus: id, cnt: 0 }
        );
        return result
    })

    public readonly batchTireStatusTransesByIdLocations = new DataLoader( async (locations: number[]) => {
        const tires: ITireStatusTrans[] = await this.tireStatusTransService.activeStatusesByLocations(locations); 
        return locations.map((id: number) => tires.filter((value) => value.idLocation === id));
    })
}