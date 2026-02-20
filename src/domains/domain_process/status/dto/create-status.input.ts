import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateStatusInput {

  @Field({nullable: false})
  @IsString()
  @IsNotEmpty()
  status: string
  
  @Field({nullable: false})
  @IsString()
  @IsNotEmpty()
  statusColor: string
}
