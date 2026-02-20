import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TireBrandModule } from './domains/domain_tire/tire-brand/tire-brand.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { TireSeasonalityTypeModule } from './domains/domain_tire/tire-seasonality-type/tire-seasonality-type.module';
import { TireCarcasTypeModule } from './domains/domain_tire/tire-carcas-type/tire-carcas-type.module';
import { TireSizeModule } from './domains/domain_tire/tire-size/tire-size.module';
import { TireModelModule } from './domains/domain_tire/tire-model/tire-model.module';
import { LocationTypeModule } from './domains/domain_locations/location-type/location-type.module';
import { LocationModule } from './domains/domain_locations/location/location.module';
import { BuildingTypeModule } from './domains/domain_locations/subdomain_building/building-type/building-type.module';
import { BuildingModule } from './domains/domain_locations/subdomain_building/building/building.module';
import { EquipmentTypeModule } from './domains/domain_locations/subdomain_equipment/equipment-type/equipment-type.module';
import { WheelSchemaModule } from './domains/domain_locations/subdomain_equipment/wheel-schema/wheel-schema.module';
import { EquipmentModelModule } from './domains/domain_locations/subdomain_equipment/equipment-model/equipment-model.module';
import { EquipmentModule } from './domains/domain_locations/subdomain_equipment/equipment/equipment.module';
import { TirePositionModule } from './domains/domain_position/tire-position/tire-position.module';
import { WheelSchemaPositionModule } from './domains/domain_position/wheel-schema-position/wheel-schema-position.module';
import { StatusModule } from './domains/domain_process/status/status.module';
import { TireModule } from './domains/domain_tire/tire/tire.module';
import { ProcessEventModule } from './domains/domain_process/process-event/process-event.module';
import { TireStatusTransModule } from './domains/domain_process/tire-status-trans/tire-status-trans.module';
import { BusinessCoreModule } from './domains/business-core/business-core.module';

require('dotenv').config();


@Module({
  imports: [

    ConfigModule.forRoot(),

    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (env: ConfigService) => ({
        dialect:  env.get('DB_DIALECT'),
        host:     env.get('DB_HOST'), 
        port:     env.get('DB_PORT'),
        username: env.get('DB_USERNAME'),
        password: env.get('DB_PASSWORD'),
        database: env.get('DATABASE'),
        synchronize: false,
        autoLoadModels: true,
        models:[],
        logging: true
      })
    }),

    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      context: ({ req }) => ({ req }), // контекст должен пробрасывать запрос
      playground: false,
      autoSchemaFile: true,
      sortSchema: true,
      /* Introspection (Интроспекция) 
      Это возможность клиента (например, Apollo Sandbox, Postman или Altair) спросить у сервера: «А какие типы данных, запросы и мутации у тебя вообще есть?».
      Как работает: Клиент отправляет специальный запрос к служебным полям __schema и __type.
      Размер: Ответ интроспекции содержит описание всей вашей схемы. Если у вас тысячи типов и полей, этот файл может весить 2–5 МБ, но он запрашивается один раз при открытии песочницы или генерации кода, а не при каждом бизнес-запросе.
      Безопасность: В продакшене интроспекцию обычно отключают (introspection: false), чтобы злоумышленники не могли легко скачать всю структуру вашей базы данных и API.
      */
      introspection: true, 
      debug: false, // Включение отладочной информации
       subscriptions: {
        'graphql-ws': false, // Включение поддержки подписок через WebSockets
      },
      plugins:[ApolloServerPluginLandingPageLocalDefault()],
      buildSchemaOptions: {
        dateScalarMode: "isoDate"
      }
    }),
    
    TireBrandModule, 
    TireSeasonalityTypeModule, 
    TireCarcasTypeModule, 
    TireSizeModule, 
    TireModelModule, 
    LocationTypeModule, 
    LocationModule, 
    BuildingTypeModule, 
    BuildingModule, 
    EquipmentTypeModule, 
    WheelSchemaModule, 
    EquipmentModelModule, 
    EquipmentModule,
    LocationModule,
    TirePositionModule,
    WheelSchemaPositionModule,
    StatusModule,
    TireModule,
    ProcessEventModule,
    TireStatusTransModule,
    BusinessCoreModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [SequelizeModule],
})
export class AppModule {}
