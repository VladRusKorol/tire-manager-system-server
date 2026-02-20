import { Module } from '@nestjs/common';
import { TireBrandResolver } from './tire-brand.resolver';
import { TireBrandService } from './tire-brand.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { TireBrand } from './entity/tire-brand.model';
import { Sequelize } from "sequelize";
import { TireModelModule } from '../tire-model/tire-model.module';

@Module({
    imports:[
        SequelizeModule.forFeature([TireBrand]),
        TireModelModule
    ],
    providers: [
        TireBrandService, 
        TireBrandResolver
    ],
})
export class TireBrandModule {}
