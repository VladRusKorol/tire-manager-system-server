import { CreateEquipmentModelInput } from './create-equipment-model.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentModelInput extends PartialType(CreateEquipmentModelInput) {}
