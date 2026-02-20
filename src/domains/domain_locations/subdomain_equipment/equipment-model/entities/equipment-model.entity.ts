import { ObjectType, Field, Int } from '@nestjs/graphql';
import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { IEquipmentModel } from './equipment-model.entity.interface';
import { WheelSchema } from '../../wheel-schema/entities/wheel-schema.entity';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName: "equipment_models",
  timestamps: false,
  underscored: true
})
export class EquipmentModel extends Model implements IEquipmentModel{

  @PrimaryField()
  declare idEquipmentModel: number;

  @StringField({allowNull: false, unique: true })
  declare name: string;
    
  @ForeignKey(() => WheelSchema)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "id_wheel_schema"
  })
  @Field(()=>Int)
  declare idWheelSchema: number;

  @Field(() => WheelSchema)
  @BelongsTo(() => WheelSchema, 'id_wheel_schema')
  declare wheelSchema: WheelSchema

}
