// tire-size.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { TireSize } from './entity/tire-size.model';
import { CreateTireSizeInput } from './dto/create-tire-size.input';
import { UpdateTireSizeInput } from './dto/update-tire-size.input';
import { FindOptions, Includeable, Op, Sequelize, Transaction, where } from 'sequelize';
import { TireCarcasType } from 'src/domains/domain_tire/tire-carcas-type/entity/tire-carcas-type.model';
import { TireModel } from '../tire-model/entity/tire-model.model';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';

@Injectable()
export class TireSizeService extends BaseSequelizeService<TireSize, CreateTireSizeInput, UpdateTireSizeInput>{
    protected defaultInclude: Includeable | Includeable[] = [];
    protected primaryKey: string = "idTireSize";
    constructor(@InjectModel(TireSize) model: typeof TireSize){super(model)}
}

/*
export class TireSizeService {

    private readonly defaultInclude: FindOptions['include'] = [
        { model: TireModel, nested: true }
    ];

    private readonly defaultOtherFindOptions: { raw: FindOptions['raw'], nest: FindOptions['nest'] } = {
        raw: false,
        nest: true
    }
    
    private readonly sequelize: Sequelize; 

    constructor(
        @InjectModel(TireSize) private readonly model: typeof TireSize
    ) {
        if (!this.model.sequelize) throw new Error('Sequelize - TireSize not initialized');
        this.sequelize = this.model.sequelize;
    }

    async findOne(id: number, transaction?: Transaction): Promise<TireSize | null> {
        return await this.model.findByPk(id, {
            include: this.defaultInclude,
            transaction,
            ...this.defaultOtherFindOptions
        });
    }

    async findAll(): Promise<TireSize[]> {
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions
        });
    }

    async findBySize(size: string): Promise<TireSize | null> {
        return this.model.findOne({
            where: { size },
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions
        });
    }

    async findByLikeSize(size: string): Promise<TireSize | null> {
        return await this.model.findOne({
            where: { 
                size: { [Op.iLike]: `%${size}%` } 
            },
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions
        });
    }

    async create(input: CreateTireSizeInput): Promise<TireSize> {
        return this.sequelize.transaction(async (tran) => {
            try {
                const created = await this.model.create({ ...input }, { transaction: tran });
                return created.reload({ 
                    include: this.defaultInclude, 
                    ...this.defaultOtherFindOptions,
                    transaction: tran 
                });
            } catch (error) {
                throw new Error(`Failed to create a record in entity TireSize because: ${error.message} ( ${error.parent.message} )`);
            }

        });
    }

    async update(id: number, input: UpdateTireSizeInput): Promise<TireSize> {
        return this.sequelize.transaction(async (tran) => {
            try {
                await this.model.update(
                    { ... input}, 
                    {
                        where: { idTireSize: id },
                        transaction: tran
                    }
                );

                const updated = await this.findOne(id, tran);
                if (!updated) {
                    throw new Error('Failed to update a record in entity TireSize');
                }
                return updated;
            } catch (error) {
                throw error;
            }
        });
    }

    async remove(id: number): Promise<number| null> {
        return await this.sequelize.transaction(async (tran) => {
            try {
                const item = await this.model.findByPk(id, { transaction: tran });
                if (!item) return null;

                await item.destroy({ transaction: tran });
                return id;
            } catch (error) {
                throw new Error(`Failed to destroy a record in entity TireSize: ${error.message}`);
            }
        });
    }

    async findByCarcasType(idCarcasType: number): Promise<TireSize[]> {
        return await this.model.findAll({
            where: { idCarcasType },
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions
        });
    }
}
*/