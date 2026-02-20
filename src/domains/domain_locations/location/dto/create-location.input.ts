import { InputType, Int, Field } from '@nestjs/graphql';
import { IsInt, IsOptional, ValidateIf, IsNotEmpty, IsString, IsEmpty } from 'class-validator';

@InputType()
export class CreateLocationInput {
  @Field({ nullable: false })
  @IsNotEmpty()
  @IsString()
  displayName: string;

  @Field(() => Int, { nullable: false })
  @IsNotEmpty()
  idLocationType: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  // ПРАВИЛО 1: Если оба пустые — ругаемся на idEquipment
  @ValidateIf(o => !o.idEquipment && !o.idBuilding)
  @IsNotEmpty({ message: 'Нужно заполнить либо idEquipment, либо idBuilding' })
  @IsInt()
  idEquipment?: number | null;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  // ПРАВИЛО 2: Если оба заполнены — ругаемся на idBuilding
  @ValidateIf(o => !!o.idEquipment && !!o.idBuilding)
  @IsEmpty({ message: 'Нельзя указывать idBuilding, если уже указан idEquipment' })
  @IsInt()
  idBuilding?: number | null;
}
