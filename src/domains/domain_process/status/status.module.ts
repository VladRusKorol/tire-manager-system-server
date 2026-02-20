import { Module } from '@nestjs/common';
import { StatusService } from './status.service';
import { StatusResolver } from './status.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { Status } from './entities/status.entity';
import { TireStatusTransModule } from '../tire-status-trans/tire-status-trans.module';

@Module({
  imports:[
    SequelizeModule.forFeature([Status]),
    TireStatusTransModule
  ],
  providers: [StatusResolver, StatusService],
})
export class StatusModule {}
