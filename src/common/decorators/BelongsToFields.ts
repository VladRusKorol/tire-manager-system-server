
import { BelongsTo, ModelStatic } from "sequelize-typescript";
import { TGraphQLFieldOptions } from "../types/TGraphQLFieldOptions";
import { applyDecorators } from "@nestjs/common";
import { Field, FieldOptions, ReturnTypeFuncValue } from "@nestjs/graphql";

export function BelongsToField<T extends ModelStatic>(
  model: () => T,
  options: {
    foreignKey?: string;
    graphql?: any; // Или ваш TGraphQLFieldOptions
  } = {}
) {
  const {
    foreignKey,
    graphql: graphqlOptions = {},
  } = options;

  // 1. Создаем объект настроек
  // 2. Приводим его к 'any', а затем к 'FieldOptions', чтобы обойти проверку совместимости с ModelStatic
  const fieldOptions = {
    nullable: graphqlOptions.nullable ?? true,
    description: graphqlOptions.description ?? `Связь с моделью ${model().name}`,
    ...graphqlOptions,
  } as any as FieldOptions;

  return applyDecorators(
    // Явно указываем ReturnTypeFuncValue, чтобы сопоставить тип функции
    Field(() => model() as unknown as ReturnTypeFuncValue, fieldOptions),
    BelongsTo(model, { foreignKey }) as PropertyDecorator
  );
}