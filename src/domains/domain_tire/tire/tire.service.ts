import { Injectable } from '@nestjs/common';
import { CreateTireInput } from './dto/create-tire.input';
import { UpdateTireInput } from './dto/update-tire.input';
import { InjectModel } from '@nestjs/sequelize';
import { Tire } from './entities/tire.entity';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable, Op } from 'sequelize';
import { TireModel } from '../tire-model/entity/tire-model.model';
import { TireBrand } from '../tire-brand/entity/tire-brand.model';
import { TireSeasonalityType } from '../tire-seasonality-type/entity/tire-seasonality-type.model';
import { TireSize } from '../tire-size/entity/tire-size.model';
import { TireCarcasType } from '../tire-carcas-type/entity/tire-carcas-type.model';

@Injectable()
export class TireService extends BaseSequelizeService<Tire, CreateTireInput, UpdateTireInput>{
  protected defaultInclude: Includeable | Includeable[] = [
    {model: TireModel, include:[
      {model: TireBrand}, 
      {model: TireSeasonalityType}, 
      {model: TireSize}, 
      {model: TireCarcasType}
    ]}
  ];
  protected primaryKey: string = "idTire";

  constructor(@InjectModel(Tire) model: typeof Tire) {super(model)}

  async batchTiresByModels(idents: number[]){
    return await this.model.findAll({
      include: this.defaultInclude,
      ...this.defaultOtherFindOptions,
      where: {
        idTireModel: {
          [Op.in]: idents
        }
      }
    })
  }

}
/*
export class TireService {
  constructor(
    @InjectModel(Tire) private readonly model: typeof Tire,
  ) {}

  async findAll(): Promise<Tire[]> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<Tire | null> {
    return await this.model.findByPk(id);
  }

  async create(createTireInput: CreateTireInput): Promise<Tire> {
    if (!this.model.sequelize) throw new Error('Sequelize not initialized');
    return await this.model.sequelize.transaction(async (tran) => {
      const newTire: Tire = await this.model.create(
        { ...createTireInput  }, 
        { transaction: tran }
      );

      // Перезапрос через findByPk подтянет DefaultScope (например, TireModel)
      const result = await this.model.findByPk(newTire.idTire, { transaction: tran });
      return result!;
    });
  }

  async update(id: number, updateTireInput: UpdateTireInput): Promise<Tire> {
    if (!this.model.sequelize) throw new Error('Sequelize not initialized');

    return await this.model.sequelize.transaction(async (tran) => {
      await this.model.update(
        { ...updateTireInput }, 
        {
          where: { idTire: id },
          transaction: tran,
        },
      );

      const result = await this.model.findByPk(id, { transaction: tran });
      if (!result) throw new Error('Tire not found after update');
      return result;
    });
  }

  async remove(id: number): Promise<number> {
    if (!this.model.sequelize) throw new Error('Sequelize not initialized');

    return await this.model.sequelize.transaction(async (tran) => {
      const deletedRows = await this.model.destroy({
        where: { idTire: id },
        transaction: tran,
      });

      if (!deletedRows) throw new Error('Tire not found for deletion');
      return id;
    });
  }
}
*/