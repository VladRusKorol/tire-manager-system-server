import { Injectable } from '@nestjs/common';
import { CreateBuildingInput } from './dto/create-building.input';
import { UpdateBuildingInput } from './dto/update-building.input';
import { InjectModel } from '@nestjs/sequelize';
import { Building } from './entities/building.entity';
import { BuildingType } from '../building-type/entities/building-type.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable, Op } from 'sequelize';
import { Location } from '../../location/entities/location.entity'
import { LocationType } from '../../location-type/entities/location-type.entity';

@Injectable()
export class BuildingService extends BaseSequelizeService<Building, CreateBuildingInput, UpdateBuildingInput>{

  protected defaultInclude: Includeable | Includeable[] = [{model: BuildingType}, {model: Location, include:[{model: LocationType}]}];
  
  protected primaryKey: string = "idBuilding";

  constructor(@InjectModel(Building) model: typeof Building){super(model)}

  async findAllBuildingsByBuildindTypes(idents: number[]){
    return this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where:{
        idBuildingType: {
          [Op.in] : idents
        }
      }
    })
  }

}



/*
{

  constructor(
    @InjectModel(Building) private readonly model: typeof Building
  ){}

  async findAll(): Promise<Building[]|null>  {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<Building|null> {
    return await this.model.findByPk(id);
  }

  async create(createBuildingInput: CreateBuildingInput): Promise<Building> {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction(async (transaction) => {
      try {
        const newBuilding = await this.model.create(
          {...createBuildingInput},
          { transaction }
        )
        return await this.model.findByPk(newBuilding.idBuilding,{ transaction} )?? newBuilding;
      } catch (error) {
        throw error
      }
    })
  }

  async update(id: number, updateBuildingInput: UpdateBuildingInput): Promise<Building> {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize!.transaction(async (transaction)=> {
      try {
        const [affectedCount] = await this.model.update(
          { ...updateBuildingInput },
          {
            where: { idBuilding: id },
            transaction,
          },
        );

        if (affectedCount === 0) {
          throw new Error(`Building with id ${id} not found`);
        }

        // 2. Ищем обновленную запись со всеми связями
        const updatedEntity = await this.model.findByPk(id, { 
          transaction
        });

        // 3. Проверка на null для TypeScript
        if (!updatedEntity) {
          throw new Error(`Building with id ${id} disappeared after update`);
        }

        return updatedEntity;
      } catch (error) {
        throw error
      }
    })
  }

  async remove(id: number):Promise<number> {
    if(!this.model.sequelize){
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction)=>{
      await this.model.destroy({
        where: {
          idBuilding: id
        },
        transaction
      }); 
      return id    
    })
  }
}
  */
