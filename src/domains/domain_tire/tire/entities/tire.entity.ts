import { ObjectType, Field, Int } from '@nestjs/graphql';
import { BelongsTo, Column, DataType, DefaultScope, ForeignKey, Model, Table } from 'sequelize-typescript';
import { ITire } from './tire.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';
import { TireModel } from '../../tire-model/entity/tire-model.model';
import { NumberField } from 'src/common/decorators/NumberField';

@ObjectType()
@Table({
  tableName: 'tires',
  timestamps: false,
  underscored: true,
})
export class Tire extends Model implements ITire {
  
  @PrimaryField()
  declare idTire: number;

  @StringField({ allowNull: false, unique: true })
  declare serialNumber: string;

  /* 
  ======================================================================= 
  TireModel
  ======================================================================= 
  */
  @ForeignKey(() => TireModel)
  @Field(() => Int)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: 'id_tire_model',
  })
  declare idTireModel: number;

  @Field(() => TireModel)
  @BelongsTo(() => TireModel)
  declare tireModel: TireModel;
  /*
  ======================================================================= 
  */

  @Field(() => String)
  @Column({
    type: DataType.DATEONLY, // Используем DATEONLY для хранения только даты без времени
    allowNull: false,
    field: 'entry_system_data',
  })
  declare entrySystemData: string;

  @NumberField({ allowNull: false, field: 'entry_system_miliage' })
  declare entrySystemMiliage: number;

  @NumberField({ allowNull: false, field: 'current_miliage' })
  declare currentMiliage: number;

  @Field(() => Boolean)
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
    field: 'is_active',
  })
  declare isActive: boolean;

  @Field(() => String, { nullable: true })
  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
    field: 'disposal_date',
  })
  declare disposalDate?: string | null;
}
