import { Injectable } from '@nestjs/common';
import { CreateLocationTypeInput } from './dto/create-location-type.input';
import { UpdateLocationTypeInput } from './dto/update-location-type.input';
import { InjectModel } from '@nestjs/sequelize';
import { LocationType } from './entities/location-type.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable } from 'sequelize';

@Injectable()
export class LocationTypeService extends BaseSequelizeService<LocationType, CreateLocationTypeInput, UpdateLocationTypeInput>{
  protected defaultInclude: Includeable | Includeable[] = [];
  protected primaryKey: string = "IdLocationType";
  constructor(@InjectModel(LocationType) model: typeof LocationType){super(model)}
}








/*
export class LocationTypeService {

  constructor(
    @InjectModel(LocationType) private readonly model: typeof LocationType
  ){}

  async findAll() {
    return await this.model.findAll();
  }

  async findOne(id: number) {
   return await this.model.findByPk(id);
  }

  async create(createLocationTypeInput: CreateLocationTypeInput) {
    return await this.model.sequelize?.transaction(async (transaction) => {
        try {
          const newEntity = await this.model.create({ ...createLocationTypeInput },{ transaction })
          return newEntity
        } catch (error) {
          throw error;
        }
    })
  }

  async update(id: number, updateLocationTypeInput: UpdateLocationTypeInput) {
    try {
      return await this.model.sequelize?.transaction( async (transaction) => {
        const updatedEntity = await this.model.findByPk(id,  { transaction });
        await updatedEntity?.update(
          updateLocationTypeInput,
          { transaction }
        );
        return updatedEntity;
      })
    } catch (error) {
      throw error;
    }
  }

  async remove(id: number) {
    return await this.model.sequelize?.transaction(async (transaction) => {
      try {
        const deletedEntity = await this.model.findByPk(id);
        if(deletedEntity){
          await deletedEntity.destroy({transaction});
          return deletedEntity.idLocationType;
        }
      } catch (error) {
        throw error;
      }
    })
  }
}
*/