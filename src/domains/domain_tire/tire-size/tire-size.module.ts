import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TireSize } from './entity/tire-size.model';
import { TireSizeResolver } from './tire-size.resolver';
import { TireSizeService } from './tire-size.service';
import { TireModelModule } from '../tire-model/tire-model.module';

@Module({
    imports:[
        SequelizeModule.forFeature([TireSize]),
        TireModelModule
    ],
    providers:[
        TireSizeResolver, TireSizeService
    ]
})
export class TireSizeModule {}
