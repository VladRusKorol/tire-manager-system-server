import { applyDecorators } from '@nestjs/common';
import { Column, DataType } from 'sequelize-typescript';
import { Field } from '@nestjs/graphql';

export function StringAttr(options: {allowNull: boolean, unique: boolean}) {
    return applyDecorators(
        Field() as PropertyDecorator, 
        Column({ 
            allowNull: options.allowNull, 
            type: DataType.STRING, 
            unique: options.unique
        }) as PropertyDecorator
    );
}