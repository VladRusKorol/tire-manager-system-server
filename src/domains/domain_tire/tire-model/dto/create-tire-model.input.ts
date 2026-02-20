import { Field, InputType, Int } from "@nestjs/graphql";
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from "class-validator";

@InputType()
export class CreateTireModelInput {
    @Field(() => String)
    @IsString({ message: 'Название модели должно быть строкой' })
    @IsNotEmpty({ message: 'Название модели не может быть пустым' })
    @MaxLength(100, { message: 'Название модели слишком длинное' })
    name: string;

    @Field(() => Int)
    @IsInt({ message: 'ID бренда должен быть целым числом' })
    @Min(1, { message: 'Некорректный ID бренда' })
    idTireBrand: number;

    @Field(() => Int, { nullable: true })
    @IsOptional()
    @IsInt()
    @Min(0, { message: 'Нормативный пробег не может быть отрицательным' })
    normalMiliage?: number;

    @Field(() => Int, { nullable: true })
    @IsOptional()
    @IsInt()
    @Min(0, { message: 'Минимальный пробег не может быть отрицательным' })
    minimalMiliage?: number;

    @Field(() => Int)
    @IsInt()
    @Min(1, { message: 'Некорректный ID сезонности' })
    idTireSeasonalityType: number;

    @Field(() => Int)
    @IsInt()
    @Min(1, { message: 'Некорректный ID размера' })
    idTireSize: number;

    @Field(() => Int)
    @IsInt()
    @Min(1, { message: 'Некорректный ID типа каркаса' })
    idTireCarcasType: number;

    @Field(() => Int, { nullable: true })
    @IsOptional()
    @IsInt()
    @Min(0, { message: 'Глубина протектора не может быть отрицательной' })
    protectorDepth?: number;
}