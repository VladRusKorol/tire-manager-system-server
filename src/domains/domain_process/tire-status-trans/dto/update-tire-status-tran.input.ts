import { InputType, Field, Int, PartialType } from '@nestjs/graphql';
import { CreateTireStatusTranInput } from './create-tire-status-tran.input';
import { IsOptional, Min } from 'class-validator';

@InputType()
export class UpdateTireStatusTranInput extends PartialType(CreateTireStatusTranInput) {

  @Field(() => Date, { nullable: true })
  @IsOptional()
  endTimestamp?: Date;

  @Field(() => Date, { nullable: true })
  @IsOptional()
  endDate?: Date;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @Min(0)
  endMiliage?: number;

  // Поле durationMiliage обычно НЕ добавляется во входные данные (Input),
  // так как ваш BusinessCoreService должен рассчитывать его самостоятельно
  // на основе (endMiliage - startMiliage) перед сохранением в БД.
}