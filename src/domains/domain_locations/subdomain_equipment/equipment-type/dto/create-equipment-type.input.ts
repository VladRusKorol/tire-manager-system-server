import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateEquipmentTypeInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  name: string;
}
