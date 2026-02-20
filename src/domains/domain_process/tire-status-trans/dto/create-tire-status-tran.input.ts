import { InputType, Int, Field } from '@nestjs/graphql';
import { Min, IsOptional, IsString } from 'class-validator';

@InputType()
export class CreateTireStatusTranInput {
  @Field(() => Int)
  idLocation: number;

  @Field(() => Int)
  idStatus: number;

  @Field(() => Int)
  idTire: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  idTirePosition?: number;

  @Field(() => Int)
  idProcessEvent: number;

  @Field(() => Date)
  startTimestamp: Date;

  @Field(() => Date)
  startDate: Date;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  comment?: string;

  @Field(() => Int)
  @Min(0)
  startMiliage: number;

  @Field(() => Int)
  @Min(0)
  idTireStatusTransPrev?: number;
}
