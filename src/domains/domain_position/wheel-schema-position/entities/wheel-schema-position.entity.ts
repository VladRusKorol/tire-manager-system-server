import { ObjectType, Field, Int } from '@nestjs/graphql';
import { BelongsTo, Column, DataType, DefaultScope, ForeignKey, HasMany, Model, Table } from 'sequelize-typescript';
import { IWheelSchemaPosition } from './wheel-schema-position.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { WheelSchema } from 'src/domains/domain_locations/subdomain_equipment/wheel-schema/entities/wheel-schema.entity';
import { TirePosition } from '../../tire-position/entities/tire-position.entity';

@ObjectType()
@Table({
  tableName: "wheel_schema_positions",
  timestamps: false,
  underscored: true
})
export class WheelSchemaPosition extends Model implements IWheelSchemaPosition{

  @PrimaryField()
  declare idWheelSchemaPosition: number;
  
  
  @ForeignKey(()=> WheelSchema)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "id_wheel_schema"
  })
  @Field(()=> Int,{nullable: false})
  declare idWheelSchema: number;

  @Field(()=>WheelSchema,{nullable: false})
  @BelongsTo(() => WheelSchema, {
    foreignKey: "id_wheel_schema"
  })
  declare wheelSchema: WheelSchema;
  
  
  @ForeignKey(()=>TirePosition)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "id_tire_position"
  })
  @Field(()=> Int,{nullable: false})
  declare idTirePosition: number;

  @Field(()=>TirePosition,{nullable: false})
  @BelongsTo(() => TirePosition, {
    foreignKey: "id_tire_position"
  })
  declare tirePosition: TirePosition;

}
