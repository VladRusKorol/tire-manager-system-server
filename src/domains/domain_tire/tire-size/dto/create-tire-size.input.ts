// dto/create-tire-size.input.ts
import { Field, Float, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

@InputType()
export class CreateTireSizeInput {
    @Field({ description: 'Размер шины который пишется на боку' })
    @IsNotEmpty()
    size: string;

    @Field(() => Float, { nullable: true })
    @IsOptional()
    @IsNumber()
    width?: number;

    @Field(() => Float, { nullable: true })
    @IsOptional()
    @IsNumber()
    profile?: number;

    @Field(() => Float, { nullable: true })
    @IsOptional()
    @IsNumber()
    diametr?: number;

}