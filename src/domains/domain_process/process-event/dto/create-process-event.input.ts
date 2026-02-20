import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateProcessEventInput {
  @Field({ nullable:false })
  @IsString()
  @IsNotEmpty()
  processEventName: string;
}
