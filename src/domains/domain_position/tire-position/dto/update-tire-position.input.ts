import { CreateTirePositionInput } from './create-tire-position.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateTirePositionInput extends PartialType(CreateTirePositionInput) {}
