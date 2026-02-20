import { CreateEquipmentTypeInput } from './create-equipment-type.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentTypeInput extends PartialType(CreateEquipmentTypeInput) {}
