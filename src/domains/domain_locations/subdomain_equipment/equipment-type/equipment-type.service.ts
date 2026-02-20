import { Injectable } from '@nestjs/common';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import { InjectModel } from '@nestjs/sequelize';
import { EquipmentType } from './entities/equipment-type.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable } from 'sequelize';

@Injectable()
export class EquipmentTypeService extends BaseSequelizeService<EquipmentType, CreateEquipmentTypeInput, UpdateEquipmentTypeInput>{
  protected defaultInclude: Includeable | Includeable[] = [];
  protected primaryKey: string = "idEquipmentType";
  constructor(@InjectModel(EquipmentType) model: typeof EquipmentType){super(model)}
}





/*
{

  constructor(
    @InjectModel(EquipmentType) private readonly model: typeof EquipmentType
  ){}

  async findAll(): Promise<EquipmentType[]|null> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<EquipmentType|null> {
    return await this.model.findByPk(id);
  }

  async create(createEquipmentTypeInput: CreateEquipmentTypeInput): Promise<EquipmentType> {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction(async (transaction) => {
      try {
        return await this.model.create(
          {...createEquipmentTypeInput},
          { transaction }
        )
      } catch (error) {
        throw error
      }
    })
  }

  async update(id: number, updateEquipmentTypeInput: UpdateEquipmentTypeInput) {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize!.transaction(async (transaction)=> {
      try {
        const entity = await this.model.findByPk(id, {transaction});
        if(entity){
          await entity.update({
            ... updateEquipmentTypeInput
          },{ transaction })
          return entity;
        }
        throw new Error(`Not found building type by id: ${id}`);
      } catch (error) {
        throw error
      }
    })
  }

  async remove(id: number):Promise<number> {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize!.transaction( async (transaction)=>{
      await this.model.destroy({
        where: {
          idEquipmentType: id
        },
        transaction
      }); 
      return id    
    })
  }
}
*/
