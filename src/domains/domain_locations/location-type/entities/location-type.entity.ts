import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { Column, DataType, Model, Table } from 'sequelize-typescript';
import { ILocationType } from './location-type.entity.interface';
import { Col } from 'sequelize/types/utils';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
    tableName: "location_types", 
    timestamps: false,
    underscored: true
})
export class LocationType extends Model implements ILocationType {

  @PrimaryField()
  declare idLocationType: number;

  @StringField({allowNull:false, unique: true})
  declare name: string;
}
