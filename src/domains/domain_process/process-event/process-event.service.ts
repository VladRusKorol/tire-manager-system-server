import { Injectable } from '@nestjs/common';
import { CreateProcessEventInput } from './dto/create-process-event.input';
import { UpdateProcessEventInput } from './dto/update-process-event.input';
import { InjectModel } from '@nestjs/sequelize';
import { ProcessEvent } from './entities/process-event.entity';
import { Includeable, Sequelize } from 'sequelize';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';

@Injectable()
export class ProcessEventService extends BaseSequelizeService<ProcessEvent, CreateProcessEventInput, UpdateProcessEventInput>{
  protected defaultInclude: Includeable | Includeable[] =[];
  protected primaryKey: string = 'idProcessEvent';
  constructor(@InjectModel(ProcessEvent) model: typeof ProcessEvent){super(model)}
}




/*{

  private sequelize: Sequelize;

  constructor(
    @InjectModel(ProcessEvent) private readonly amodel: typeof ProcessEvent
  ){
    if (!this.amodel.sequelize) {
      throw new Error('Sequelize instance is not initialized');
    }
    this.sequelize = this.amodel.sequelize;
  }

  async findAll(): Promise<ProcessEvent[]> {
    return await this.amodel.findAll();
  }

  async findOne(id: number): Promise<ProcessEvent|null> {
    return await this.amodel.findByPk(id);
  }

  async create(createProcessEventInput: CreateProcessEventInput): Promise<ProcessEvent> {
    console.log(createProcessEventInput)
    return await this.sequelize.transaction( async (tran) => {
      return await this.amodel.create(
        {...createProcessEventInput}, {transaction: tran}
      );
    });
  }

  async update(id: number, updateProcessEventInput: UpdateProcessEventInput): Promise<ProcessEvent> {
    return await this.sequelize.transaction( async (tran) => {
      await this.amodel.update({...updateProcessEventInput}, {
        where: {
          idProcessEvent: id
        },
        transaction: tran
      });
      const result = await this.amodel.findByPk(id, {transaction: tran})
      if(!result) throw new Error('ProcessEvent not found after update');
      return result
    });
  }

  async remove(id: number): Promise<number> {
    return await this.sequelize.transaction( async (tran) => {
      const deletedRows = await this.amodel.destroy({
        where: {
          idProcessEvent: id
        },
        transaction: tran
      })

      if (!deletedRows) throw new Error('Entry not found for deletion');
      return id; 
    })
  }
}
*/