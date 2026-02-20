import { Module } from '@nestjs/common';
import { TireService } from './tire.service';
import { TireResolver } from './tire.resolver';
import { SequelizeModule } from '@nestjs/sequelize';
import { Tire } from './entities/tire.entity';
import { TireDataLoader } from './tire.loader';

@Module({
  imports:[SequelizeModule.forFeature([Tire])],
  providers: [TireResolver, TireService, TireDataLoader],
  exports:[TireService, TireDataLoader]
})
export class TireModule {}
