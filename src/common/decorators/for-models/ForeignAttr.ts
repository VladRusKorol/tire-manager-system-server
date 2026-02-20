import { applyDecorators } from '@nestjs/common';
import { Column, DataType, ForeignKey } from 'sequelize-typescript';
import { Field, Int } from '@nestjs/graphql';
import { ModelStatic } from 'sequelize-typescript';

export function ForeignAttr(
  modelGetter: () => ModelStatic,
  dbFieldName: string,
  nullable = false
) {
  return applyDecorators(
    ForeignKey(modelGetter) as PropertyDecorator,
    Column({
      type: DataType.INTEGER,
      allowNull: nullable,
      field: dbFieldName,
    }) as PropertyDecorator,
  );
}