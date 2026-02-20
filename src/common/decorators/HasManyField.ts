import { HasMany, ModelStatic } from "sequelize-typescript";
import { TGraphQLFieldOptions } from "../types/TGraphQLFieldOptions";
import { applyDecorators } from "@nestjs/common";
import { Field, FieldOptions, ReturnTypeFuncValue } from "@nestjs/graphql";


export function HasManyField<T extends ModelStatic>(
  model: () => T,
  options: {
    foreignKey?: string;
    as?: string;
    graphql?: any; // Рекомендуется использовать any для гибкости в миксе опций
  } = {}
) {
  const {
    foreignKey,
    as,
    graphql: graphqlOptions = {},
  } = options;

  // 1. Формируем опции GraphQL
  // В 2026 году для списков (HasMany) рекомендуется явно указывать nullable: true,
  // если связь может вернуть пустой массив или null.
  const fieldOptions: FieldOptions = {
    nullable: graphqlOptions.nullable ?? true,
    description: graphqlOptions.description ?? `Список сущностей ${model().name}`,
    defaultValue: graphqlOptions.defaultValue ?? [],
    ...graphqlOptions,
  } as any as FieldOptions;

  return applyDecorators(
    // 2. Указываем тип как массив объектов модели
    // Приведение к ReturnTypeFuncValue[] помогает избежать ошибок FieldOptionsExtractor
    Field(() => [model()] as unknown as ReturnTypeFuncValue[], fieldOptions),
    
    // 3. Декоратор связи Sequelize
    HasMany(model, { 
      foreignKey, 
      as 
    }) as PropertyDecorator
  );
}