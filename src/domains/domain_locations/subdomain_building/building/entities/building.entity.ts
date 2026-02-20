import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { BelongsTo, Column, DataType, DefaultScope, ForeignKey, HasMany, HasOne, Model, Table } from 'sequelize-typescript';
import { IBuilding } from './building.entity.interface';
import { Location } from '../../../location/entities/location.entity'
import { BuildingType } from '../../building-type/entities/building-type.entity';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName: "building",
  timestamps: false,
  underscored: true
})
export class Building extends Model implements IBuilding {
  @PrimaryField()
  declare idBuilding: number;

  @StringField({allowNull: false, unique: true})
  declare name: string;

  /* 
  ======================================================================= 
  BuildingType
  ======================================================================= 
  */  
  @ForeignKey(()=>BuildingType)
  @Field(()=>Int, { nullable: false})
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "id_building_type"
  })
  declare idBuildingType: number;

  @Field(()=>BuildingType,{nullable: false})
  @BelongsTo(()=>BuildingType)
  declare buildingType: BuildingType;
  /*
  ======================================================================= 
  */  

  /* 
  ======================================================================= 
  Location
  ======================================================================= 
  */  

  @Field(()=>[Location],{nullable: false})
  @HasMany(()=>Location)
  declare location: Location[];
  /*
  ======================================================================= 
  */  
}
