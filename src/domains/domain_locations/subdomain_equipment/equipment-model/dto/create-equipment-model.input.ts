import { InputType, Int, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

@InputType()
export class CreateEquipmentModelInput {
  @Field({nullable: false})
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field(()=> Int, {nullable: false})
  @IsNumber()
  @IsNotEmpty()
  idWheelSchema: number;
}
