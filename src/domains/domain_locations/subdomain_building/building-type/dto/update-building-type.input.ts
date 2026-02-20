import { CreateBuildingTypeInput } from './create-building-type.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateBuildingTypeInput extends PartialType(CreateBuildingTypeInput) {}
