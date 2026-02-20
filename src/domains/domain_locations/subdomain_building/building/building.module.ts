import { Module } from '@nestjs/common';
import { BuildingService } from './building.service';
import { BuildingResolver } from './building.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { Building } from './entities/building.entity';
import { BuildingDataLoader } from './building.loader';

@Module({
  imports:[SequelizeModule.forFeature([Building])],
  providers: [BuildingResolver, BuildingService, BuildingDataLoader],
  exports: [BuildingService, BuildingDataLoader]
})
export class BuildingModule {}
