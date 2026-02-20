import { applyDecorators } from "@nestjs/common";
import { Field, ID } from "@nestjs/graphql";
import { Column, DataType } from "sequelize-typescript";

export function PrimaryAttr(){
    return applyDecorators(
        Field(()=> ID, { nullable: false }) as PropertyDecorator,
        Column({
            allowNull: false,
            primaryKey: true,
            autoIncrement: true,
            type: DataType.INTEGER
        }) as PropertyDecorator
    )
}