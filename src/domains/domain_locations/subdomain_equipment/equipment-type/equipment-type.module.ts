import { Module } from '@nestjs/common';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentTypeResolver } from './equipment-type.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { EquipmentType } from './entities/equipment-type.entity';
import { EquipmentModule } from '../equipment/equipment.module';
import { Equipment } from '../equipment/entities/equipment.entity';

@Module({
  imports:[
    SequelizeModule.forFeature([Equipment, EquipmentType]),
    EquipmentModule
  ],
  providers: [EquipmentTypeResolver, EquipmentTypeService],
})
export class EquipmentTypeModule {}
