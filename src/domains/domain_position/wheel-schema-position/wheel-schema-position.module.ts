import { Module } from '@nestjs/common';
import { WheelSchemaPositionService } from './wheel-schema-position.service';
import { WheelSchemaPositionResolver } from './wheel-schema-position.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { WheelSchemaPosition } from './entities/wheel-schema-position.entity';
import { WheelSchemaPositionDataLoader } from './wheel-schema-position.loader';

@Module({
  imports:[SequelizeModule.forFeature([WheelSchemaPosition])],
  providers: [WheelSchemaPositionResolver, WheelSchemaPositionService, WheelSchemaPositionDataLoader],
  exports:[WheelSchemaPositionService, WheelSchemaPositionDataLoader]
})
export class WheelSchemaPositionModule {}
