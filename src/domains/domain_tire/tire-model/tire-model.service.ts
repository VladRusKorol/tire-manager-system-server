import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { TireModel } from "./entity/tire-model.model";
import { TireBrand } from "../tire-brand/entity/tire-brand.model";
import { TireSeasonalityType } from "../tire-seasonality-type/entity/tire-seasonality-type.model";
import { TireSize } from "../tire-size/entity/tire-size.model";
import { TireCarcasType } from "../tire-carcas-type/entity/tire-carcas-type.model";
import { BaseSequelizeService } from "src/common/classes/BaseSequelizeSevice";
import { CreateTireModelInput } from "./dto/create-tire-model.input";
import { UpdateTireModelInput } from "./dto/update-tire-model.input";
import { Includeable, Op } from "sequelize";

@Injectable()
export class TireModelService extends BaseSequelizeService<TireModel, CreateTireModelInput, UpdateTireModelInput> {

    protected defaultInclude: Includeable | Includeable[] = [
        {model: TireBrand, nested: true},
        {model: TireSeasonalityType, nested: true},
        {model: TireSize, nested: true},
        {model: TireCarcasType, nested: true},
    ];

    protected primaryKey: string = "idTireModel"

    constructor( @InjectModel(TireModel) model: typeof TireModel ){ super(model) }

    async findAllByTireBrandsIds(idents: number[]): Promise<TireModel[]>{
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions,
            where: {
                idTireBrand: {
                    [Op.in]: idents
                }
            }
        })
    }

    async findAllByTireCarcasTypesIds(idents: number[]): Promise<TireModel[]>{
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions,
            where: {
                idTireCarcasType: {
                    [Op.in]: idents
                }
            }
        })
    }

    async findAllByTireSeasonalityTypesIds(idents: number[]): Promise<TireModel[]>{
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions,
            where: {
                idTireSeasonalityType: {
                    [Op.in]: idents
                }
            }
        })
    }

    async findAllByTireSizeIds(idents: number[]): Promise<TireModel[]>{
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions,
            where: {
                idTireSize: {
                    [Op.in]: idents
                }
            }
        })
    }
}