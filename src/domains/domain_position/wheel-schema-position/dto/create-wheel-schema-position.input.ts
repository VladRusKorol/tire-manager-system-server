import { InputType, Int, Field } from '@nestjs/graphql';
import { IS_NEGATIVE, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

@InputType()
export class CreateWheelSchemaPositionInput {
  @Field(() => Int)
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  idWheelSchema: number;
  
  @Field(() => Int)
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  idTirePosition: number
}
