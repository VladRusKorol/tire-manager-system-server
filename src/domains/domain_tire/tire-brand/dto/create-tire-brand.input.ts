import { InputType, Field } from '@nestjs/graphql';
import { Length } from 'class-validator';

@InputType()
export class CreateTireBrandInput {
  @Field()
  @Length(5)
  name: string;

  @Field({ nullable: true })
  comment?: string;
}