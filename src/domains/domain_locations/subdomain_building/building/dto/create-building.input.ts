import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

@InputType()
export class CreateBuildingInput {
  @Field({nullable: false})
  @IsString()
  @IsNotEmpty()
  name: string;


  @Field(()=> Int, {nullable: false})
  @IsNumber()
  @IsNotEmpty()
  idBuildingType: number;
}
