import { Module } from '@nestjs/common';
import { ProcessEventService } from './process-event.service';
import { ProcessEventResolver } from './process-event.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProcessEvent } from './entities/process-event.entity';
import { TireStatusTransModule } from '../tire-status-trans/tire-status-trans.module';

@Module({
  imports:[
    SequelizeModule.forFeature([ProcessEvent]),
    TireStatusTransModule
  ],
  providers: [ProcessEventResolver, ProcessEventService],
})
export class ProcessEventModule {}
