import { CreateWheelSchemaPositionInput } from './create-wheel-schema-position.input';
import { InputType, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateWheelSchemaPositionInput extends PartialType(CreateWheelSchemaPositionInput) {}
