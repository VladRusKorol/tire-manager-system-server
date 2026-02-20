import { applyDecorators } from "@nestjs/common";
import { MixOptions } from "../types/MixOptions";
import { TStringFieldOptions } from "../types/TStringFieldOptions";
import { Field } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function StringField(options: MixOptions<TStringFieldOptions> = {}){
    /* деструктурируем объект */
    const {
        graphql: graphqlOptions = {},
        allowNull = false,
        unique = false,
        length,
        ...columnOptions
    } = options;
    return applyDecorators(
        Field(() => String, {
            nullable: graphqlOptions.nullable ?? allowNull,
            description: graphqlOptions.description,
            ...graphqlOptions,
        }) as PropertyDecorator,
        Column({
            type: length ? DataType.STRING(length) : DataType.STRING,
            allowNull,
            unique,
            ...columnOptions,
        }) as PropertyDecorator,
    );
}