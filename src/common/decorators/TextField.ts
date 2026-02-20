import { applyDecorators } from "@nestjs/common";
import { MixOptions } from "../types/MixOptions";
import { TBaseSequelizeColumnOptions } from "../types/TBaseSequelizeColumnOptions";
import { Field } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function TextField(options: MixOptions<TBaseSequelizeColumnOptions> = {}) {
  const {
    graphql: graphqlOptions = {},
    allowNull = true,
    ...columnOptions
  } = options;

  return applyDecorators(
    Field(() => String, {
      nullable: graphqlOptions.nullable ?? allowNull,
      description: graphqlOptions.description,
      ...graphqlOptions,
    }) as PropertyDecorator,
    Column({
      type: DataType.TEXT,
      allowNull,
      ...columnOptions,
    }) as PropertyDecorator
  );
}