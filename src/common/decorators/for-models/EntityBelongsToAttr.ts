import { applyDecorators } from "@nestjs/common";
import { Field } from "@nestjs/graphql";
import { BelongsTo, ModelStatic } from 'sequelize-typescript';

export function BelongsToAttr(
  modelGetter: () => ModelStatic
) {
  return applyDecorators(
    Field(() => modelGetter()) as PropertyDecorator,
    BelongsTo(()=> modelGetter()) as PropertyDecorator
  );
}