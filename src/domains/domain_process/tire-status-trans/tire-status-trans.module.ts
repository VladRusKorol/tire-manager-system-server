import { Module } from '@nestjs/common';
import { TireStatusTransService } from './tire-status-trans.service';
import { TireStatusTransResolver } from './tire-status-trans.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { TireStatusTrans } from './entities/tire-status-tran.entity';
import { TireStatusTransDataLoader } from './tire-status-trans.loader';

@Module({
  imports:[SequelizeModule.forFeature([TireStatusTrans])],
  exports:[TireStatusTransService, TireStatusTransDataLoader],
  providers: [TireStatusTransResolver, TireStatusTransService, TireStatusTransDataLoader],
})
export class TireStatusTransModule {}
