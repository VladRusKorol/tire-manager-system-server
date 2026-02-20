import { Injectable, Scope } from "@nestjs/common";
import { TireModelService } from "./tire-model.service";
import * as DataLoader from "dataloader";
import { TireModel } from "./entity/tire-model.model";
/**
 *  Это критически важная настройка. Она означает, что для каждого нового HTTP-запроса создается свой экземпляр лоадера.
    Зачем это нужно: DataLoader внутри себя кэширует результаты. 
    Если не менять его каждый запрос, то пользователь "А" может случайно получить из кэша данные, которые предназначались пользователю "Б". 
    При Scope.REQUEST кэш живет ровно столько, сколько строится ответ на один запрос GraphQL, а затем очищается [1, 3].
 */
@Injectable({scope: Scope.REQUEST})
export class TireModelDataLoader {
    
    constructor(private readonly tireModelServise: TireModelService){}

    public readonly batchTireModelsByBrands = new DataLoader( async (tireBrandsIds: number[]) => {
        const models = await this.tireModelServise.findAllByTireBrandsIds(tireBrandsIds); 
        return tireBrandsIds.map((id: number) => models.filter((value: TireModel) => value.idTireBrand === id));
    })

    public readonly batchTireModelsByCarcasTypes = new DataLoader( async (tireCarcasTypesIds: number[]) => {
        const models = await this.tireModelServise.findAllByTireCarcasTypesIds(tireCarcasTypesIds); 
        return tireCarcasTypesIds.map((id: number) => models.filter((value: TireModel) => value.idTireCarcasType === id));
    })

    public readonly batchTireModelsBySeasonalityTypes = new DataLoader( async (tireSeasonalityTypesIds: number[]) => {
        const models = await this.tireModelServise.findAllByTireSeasonalityTypesIds(tireSeasonalityTypesIds); 
        return tireSeasonalityTypesIds.map((id: number) => models.filter((value: TireModel) => value.idTireCarcasType === id));
    })

    public readonly batchTireModelsByTireSizes = new DataLoader( async (tireSizesIds: number[]) => {
        const models = await this.tireModelServise.findAllByTireSizeIds(tireSizesIds); 
        return tireSizesIds.map((id: number) => models.filter((value: TireModel) => value.idTireSize === id));
    })
}