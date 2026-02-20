import { applyDecorators } from "@nestjs/common";
import { MixOptions } from "../types/MixOptions";
import { TNumberFieldOptions } from "../types/TNumberFieldOptions";
import { Field, Float, Int } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function FloatField(options: MixOptions<TNumberFieldOptions> = {}) {
  const {
    graphql: graphqlOptions = {},
    allowNull = false,
    unique = false,
    defaultValue,
    ...columnOptions
  } = options;

  return applyDecorators(
    Field(() => Float, {
      nullable: graphqlOptions.nullable ?? allowNull,
      description: graphqlOptions.description,
      ...graphqlOptions,
    }) as PropertyDecorator,
    Column({
        type: DataType.FLOAT,
        allowNull: allowNull,
        unique: unique,
        defaultValue: defaultValue,
        ...columnOptions
    }) as PropertyDecorator
  );
}