import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

@InputType()
export class CreateEquipmentInput {
  @Field({ nullable: false })
  @IsString()
  @IsNotEmpty()
  name: string;
  
  @Field(()=>Int,{nullable: false })
  @IsNotEmpty()
  @IsNumber()
  idEquipmentType: number

  @Field(()=>Int,{nullable: false })
  @IsNotEmpty()
  @IsNumber()
  idEquipmentModel: number
}
