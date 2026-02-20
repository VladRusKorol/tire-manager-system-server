import * as DataLoader from "dataloader";
import { LocationService } from "./location.service";
import { Location } from './entities/location.entity'
import { Injectable, Scope } from "@nestjs/common";

@Injectable({scope: Scope.REQUEST})
export class LocationDataLoader {
    constructor(
        private readonly locationService: LocationService
    ){}

    public readonly batchLocationsByLocationTypes = new DataLoader( async (locationTypesIds: number[]) => {
        const locations: Location[] = await this.locationService.findAllLocationsByLocationTypes(locationTypesIds)
        return locationTypesIds.map((id: number) => locations.filter((value: Location) => value.idLocationType === id));
    });


}