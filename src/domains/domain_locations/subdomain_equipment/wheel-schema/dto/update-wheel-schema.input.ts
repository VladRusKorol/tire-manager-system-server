import { CreateWheelSchemaInput } from './create-wheel-schema.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateWheelSchemaInput extends PartialType(CreateWheelSchemaInput) {}
