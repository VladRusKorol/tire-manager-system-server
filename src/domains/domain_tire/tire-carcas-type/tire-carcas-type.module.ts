import { Module } from '@nestjs/common';
import { Model } from 'sequelize-typescript';
import { ITireCarcasType } from './entity/tire-carcas-type.model.interface';
import { TireCarcasType } from './entity/tire-carcas-type.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { TireCarcasTypeService } from './tire-carcas-type.service';
import { TireCarcasTypeResolver } from './tire-carcas-type.resolver';
import { TireModelModule } from '../tire-model/tire-model.module';

@Module({
    imports:[
        SequelizeModule.forFeature([TireCarcasType]),
        TireModelModule
    ],
    providers:[
        TireCarcasTypeService,
        TireCarcasTypeResolver
    ]
})
export class TireCarcasTypeModule {}
