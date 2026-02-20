import { CreateTireInput } from './create-tire.input';
import { InputType, Field, Int, PartialType, OmitType } from '@nestjs/graphql';
import { IsOptional, IsNumber, IsDate, Min } from 'class-validator';

@InputType()
export class UpdateTireInput extends PartialType(
  OmitType(CreateTireInput, [
    'currentMiliage',     // Управляется CoreModule через события наработки
    'entrySystemMiliage', // Историческая константа (не подлежит правке)
    'isActive'            // Управляется CoreModule через процесс списания
  ] as const),
) {}