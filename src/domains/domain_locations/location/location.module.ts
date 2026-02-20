import { Module } from '@nestjs/common';
import { LocationService } from './location.service';
import { LocationResolver } from './location.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { Location } from './entities/location.entity'
import { LocationDataLoader } from './location.loader';
import { EquipmentModule } from '../subdomain_equipment/equipment/equipment.module';
import { TireStatusTransModule } from 'src/domains/domain_process/tire-status-trans/tire-status-trans.module';

@Module({
  imports:[
    SequelizeModule.forFeature([Location]),
    TireStatusTransModule
  ],
  providers: [LocationResolver, LocationService, LocationDataLoader],
  exports: [LocationService, LocationDataLoader]
})
export class LocationModule {}
