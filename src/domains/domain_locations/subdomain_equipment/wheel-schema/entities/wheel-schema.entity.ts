import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Column, DataType, Model, Table } from 'sequelize-typescript';
import { IWheelSchema } from './wheel-schema.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName:"wheel_schemas",
  timestamps: false,
  underscored: true
})
export class WheelSchema extends Model implements IWheelSchema{
  
  @PrimaryField()
  declare idWheelSchema: number;
  
  @StringField({allowNull: false, unique: true})
  declare name: string;

} 
