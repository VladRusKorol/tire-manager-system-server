import { InputType, PartialType } from '@nestjs/graphql';
import { CreateTireModelInput } from './create-tire-model.input';

@InputType()
export class UpdateTireModelInput extends PartialType(CreateTireModelInput) {}