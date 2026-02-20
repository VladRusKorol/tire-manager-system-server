import { Column, DataType, ForeignKey, ModelStatic } from "sequelize-typescript";
import { TGraphQLFieldOptions } from "../types/TGraphQLFieldOptions";
import { applyDecorators } from "@nestjs/common";
import { Field, Int } from "@nestjs/graphql";

export function ForeignKeyField<T extends ModelStatic>(
  model: () => T,
  options: {
    allowNull?: boolean;
    field?: string;
    onDelete?: 'CASCADE' | 'SET NULL' | 'RESTRICT';
    onUpdate?: 'CASCADE' | 'SET NULL' | 'RESTRICT';
    graphql?: TGraphQLFieldOptions;
  } = {}
) {
  const {
    allowNull = false,
    field,
    onDelete = 'CASCADE',
    onUpdate = 'CASCADE',
    graphql: graphqlOptions = {},
  } = options;

  return applyDecorators(
    Field(() => Int, {
      nullable: graphqlOptions.nullable ?? allowNull,
      description: `Foreign key to ${model().name}`,
      ...graphqlOptions,
    }) as PropertyDecorator,
    ForeignKey(model) as PropertyDecorator,
    Column({
      type: DataType.INTEGER,
      allowNull,
      field,
      references: {
        model: model(),
        key: 'id',
      },
    }) as PropertyDecorator
  );
}