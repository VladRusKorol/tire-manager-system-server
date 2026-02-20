import { Module } from '@nestjs/common';
import { BuildingTypeService } from './building-type.service';
import { BuildingTypeResolver } from './building-type.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { BuildingType } from './entities/building-type.entity';
import { BuildingModule } from '../building/building.module';

@Module({
  imports:[
    SequelizeModule.forFeature([BuildingType]),
    BuildingModule
  ],
  providers: [BuildingTypeResolver, BuildingTypeService],
})
export class BuildingTypeModule {}
