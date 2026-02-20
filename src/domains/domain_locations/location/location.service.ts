import { Injectable } from '@nestjs/common';
import { CreateLocationInput } from './dto/create-location.input';
import { UpdateLocationInput } from './dto/update-location.input';
import { InjectModel } from '@nestjs/sequelize';
import { Location } from './entities/location.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable, Op } from 'sequelize';
import { LocationType } from '../location-type/entities/location-type.entity';
import { Equipment } from '../subdomain_equipment/equipment/entities/equipment.entity';
import { Building } from '../subdomain_building/building/entities/building.entity';
import { EquipmentModel } from '../subdomain_equipment/equipment-model/entities/equipment-model.entity';
import { WheelSchema } from '../subdomain_equipment/wheel-schema/entities/wheel-schema.entity';
import { BuildingType } from '../subdomain_building/building-type/entities/building-type.entity';
import { EquipmentType } from '../subdomain_equipment/equipment-type/entities/equipment-type.entity';

@Injectable()
export class LocationService extends BaseSequelizeService<Location, CreateLocationInput, UpdateLocationInput>{
  protected defaultInclude: Includeable | Includeable[] = [
    {model: LocationType },
    {
      model: Equipment, 
      include:[{ 
        model: EquipmentModel, 
        include:[{ model: WheelSchema }]
      },{
        model: EquipmentType
      }]
    },
    {
      model: Building, 
      include: [{model: BuildingType}] 
    } 
  ];
  protected primaryKey: string = "idLocation";

  constructor(
    @InjectModel(Location) model: typeof Location
  ){
      super(model)
    }

  async findAllLocationsByLocationTypes(idents: number[]): Promise<Location[]>{
    return await this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idLocationType: {
          [Op.in]: idents
        }
      }
    })
  }

  

}














/*
{

  constructor(
    @InjectModel(Location) private readonly model: typeof Location
  ){}

  async findAll(): Promise<Location[]> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<Location | null> {
    return await this.model.findByPk(id);
  }

  async create(createLocationInput: CreateLocationInput): Promise<Location> {

    if(!this.model.sequelize) throw new Error(`sequelize in ${this} not initials`)

    return await this.model.sequelize.transaction( async (tran) => {

      const newLoc: Location = await this.model.create({ ...createLocationInput },{ transaction: tran });
      
      return await this.model.findByPk(newLoc.idLocation,{transaction: tran}) as Location
    });

  }

  async update(id: number, updateLocationInput: UpdateLocationInput): Promise<Location> {
    if(!this.model.sequelize) throw new Error(`sequelize in ${this} not initials`)

    return await this.model.sequelize.transaction(async (tran) => {
      
      await this.model.update({
        displayName: updateLocationInput.displayName
      },{
        where: {
          idLocation: id
        },
        transaction: tran
      });

      const result = await this.model.findByPk(id,{transaction: tran}) as Location
      if (!result) throw new Error('Location not found after update');
      return result;
    })

    
  }

  async remove(id: number): Promise<number> {
    if(!this.model.sequelize) throw new Error(`sequelize in ${this} not initials`)

    await this.model.sequelize.transaction(async (tran) => {
      await this.model.destroy({
        where: {
          idLocation: id
        },
        transaction: tran
      })
    })

    return id
  }
}
*/