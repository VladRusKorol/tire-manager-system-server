import { applyDecorators } from "@nestjs/common";
import { MixOptions } from "../types/MixOptions";
import { TNumberFieldOptions } from "../types/TNumberFieldOptions";
import { Field, Int } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function NumberField(options: MixOptions<TNumberFieldOptions> = {}) {
  const {
    graphql: graphqlOptions = {},
    allowNull = false,
    unique = false,
    defaultValue,
    ...columnOptions
  } = options;

  return applyDecorators(
    Field(() => Int, {
      nullable: graphqlOptions.nullable ?? allowNull,
      description: graphqlOptions.description,
      ...graphqlOptions,
    }) as PropertyDecorator,
    Column({
        type: DataType.INTEGER,
        allowNull: allowNull,
        unique: unique,
        defaultValue: defaultValue,
        ...columnOptions
    }) as PropertyDecorator
  );
}