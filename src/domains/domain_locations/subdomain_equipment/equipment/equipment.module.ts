import { Module } from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { EquipmentResolver } from './equipment.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { Equipment } from './entities/equipment.entity';
import { EquipmentDataLoader } from './equipment.loader';
import { LocationModule } from '../../location/location.module';

@Module({
  imports:[
    SequelizeModule.forFeature([Equipment]),
    LocationModule
  ],
  providers: [EquipmentResolver, EquipmentService, EquipmentDataLoader],
  exports: [EquipmentService, EquipmentDataLoader]
})
export class EquipmentModule {}
