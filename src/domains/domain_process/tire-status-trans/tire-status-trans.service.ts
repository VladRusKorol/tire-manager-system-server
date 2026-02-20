import { Injectable } from '@nestjs/common';
import { CreateTireStatusTranInput } from './dto/create-tire-status-tran.input';
import { UpdateTireStatusTranInput } from './dto/update-tire-status-tran.input';
import { BaseSequelizeService } from 'src/common/classes/BaseSequelizeSevice';
import { TireStatusTrans } from './entities/tire-status-tran.entity';
import { col, fn, Includeable, Op } from 'sequelize';
import { Location } from 'src/domains/domain_locations/location/entities/location.entity';
import { ProcessEvent } from '../process-event/entities/process-event.entity';
import { Status } from '../status/entities/status.entity';
import { Tire } from 'src/domains/domain_tire/tire/entities/tire.entity';
import { TirePosition } from 'src/domains/domain_position/tire-position/entities/tire-position.entity';
import { InjectModel } from '@nestjs/sequelize';
import { ITireStatusTrans } from './entities/tire-status-tran.entity.interface';
import { TireModel } from 'src/domains/domain_tire/tire-model/entity/tire-model.model';
import { TireBrand } from 'src/domains/domain_tire/tire-brand/entity/tire-brand.model';

@Injectable()
export class TireStatusTransService extends BaseSequelizeService<TireStatusTrans, CreateTireStatusTranInput, UpdateTireStatusTranInput>{
  protected defaultInclude: Includeable | Includeable[] = [
    {model: Location},
    {model: ProcessEvent},   
    {model: Status},   
    {
      model: Tire,  
      include: [{ 
        model: TireModel,
        include: [{model: TireBrand}]
      }]
    },
    {model: TirePosition},
  ];
  protected primaryKey: string = 'idTireStatusTrans';
  constructor(@InjectModel(TireStatusTrans) model: typeof TireStatusTrans) {super(model)}

  async existProcessEventInTireStatusTrans(idents:number[]): Promise<{idProcessEvent: number; cnt: number}[]>{
    return await this.model.findAll({
      ...this.defaultOtherFindOptions,
      attributes: [
        'idProcessEvent',
        [fn('COUNT', col('id_tire_status_trans')), 'cnt']
      ],
      where: {
        idProcessEvent: {
          [Op.in]: idents
        }
      },
      group: 'idProcessEvent',
      raw: true
    }) as unknown as {idProcessEvent: number; cnt: number}[]
  }

  async existStatusInTireStatusTrans(idents:number[]): Promise<{idStatus: number; cnt: number}[]>{
    return await this.model.findAll({
      ...this.defaultOtherFindOptions,
      attributes: [
        'idStatus',
        [fn('COUNT', col('id_tire_status_trans')), 'cnt']
      ],
      where: {
        idProcessEvent: {
          [Op.in]: idents
        }
      },
      group: 'idStatus',
      raw: true
    }) as unknown as {idStatus: number; cnt: number}[]
  }

  async activeStatusesByLocations(idents: number[]): Promise<ITireStatusTrans[]>{
     return await this.model.findAll({
      ...this.defaultOtherFindOptions,
      include: this.defaultInclude,
      where: {
        [Op.and]: [
          { idLocation: { [Op.in]: idents } },
          { endTimestamp: { [Op.is]: null} }
        ]
      }
    });
  }

  async findAllByIdTire(ident: number){
      return await this.model.findAll({
      ...this.defaultOtherFindOptions,
      include: this.defaultInclude,
      where: {
        idTire: {
          [Op.eq]: ident
        }
      }
    });
  }

  async findTireStatusTransByMatch(idTireStatusTrans: number, idTire: number):Promise<ITireStatusTrans> {
    console.log(idTireStatusTrans)
    console.log(idTire)
    const request = await this.model.findOne({
      ...this.defaultOtherFindOptions,
      where: {
        [Op.and]: {
          idTireStatusTrans: {
            [Op.eq]: idTireStatusTrans
          },
          idTire: {
            [Op.eq]: idTire
          },
          endTimestamp: {
            [Op.is]: null
          }
        }
      }
    });
    if(!request){
      throw new Error("Сочетание ID записи транзакции статуса и ID автошины не обнаружено");
    }
    return request
  }

}