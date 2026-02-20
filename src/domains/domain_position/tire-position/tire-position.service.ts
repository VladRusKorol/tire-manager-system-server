import { Injectable } from '@nestjs/common';
import { CreateTirePositionInput } from './dto/create-tire-position.input';
import { UpdateTirePositionInput } from './dto/update-tire-position.input';
import { TirePosition } from './entities/tire-position.entity';
import { InjectModel } from '@nestjs/sequelize';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable } from 'sequelize';

@Injectable()
export class TirePositionService extends BaseSequelizeService<TirePosition, CreateTirePositionInput, UpdateTirePositionInput> {
  protected defaultInclude: Includeable | Includeable[];
  protected primaryKey: string = "idTirePosition";
  constructor(@InjectModel(TirePosition) model: typeof TirePosition){super(model)}
}


/*
{

  constructor(
    @InjectModel(TirePosition) private readonly model: typeof TirePosition
  ){}

  async findAll(): Promise<TirePosition[]> {
    return await this.model.findAll();
  }

  async findOne(id: number): Promise<TirePosition| null> {
    return await this.model.findByPk(id);
  }

  async create(createTirePositionInput: CreateTirePositionInput): Promise<TirePosition> {
    if(!this.model.sequelize) throw new Error('ошибка запроса объекта класса Sequelize');
    return await this.model.sequelize.transaction( async (tran) => {
      const newTirePos: TirePosition = await this.model.create({
        ...createTirePositionInput
      },{
        transaction: tran 
      });
      return await this.model.findByPk(newTirePos.idTirePosition, { transaction: tran}) as TirePosition;
    })
  }

  async update(id: number, updateTirePositionInput: UpdateTirePositionInput): Promise<TirePosition> {
    if(!this.model.sequelize) throw new Error('ошибка запроса объекта класса Sequelize');
    return await this.model.sequelize.transaction( async (tran) => {
      await this.model.update({
        ...updateTirePositionInput
      },{
        where: {
          idTirePosition: id
        },
        transaction: tran
      });

      const result = await this.model.findByPk(id, { transaction: tran}) as TirePosition;
      if(!result) throw new Error('не удалось обновить запись');
      return result;
    })
  }

  async remove(id: number): Promise<number> {
    if(!this.model.sequelize) throw new Error('ошибка запроса объекта класса Sequelize');
    return await this.model.sequelize.transaction( async (tran) => {
      const deletedRows = await this.model.destroy({
        where: { idTirePosition: id },
        transaction: tran
      });
      if(!deletedRows) throw new Error('запись для удаления не найдена');
      return id;
    });
  }
}
*/