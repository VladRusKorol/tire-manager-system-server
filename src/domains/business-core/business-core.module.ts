import { Module } from '@nestjs/common';
import { TireStatusTransModule } from '../domain_process/tire-status-trans/tire-status-trans.module';
import { TireModule } from '../domain_tire/tire/tire.module';
import { LocationModule } from '../domain_locations/location/location.module';
import { BusinessCoreService } from './business-core.service';
import { BusinessCoreResolver } from './business-core.resolver';

@Module({
    imports:[
        TireStatusTransModule,
        LocationModule,
        TireModule
    ],
    providers:[
        BusinessCoreService,
        BusinessCoreResolver
    ]
})
export class BusinessCoreModule {}
