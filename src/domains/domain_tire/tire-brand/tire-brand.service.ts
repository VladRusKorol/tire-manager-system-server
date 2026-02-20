import { Injectable, Inject} from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { TireBrand } from "./entity/tire-brand.model";
import { CreateTireBrandInput} from './dto/create-tire-brand.input'
import { UpdateTireBrandInput} from './dto/update-tire-brand.input'
import { FindOptions, Includeable, Sequelize, Transaction } from "sequelize";
import { TireModel } from "../tire-model/entity/tire-model.model";
import { BaseSequelizeService } from "src/common/classes/BaseSequelizeSevice";

export class TireBrandService extends BaseSequelizeService<TireBrand, CreateTireBrandInput, UpdateTireBrandInput>{
    
  protected readonly primaryKey = 'idTireBrand';

  protected readonly defaultInclude: Includeable[] = [];

  constructor( @InjectModel(TireBrand) model: typeof TireBrand ) { super(model); }

}

// @Injectable()
// export class TireBrandService {
    
//   private readonly defaultInclude: FindOptions['include'] = [
//       { model: TireModel, nested: true }
//   ];

//   private readonly defaultOtherFindOptions: { raw: FindOptions['raw'], nest: FindOptions['nest'] } = {
//       raw: false,
//       nest: true
//   }
  
//   private readonly sequelize: Sequelize; 

//   constructor(
//     @InjectModel(TireBrand) private model: typeof TireBrand
//   ){
//     if (!this.model.sequelize) throw new Error('Sequelize - TireSize not initialized');
//     this.sequelize = this.model.sequelize;
//   }

//   async findAll(): Promise<TireBrand[]> {
//     return await this.model.findAll({
//         include: this.defaultInclude,
//         ...this.defaultOtherFindOptions
//     });
//   }

//   async findOne(id: number, transaction?: Transaction): Promise<TireBrand | null> {
//     return await this.model.findByPk(id, {
//         include: this.defaultInclude,
//         transaction,
//         ...this.defaultOtherFindOptions
//     });
//   }

//   async create(input: CreateTireBrandInput): Promise<TireBrand> {
//     return this.sequelize.transaction(async (tran) => {
//         try {
//             const created = await this.model.create({ ...input }, { transaction: tran });
//             return created.reload({ 
//                 include: this.defaultInclude, 
//                 ...this.defaultOtherFindOptions,
//                 transaction: tran 
//             });
//         } catch (error) {
//             throw new Error(`Failed to create a record in entity TireBrand because: ${error.message} ( ${error.parent.message} )`);
//         }

//     });
//   }

//   async remove(id: number): Promise<number|null>{
//         return await this.sequelize.transaction(async (tran) => {
//             try {
//                 const item = await this.model.findByPk(id, { transaction: tran });
//                 if (!item) return null;

//                 await item.destroy({ transaction: tran });
//                 return id;
//             } catch (error) {
//                throw new Error(`Failed to create a record in entity TireBrand because: ${error.message} ( ${error.parent.message} )`);
//             }
//         });
//   }

//   async update(id: number, input: UpdateTireBrandInput): Promise<TireBrand|null> {
//     return this.sequelize.transaction(async (tran) => {
//         try {
//             await this.model.update(
//                 { ... input}, 
//                 {
//                     where: { idTireSize: id },
//                     transaction: tran
//                 }
//             );

//             const updated = await this.findOne(id, tran);
//             if (!updated) {
//                 throw new Error('Failed to update a record in entity TireSize');
//             }
//             return updated;
//         } catch (error) {
//             throw error;
//         }
//     });
//   }
// }
