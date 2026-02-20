import { Module } from '@nestjs/common';
import { WheelSchemaService } from './wheel-schema.service';
import { WheelSchemaResolver } from './wheel-schema.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { WheelSchema } from './entities/wheel-schema.entity';
import { EquipmentModelModule } from '../equipment-model/equipment-model.module';
import { WheelSchemaPositionModule } from 'src/domains/domain_position/wheel-schema-position/wheel-schema-position.module';

@Module({
  imports:[
    SequelizeModule.forFeature([WheelSchema]),
    EquipmentModelModule,
    WheelSchemaPositionModule
  ],
  providers: [WheelSchemaResolver, WheelSchemaService],
})
export class WheelSchemaModule {}