import { Injectable } from '@nestjs/common';
import { CreateEquipmentInput } from './dto/create-equipment.input';
import { UpdateEquipmentInput } from './dto/update-equipment.input';
import { InjectModel } from '@nestjs/sequelize';
import { Equipment } from './entities/equipment.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable, Op } from 'sequelize';
import { EquipmentModel } from '../equipment-model/entities/equipment-model.entity';
import { EquipmentType } from '../equipment-type/entities/equipment-type.entity';
import { WheelSchema } from '../wheel-schema/entities/wheel-schema.entity';
import { Location } from '../../location/entities/location.entity';
import { LocationType } from '../../location-type/entities/location-type.entity';
import { LocationService } from '../../location/location.service';

@Injectable()
export class EquipmentService extends BaseSequelizeService<Equipment, CreateEquipmentInput, UpdateEquipmentInput>{
  protected defaultInclude: Includeable | Includeable[] = [
    {
      model: EquipmentModel, 
      nested: true, 
      include:[{
        model: WheelSchema,
        nested: true
      }]
    },
    {model: EquipmentType, nested: true},
    {model: Location, include:[ {model: LocationType} ]}
  ];

  protected primaryKey: string = "idEquipment";

  constructor(
    @InjectModel(Equipment) model: typeof Equipment,
  ){super(model)}

  async findAllEquipmentsByEquipmentTypes(idents: number[]) {
    return await this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idEquipmentType: {
          [Op.in]: idents
        }
      }
    })
  }

  async findAllEquipmentsByEquipmentModels(idents: number[]) {
    return await this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idEquipmentModel: {
          [Op.in]: idents
        }
      }
    })
  }

  async findAllAccessibleEquipmentsToCreateLocation() {
    const equipment = await this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions
    })

    return equipment.filter((value: Equipment) => {
      return value.locations.length === 0
    })
  }

}























/*{

  constructor(
    @InjectModel(Equipment) private readonly model: typeof Equipment
  ){}

  async findAll() {
    return await this.model.findAll();
  }

  async findOne(id: number) {
    return await this.model.findByPk(id);
  }

  async create(createEquipmentInput: CreateEquipmentInput) {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction(async (transaction) => {
      const newEq = await this.model.create({...createEquipmentInput}, {transaction});
      return await this.model.findByPk(newEq.idEquipment,{transaction});
    })
  }



  async update(id: number, updateEquipmentInput: UpdateEquipmentInput) {
     if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction) => {
      await this.model.update({
        ...updateEquipmentInput
      }, {
        where: {
          idEquipment: id
        },
        transaction
      });
      return await this.model.findByPk(id,{transaction});
    })
  }

  async remove(id: number): Promise<number> {
    if (!this.model.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    return await this.model.sequelize.transaction( async (transaction)=>{
      await this.model.destroy({
        where: {
          idEquipment: id
        },
        transaction
      }); 
      return id    
    })
  }
}
*/