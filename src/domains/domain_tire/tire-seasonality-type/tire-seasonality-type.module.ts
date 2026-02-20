import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TireSeasonalityTypeService } from './tire-seasonality-type.service';
import { TireSeasonalityTypeResolver } from './tire-seasonality-type.resolver';
import { TireSeasonalityType } from './entity/tire-seasonality-type.model';
import { TireModelModule } from '../tire-model/tire-model.module';

@Module({
    imports:[
        SequelizeModule.forFeature([TireSeasonalityType]),
        TireModelModule
    ],
    providers:[
        TireSeasonalityTypeService,
        TireSeasonalityTypeResolver
    ]
})
export class TireSeasonalityTypeModule {}
