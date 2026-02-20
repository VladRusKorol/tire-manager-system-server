import { Module } from '@nestjs/common';
import { TirePositionService } from './tire-position.service';
import { TirePositionResolver } from './tire-position.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { TirePosition } from './entities/tire-position.entity';
import { WheelSchemaPositionModule } from '../wheel-schema-position/wheel-schema-position.module';

@Module({
  imports:[
    SequelizeModule.forFeature([TirePosition]),
    WheelSchemaPositionModule
  ],
  providers: [TirePositionResolver, TirePositionService],
})
export class TirePositionModule {}
