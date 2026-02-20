import { Injectable } from '@nestjs/common';
import { CreateStatusInput } from './dto/create-status.input';
import { UpdateStatusInput } from './dto/update-status.input';
import { InjectModel } from '@nestjs/sequelize';
import { Status } from './entities/status.entity';
import { extend } from '@nestjs/graphql';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { Includeable } from 'sequelize';

@Injectable()
export class StatusService extends BaseSequelizeService<Status, CreateStatusInput, UpdateStatusInput> {
  protected defaultInclude: Includeable | Includeable[]= [];
  protected primaryKey: string = 'idStatus';
  constructor(@InjectModel(Status) model: typeof Status){super(model)}
}


/*
{

  constructor(
    @InjectModel(Status) private readonly amodel: typeof Status
  ){}

  async findAll(): Promise<Status[]> {
    return await this.amodel.findAll();
  }

  async findOne(id: number): Promise<Status | null> {
    return await this.amodel.findByPk(id);
  }

  async create(createStatusInput: CreateStatusInput):  Promise<Status> {
    if (!this.amodel.sequelize) throw new Error('Sequelize not initialized');
    return await this.amodel.sequelize.transaction( async (tran) => {
      return await this.amodel.create(
        {...createStatusInput}, {transaction: tran}
      );
    });
  }

  async update(id: number, updateStatusInput: UpdateStatusInput):  Promise<Status> {
    if (!this.amodel.sequelize) throw new Error('Sequelize not initialized');
    return await this.amodel.sequelize.transaction( async (tran) => {
      await this.amodel.update({...updateStatusInput}, {
        where: {
          idStatus: id
        },
        transaction: tran
      });
      const result = await this.amodel.findByPk(id, {transaction: tran})
      if(!result) throw new Error('Status not found after update');
      return result
    });
  }

  async remove(id: number): Promise<number> {
    if (!this.amodel.sequelize) throw new Error('Sequelize not initialized');
    return await this.amodel.sequelize.transaction( async (tran) => {
      const deletedRows = await this.amodel.destroy({
        where: {
          idStatus: id
        },
        transaction: tran
      })

      if (!deletedRows) throw new Error('Entry not found for deletion');
      return id; 
    })
  }
}
*/