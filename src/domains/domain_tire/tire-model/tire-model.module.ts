import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TireModel } from './entity/tire-model.model';
import { TireModelService } from './tire-model.service';
import { TireModelResolver } from './tire-model.resolver';
import { TireModelDataLoader } from './tire-model.loader';
import { TireModule } from '../tire/tire.module';

@Module({
    imports:[
        SequelizeModule.forFeature([TireModel]),
        TireModule
    ],
    providers:[
        TireModelService,
        TireModelResolver,
        TireModelDataLoader
    ],
    exports:[TireModelService, TireModelDataLoader]
})
export class TireModelModule {}
