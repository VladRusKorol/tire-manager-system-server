import { Injectable } from '@nestjs/common';
import { CreateEquipmentModelInput } from './dto/create-equipment-model.input';
import { UpdateEquipmentModelInput } from './dto/update-equipment-model.input';
import { InjectModel } from '@nestjs/sequelize';
import { EquipmentModel } from './entities/equipment-model.entity';
import { Includeable, Op, Transaction } from 'sequelize';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { WheelSchema } from '../wheel-schema/entities/wheel-schema.entity';

@Injectable()
export class EquipmentModelService extends BaseSequelizeService<EquipmentModel, CreateEquipmentModelInput, UpdateEquipmentModelInput>{
  protected defaultInclude: Includeable | Includeable[] = [{model: WheelSchema, nested: true}];
  protected primaryKey: string = "idEquipmentModel";
  constructor(@InjectModel(EquipmentModel) model: typeof EquipmentModel){super(model)}

  async findAllEquipmentModelByWheelSchemas(idents:number[]){
    return await this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idWheelSchema: {
          [Op.in]: idents
        }
      }
    })
  }

}



/*
{

  constructor(
    @InjectModel(EquipmentModel) private readonly model: typeof EquipmentModel
  ){}

  async findAll(): Promise<EquipmentModel[]|null> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<EquipmentModel|null> {
    return await this.model.findByPk(id); 
  }
  
  async create(createEquipmentModelInput: CreateEquipmentModelInput) {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction) => {
      const newModel = await this.model.create({
        ...createEquipmentModelInput
      }, {
        transaction
      }); 
      return await this.model.findByPk(newModel.idEquipmentModel, {transaction});
    })
  }

  async update(id: number, updateEquipmentModelInput: UpdateEquipmentModelInput) {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction) => {
      await this.model.update({
        ...updateEquipmentModelInput
      }, {
        where: {
          idEquipmentModel: id
        },
        transaction
      });
      return await this.model.findByPk(id,{transaction});
    })
  }

  async remove(id: number) {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction)=>{
      await this.model.destroy({
        where: {
          idEquipmentModel: id
        },
        transaction
      }); 
      return id    
    })
  }
}
  */
