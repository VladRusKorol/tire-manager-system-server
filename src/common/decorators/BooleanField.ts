import { applyDecorators } from "@nestjs/common";
import { MixOptions } from "../types/MixOptions";
import { TBaseSequelizeColumnOptions } from "../types/TBaseSequelizeColumnOptions";
import { Field } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function BooleanField(options: MixOptions<TBaseSequelizeColumnOptions> = {}) {
  const {
    graphql: graphqlOptions = {},
    allowNull = false,
    defaultValue = false,
    ...columnOptions
  } = options;

  return applyDecorators(
    Field(() => Boolean, {
      nullable: graphqlOptions.nullable ?? allowNull,
      description: graphqlOptions.description,
      defaultValue,
      ...graphqlOptions,
    }) as PropertyDecorator,
    Column({
      type: DataType.BOOLEAN,
      allowNull,
      defaultValue,
      ...columnOptions,
    }) as PropertyDecorator
  );
}