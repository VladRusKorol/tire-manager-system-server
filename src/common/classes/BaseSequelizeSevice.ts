import { Includeable, ModelStatic } from 'sequelize';
import { FindOptions, Sequelize, Transaction, Model } from "sequelize";


export abstract class BaseSequelizeService<
    M extends Model, 
    CreateInput = any, 
    UpdateInput = any
> {
    protected readonly sequelize: Sequelize;


    //protected abstract readonly defaultInclude: FindOptions['include'];
    // Используем стандартный тип из Sequelize для максимальной совместимости
    protected abstract readonly defaultInclude: Includeable | Includeable[]
    protected abstract readonly primaryKey: string;

    protected readonly defaultOtherFindOptions: { raw: boolean, nest: boolean } = {
        raw: false,
        nest: true
    };

    constructor(protected readonly model: ModelStatic<M>) {
        if (!this.model.sequelize) {
            throw new Error(`Sequelize - ${this.model.name} not initialized`);
        }
        this.sequelize = this.model.sequelize;
    }

    async findOne(id: number, transaction?: Transaction): Promise<M | null> {
        return await this.model.findByPk(id, {
            include: this.defaultInclude,
            transaction,
            ...this.defaultOtherFindOptions
        }) as M | null;
    }

    async findAll(): Promise<M[]> {
        return await this.model.findAll({
            include: this.defaultInclude,
            ...this.defaultOtherFindOptions
        }) as M[];
    }

    async create(input: CreateInput): Promise<M> {
        return await this.sequelize.transaction(async (transaction) => {
            try {
                const created = await this.model.create(input as any, { transaction });
                return await created.reload({
                    include: this.defaultInclude,
                    transaction,
                    ...this.defaultOtherFindOptions
                });
             } catch (error) {
                throw new Error(`Failed to create a record in entity ${this.model.name} because: ${error.message} ( ${error.parent.message} )`);
            }            
        });
    }

    async update(id: number, input: UpdateInput): Promise<M> {
        return await this.sequelize.transaction(async (transaction) => {
            try {
                await this.model.update(input as any, {
                    where: { [this.primaryKey]: id } as any,
                    transaction
                });
                const updated = await this.findOne(id, transaction);
                if (!updated) {
                    throw new Error(`Failed to update a record in entity ${this.model.name}. After update record not found )`);
                }
                return updated;
            } catch (error) {
                throw new Error(`Failed to update a record in entity ${this.model.name} because: ${error.message} ( ${error.parent.message} )`);
            }
        });
    }

    async remove(id: number): Promise<number | null> {
        return await this.sequelize.transaction(async (transaction) => {
            try {
                const item = await this.findOne(id, transaction);
                if (!item) return null;
                await item.destroy({ transaction });
                return id;
            } catch (error) {
                throw new Error(`Failed to destroy a record in entity ${this.model.name} because: ${error.message} ( ${error.parent.message} )`);
            }
        });
    }
}