import { Column, DataType } from "sequelize-typescript";
import { MixOptions } from "../types/MixOptions";
import { TBaseSequelizeColumnOptions } from "../types/TBaseSequelizeColumnOptions";
import { applyDecorators } from "@nestjs/common";
import { Field } from "@nestjs/graphql";

export function DateTimeField(options:  MixOptions<TBaseSequelizeColumnOptions> = {}) {
  const {
    graphql: graphqlOptions = {},
    allowNull = true,
    defaultValue = DataType.NOW,
    ...columnOptions
  } = options;

  return applyDecorators(
    Field(() => Date, {
      nullable: graphqlOptions.nullable ?? allowNull,
      description: graphqlOptions.description,
      ...graphqlOptions,
    }) as PropertyDecorator,
    Column({
      type: DataType.DATE,
      allowNull,
      defaultValue,
      ...columnOptions,
    }) as PropertyDecorator
  );
}