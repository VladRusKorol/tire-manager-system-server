import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

@InputType()
export class CreateTirePositionInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  name: string

  @Field(()=> Int)
  @IsNumber()
  @IsNotEmpty()
  sortIndex: number
}
