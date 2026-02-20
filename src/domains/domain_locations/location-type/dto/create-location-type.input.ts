import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateLocationTypeInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  name: string;
}
