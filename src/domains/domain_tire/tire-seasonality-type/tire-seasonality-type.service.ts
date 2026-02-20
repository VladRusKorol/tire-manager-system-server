import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { CreateTireSeasonalityTypeInput } from "./dto/create-tire-seasonality-type.input";
import { UpdateTireSeasonalityTypeInput } from "./dto/update-tire-seasonality-type.input";
import { TireSeasonalityType } from "./entity/tire-seasonality-type.model";
import { TireModel } from "../tire-model/entity/tire-model.model";
import { FindOptions, Sequelize, Transaction } from "sequelize";
import { BaseSequelizeService } from "src/common/classes/BaseSequelizeSevice";

@Injectable()
export class TireSeasonalityTypeService extends BaseSequelizeService<TireSeasonalityType, CreateTireSeasonalityTypeInput, UpdateTireSeasonalityTypeInput> {

    protected readonly primaryKey = 'idTireSeasonalityType';

    protected readonly defaultInclude = [];

    constructor( @InjectModel(TireSeasonalityType) model: typeof TireSeasonalityType ) { super(model); }
}


// export class TireSeasonalityTypeService {

//     private readonly defaultInclude: FindOptions['include'] = [
//         { model: TireModel, nested: true }
//     ];

//     private readonly defaultOtherFindOptions: { raw: FindOptions['raw'], nest: FindOptions['nest'] } = {
//         raw: false,
//         nest: true
//     }

//     private readonly sequelize: Sequelize; 
    
//     constructor(
//         @InjectModel(TireSeasonalityType) private model: typeof TireSeasonalityType
//     ){
//         if (!this.model.sequelize) throw new Error('Sequelize - TireSize not initialized');
//         this.sequelize = this.model.sequelize;
//     }

//     async findAll(): Promise<TireSeasonalityType[]> {
//         return await this.model.findAll({
//             include: this.defaultInclude,
//             ...this.defaultOtherFindOptions
//         });
//     }

//     async findOne(id: number, transaction?: Transaction): Promise<TireSeasonalityType | null> {
//         return await this.model.findByPk(id, {
//             include: this.defaultInclude,
//             transaction,
//             ...this.defaultOtherFindOptions
//         });
//     }

//     async create(input: CreateTireSeasonalityTypeInput): Promise<TireSeasonalityType> {
//         return this.sequelize.transaction(async (tran) => {
//             try {
//                 const created = await this.model.create({ ...input }, { transaction: tran });
//                 return created.reload({ 
//                     include: this.defaultInclude, 
//                     ...this.defaultOtherFindOptions,
//                     transaction: tran 
//                 });
//             } catch (error) {
//                 throw new Error(`Failed to create a record in entity TireSeasonalityType because: ${error.message} ( ${error.parent.message} )`);
//             }

//         });
//     }

//     async remove(id: number): Promise<number|null>{
//         return await this.sequelize.transaction(async (tran) => {
//             try {
//                 const item = await this.model.findByPk(id, { transaction: tran });
//                 if (!item) return null;

//                 await item.destroy({ transaction: tran });
//                 return id;
//             } catch (error) {
//                 throw new Error(`Failed to create a record in entity TireSeasonalityType because: ${error.message} ( ${error.parent.message} )`);
//             }
//         });
//     }

//     async update(id: number, input: UpdateTireSeasonalityTypeInput): Promise<TireSeasonalityType|null> {
//         return this.sequelize.transaction(async (tran) => {
//             try {
//                 await this.model.update(
//                     { ... input}, 
//                     {
//                         where: { idTireSeasonalityType: id },
//                         transaction: tran
//                     }
//                 );

//                 const updated = await this.findOne(id, tran);
//                 if (!updated) {
//                     throw new Error('Failed to update a record in entity TireSize');
//                 }
//                 return updated;
//             } catch (error) {
//                 throw error;
//             }
//         });
//     }

// }