import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { TireCarcasType } from "./entity/tire-carcas-type.model";
import { CreateTireCarcasTypeInput } from "./dto/create-tire-carcas-type.input";
import { UpdateTireCarcasTypeInput } from "./dto/update-tire-carcas-type.input";
import { TireSize } from "../tire-size/entity/tire-size.model";
import { FindOptions, Includeable, Sequelize, Transaction } from "sequelize";
import { TireModel } from "../tire-model/entity/tire-model.model";
import { BaseSequelizeService } from "src/common/classes/BaseSequelizeSevice";

@Injectable()
export class TireCarcasTypeService extends BaseSequelizeService<TireCarcasType, CreateTireCarcasTypeInput, UpdateTireCarcasTypeInput>{
    protected defaultInclude: Includeable | Includeable[] = [];
    protected primaryKey: string = "idTireCarcasType";
    constructor(@InjectModel(TireCarcasType) model: typeof TireCarcasType){ super(model)}
}





/*
export class TireCarcasTypeService {

    private readonly defaultInclude: FindOptions['include'] = [
        { model: TireModel, nested: true }
    ];

    private readonly defaultOtherFindOptions: { raw: FindOptions['raw'], nest: FindOptions['nest'] } = {
        raw: false,
        nest: true
    }
    
    private readonly sequelize: Sequelize;

    constructor(
        @InjectModel(TireCarcasType) private readonly model: typeof TireCarcasType
    ){
        if(!this.model.sequelize) throw new Error('Sequelize - TireCarcasType not initialized')
        this.sequelize = this.model.sequelize; 
    }

    async findOne(id: number, transaction?: Transaction): Promise<TireCarcasType|null> {
        return await this.model.findByPk(id, {
            include: this.defaultInclude,
            transaction: transaction,
            ...this.defaultOtherFindOptions
        });
    }

    async findAll(): Promise<TireCarcasType[]> {
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions
        })
    }

    async create(input: CreateTireCarcasTypeInput): Promise<TireCarcasType> {
        return this.sequelize.transaction(async (transaction) => {
            const created = await this.model.create({ ...input }, { transaction });
            return created.reload({ 
                include: this.defaultInclude, 
                ...this.defaultOtherFindOptions,
                transaction 
            });
        });
    }   

    async remove(id: number): Promise<number|null>{
        return await this.sequelize.transaction(async (tran) => {
            try {
                const deleted = await this.findOne(id, tran );
                if (!deleted) return null; 
                await deleted.destroy({ transaction: tran });
                return id;
            } catch (error) {
                throw new Error(`Failed to destroy a record in entity TireCarcasType: ${error.message} `);
            }
        });
    }

    async update(id: number, updateTireCarcasTypeInput: UpdateTireCarcasTypeInput): Promise<TireCarcasType> {
        return await this.sequelize.transaction(async (tran) => {
            try {
                await this.model.update(
                    {...updateTireCarcasTypeInput},
                    {
                        where: {
                            idTireCarcasType: id
                        },
                        transaction: tran
                    }
                ); 
                const updated = await this.findOne(id, tran);
                if(!updated){
                    throw new Error('Failed to update a record in entity TireCarcasType');
                } 
                return updated
            } catch (error) {
                throw error;
            }
        });
    }
}
*/