import { Module } from '@nestjs/common';
import { LocationTypeService } from './location-type.service';
import { LocationTypeResolver } from './location-type.resolver';
import { Sequelize } from 'sequelize';
import { SequelizeModule } from '@nestjs/sequelize';
import { LocationType } from './entities/location-type.entity';
import { LocationModule } from '../location/location.module';

@Module({
  imports:[
    SequelizeModule.forFeature([LocationType]),
    LocationModule
  ],
  providers: [LocationTypeResolver, LocationTypeService],
})
export class LocationTypeModule {} 
