import { Module } from '@nestjs/common';
import { EquipmentModelService } from './equipment-model.service';
import { EquipmentModelResolver } from './equipment-model.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { EquipmentModel } from './entities/equipment-model.entity';
import { EquipmentModule } from '../equipment/equipment.module';
import { EquipmentModelDataLoader } from './equipment-model.loader';

@Module({
  imports:[
    SequelizeModule.forFeature([EquipmentModel]),
    EquipmentModule
  ],
  providers: [EquipmentModelResolver, EquipmentModelService, EquipmentModelDataLoader],
  exports: [EquipmentModelService, EquipmentModelDataLoader]
})
export class EquipmentModelModule {}
