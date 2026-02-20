import { Field, Int, ObjectType } from '@nestjs/graphql';
import {  BelongsTo, Column, DataType, ForeignKey, HasMany, Model, Table } from 'sequelize-typescript';
import { IEquipment } from './equipment.entity.interface';
import { EquipmentType } from '../../equipment-type/entities/equipment-type.entity';
import { EquipmentModel } from '../../equipment-model/entities/equipment-model.entity';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';
import { Location } from 'src/domains/domain_locations/location/entities/location.entity';

@ObjectType()
@Table({
  tableName: "equipments",
  timestamps: false,
  underscored: true
})
export class Equipment extends Model implements IEquipment {
  
  @PrimaryField()
  declare idEquipment: number;
  
  @StringField({  allowNull: false, unique: true })
  declare name: string;

  /*==========================================================  
  EquipmentType 
  ===========================================================*/
  @Field(()=>Int)
  @ForeignKey(() => EquipmentType) // Стандартный декоратор связи
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "id_equipment_type" // Явное указание колонки в БД
  })
  declare idEquipmentType: number;
  
  @Field(() => EquipmentType) // Для GraphQL
  @BelongsTo(() => EquipmentType, 'id_equipment_type')
  declare equipmentType: EquipmentType
  
  /*==========================================================  
  EquipmentModel 
  ===========================================================*/
  @Field(()=>Int)
  @ForeignKey(() => EquipmentModel)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "id_equipment_model"
  })
  declare idEquipmentModel: number;
  
  @Field(() => EquipmentModel)
  @BelongsTo(() => EquipmentModel, 'id_equipment_model')
  declare equipmentModel: EquipmentModel

  @Field(() => [Location], {nullable:  true})
  @HasMany(() => Location, 'id_equipment')
  declare locations: Location[]

}
