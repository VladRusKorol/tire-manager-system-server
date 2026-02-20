import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Column, DataType, Model, Table } from 'sequelize-typescript';
import { IEquipmentType } from './equipment-type.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName: "equipment_types",
  timestamps: false,
  underscored: true
})
export class EquipmentType extends Model implements IEquipmentType{

  @PrimaryField()
  declare idEquipmentType: number;

  @StringField({allowNull: false, unique: true})
  declare name: string;

}
