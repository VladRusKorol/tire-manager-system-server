import { Injectable } from '@nestjs/common';
import { CreateBuildingTypeInput } from './dto/create-building-type.input';
import { UpdateBuildingTypeInput } from './dto/update-building-type.input';
import { InjectModel } from '@nestjs/sequelize';
import { BuildingType } from './entities/building-type.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable } from 'sequelize';

@Injectable()
export class BuildingTypeService extends BaseSequelizeService<BuildingType, CreateBuildingTypeInput, UpdateBuildingTypeInput>{
  
  protected defaultInclude: Includeable | Includeable[] = [];
  protected primaryKey: string = "idBuildingType";
  
  constructor(@InjectModel(BuildingType) model: typeof BuildingType) {super(model)}
}



/*
{

  constructor(
    @InjectModel(BuildingType) private readonly model: typeof BuildingType,
  ){

  }
  
  async findAll(): Promise<BuildingType[]|null> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<BuildingType|null> {
    return await this.model.findByPk(id);
  }

  async create(createBuildingTypeInput: CreateBuildingTypeInput): Promise<BuildingType> {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction(async (transaction) => {
      try {
        return await this.model.create(
          {...createBuildingTypeInput},
          { transaction }
        )
      } catch (error) {
        throw error
      }
    })
  }

  async update(id: number, updateBuildingTypeInput: UpdateBuildingTypeInput): Promise<BuildingType> {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize!.transaction(async (transaction)=> {
      try {
        const entity = await this.model.findByPk(id, {transaction});
        if(entity){
          await entity.update({
            ... updateBuildingTypeInput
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
          idBuildingType: id
        },
        transaction
      }); 
      return id    
    })
  }
}
*/