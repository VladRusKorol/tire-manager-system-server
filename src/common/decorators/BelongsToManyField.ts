import { applyDecorators } from "@nestjs/common";
import { Field, FieldOptions, ReturnTypeFuncValue } from "@nestjs/graphql";
import { BelongsToMany, ModelStatic } from "sequelize-typescript";

export function BelongsToManyField<T extends ModelStatic>(
  model: () => T,
  through: (() => ModelStatic) | ModelStatic | string,
  options: {
    foreignKey?: string;
    otherKey?: string;
    as?: string;
    throughAs?: string;
    graphql?: any;
  } = {}
) {
  const {
    foreignKey,
    otherKey,
    as,
    throughAs,
    graphql: graphqlOptions = {},
  } = options;

  const fieldOptions: FieldOptions = {
    nullable: graphqlOptions.nullable ?? true,
    description: graphqlOptions.description ?? `Many-to-many связь с ${model().name}`,
    defaultValue: graphqlOptions.defaultValue ?? [],
    ...graphqlOptions,
  } as any as FieldOptions;

  return applyDecorators(
    Field(() => [model()] as unknown as ReturnTypeFuncValue[], fieldOptions),
    // Приведение всего объекта опций к any решает проблему несовпадения перегрузок (Overload matches)
    BelongsToMany(model, {
      through,
      foreignKey,
      otherKey,
      as,
      throughAs,
    } as any) as PropertyDecorator
  );
}