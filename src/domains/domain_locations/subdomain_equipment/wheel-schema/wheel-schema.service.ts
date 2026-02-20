import { Injectable } from '@nestjs/common';
import { CreateWheelSchemaInput } from './dto/create-wheel-schema.input';
import { UpdateWheelSchemaInput } from './dto/update-wheel-schema.input';
import { InjectModel } from '@nestjs/sequelize';
import { WheelSchema } from './entities/wheel-schema.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable } from 'sequelize';

@Injectable()
export class WheelSchemaService extends BaseSequelizeService<WheelSchema, CreateWheelSchemaInput, UpdateWheelSchemaInput>{
  protected defaultInclude: Includeable | Includeable[] = [];
  protected primaryKey: string = 'idWheelSchema';
  constructor(@InjectModel(WheelSchema) model: typeof WheelSchema){super(model)}
}














/*
{

  constructor(
    @InjectModel(WheelSchema) private readonly model: typeof WheelSchema
  ){}

  async findAll(): Promise<WheelSchema[]|null> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<WheelSchema|null> {
    return await this.model.findByPk(id);
  }

  async create(createWheelSchemaInput: CreateWheelSchemaInput): Promise<WheelSchema> {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction(async (transaction) => {
      try {
        return await this.model.create(
          {name: createWheelSchemaInput.name},
          { transaction }
        )
      } catch (error) {
        throw error
      }
    })
  }

  async update(id: number, updateWheelSchemaInput: UpdateWheelSchemaInput): Promise<WheelSchema> {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction(async (transaction)=> {
      try {
        await this.model.update({
            ... updateWheelSchemaInput
          }, {
            where: {
              idWheelSchema: id
            },
            transaction
        });
        const newSchema =  await this.model.findByPk(id, {transaction});
        if (!newSchema) {
          throw new Error(`Wheel schema by id: ${id} disappeared after update`);
        }
        return newSchema;
      } catch (error) {
        throw error
      }
    })
  }

  async remove(id: number): Promise<number> {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction)=>{
      await this.model.destroy({
        where: {
          idWheelSchema: id
        },
        transaction
      }); 
      return id    
    })
  }
}
*/