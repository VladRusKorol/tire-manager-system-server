import { Injectable } from '@nestjs/common';
import { CreateWheelSchemaPositionInput } from './dto/create-wheel-schema-position.input';
import { UpdateWheelSchemaPositionInput } from './dto/update-wheel-schema-position.input';
import { InjectModel } from '@nestjs/sequelize';
import { WheelSchemaPosition } from './entities/wheel-schema-position.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { WheelSchema } from 'src/domains/domain_locations/subdomain_equipment/wheel-schema/entities/wheel-schema.entity';
import { Includeable, Op } from 'sequelize';
import { TirePosition } from '../tire-position/entities/tire-position.entity';

@Injectable()
export class WheelSchemaPositionService extends BaseSequelizeService<WheelSchemaPosition, CreateWheelSchemaPositionInput,UpdateWheelSchemaPositionInput>{
  protected defaultInclude: Includeable | Includeable[] = [
    {model:WheelSchema}, {model: TirePosition}
  ];
  protected primaryKey: string = 'idWheelSchemaPosition';
  constructor(@InjectModel(WheelSchemaPosition) model: typeof WheelSchemaPosition){super(model)}
  
  async findAllWheelSchemaPositionByWheelSchemas(idents: number[]){
    return await this.model.findAll({
      include:this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idWheelSchema: {
          [Op.in]: idents
        }
      }
    })
  }

  async findWheelSchemaPositionByWheelSchemaId(ident: number){
    return await this.model.findAll({
      include:this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idWheelSchema: ident
      }
    })
  }

  async findAllWheelSchemaPositionByTirePosition(idents: number[]){
    return await this.model.findAll({
      include:this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idTirePosition: {
          [Op.in]: idents
        }
      }
    })
  }
  
}





/*{
  
  constructor(
    @InjectModel(WheelSchemaPosition) private readonly model: typeof WheelSchemaPosition
  ){}

  async findAll(): Promise<WheelSchemaPosition[]> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<WheelSchemaPosition | null> {
    return await this.model.findByPk(id);
  }

  async create(createInput: CreateWheelSchemaPositionInput): Promise<WheelSchemaPosition> {
    if (!this.model.sequelize) throw new Error('Sequelize not initialized');

    return await this.model.sequelize.transaction(async (tran) => {
      const newItem = await this.model.create(
        { ...createInput },
        { transaction: tran }
      );
      const result = await this.model.findByPk(newItem.idWheelSchemaPosition, { transaction: tran });
      return result!;
    });
  }

  async update(id: number, updateInput: UpdateWheelSchemaPositionInput): Promise<WheelSchemaPosition> {
    if (!this.model.sequelize) throw new Error('Sequelize not initialized');

    return await this.model.sequelize.transaction(async (tran) => {
      await this.model.update(
        { ...updateInput },
        { 
          where: { idWheelSchemaPosition: id },
          transaction: tran 
        }
      );

      const result = await this.model.findByPk(id, { transaction: tran });
      if (!result) throw new Error('WheelSchemaPosition not found after update');
      return result;
    });
  }

  async remove(id: number): Promise<number> {
    if (!this.model.sequelize) throw new Error('Sequelize not initialized');

    await this.model.sequelize.transaction(async (tran) => {
      const deletedRows = await this.model.destroy({
        where: { idWheelSchemaPosition: id },
        transaction: tran
      });

      if (!deletedRows) throw new Error('Entry not found for deletion');
    });

    return id;
  }
}
  */