import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Column, DataType, Model, PrimaryKey, Table } from 'sequelize-typescript';
import { IBuiidingType } from './building-type.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName: "building_types",
  timestamps: false,
  underscored: true
})
export class BuildingType extends Model implements IBuiidingType{
  
  @PrimaryField()
  declare idBuildingType: number;

  @StringField({allowNull: false, unique: true})
  declare name: string;

}
