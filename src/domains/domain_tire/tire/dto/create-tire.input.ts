import { InputType, Int, Field } from '@nestjs/graphql';
import { IsBoolean, IsDate, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, Min } from 'class-validator';

@InputType()
export class CreateTireInput {
  
  @Field(() => String, { description: 'Серийный номер шины (заводской)' })
  @IsString()
  @IsNotEmpty({ message: 'Серийный номер обязателен для постановки на учет' })
  serialNumber: string;

  @Field(() => Int, { description: 'ID модели шины (бренд, типоразмер, протектор)' })
  @IsInt()
  @IsPositive()
  idTireModel: number;

  @Field(() => Date, { description: 'Дата постановки на учет' })
  @IsDate()
  @IsNotEmpty()
  entrySystemData: Date;

  @Field(() => Int, { description: 'Начальный пробег при вводе в систему' })
  @IsInt()
  @Min(0, { message: 'Пробег не может быть отрицательным' })
  entrySystemMiliage: number;

  @Field(() => Int, { description: 'Текущий пробег (обычно равен начальному при создании)' })
  @IsInt()
  @Min(0)
  currentMiliage: number;

  @Field(() => Boolean, { defaultValue: true, description: 'Статус активности шины' })
  @IsBoolean()
  isActive: boolean;
}
