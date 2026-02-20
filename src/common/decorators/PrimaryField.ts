import { applyDecorators } from "@nestjs/common";
import { Field, ID, Int } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function PrimaryField() {
  return applyDecorators(
    Field(() => Int, { 
      nullable: false,
      description: 'Primary key identifier' 
    }) as PropertyDecorator,
    Column({
      type: DataType.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    }) as PropertyDecorator
  );
}