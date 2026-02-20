import { ObjectType, Field, Int } from '@nestjs/graphql';
import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { ITireStatusTrans } from './tire-status-tran.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { Location } from 'src/domains/domain_locations/location/entities/location.entity';
import { Status } from '../../status/entities/status.entity';
import { Tire } from 'src/domains/domain_tire/tire/entities/tire.entity';
import { TirePosition } from 'src/domains/domain_position/tire-position/entities/tire-position.entity';
import { ProcessEvent } from '../../process-event/entities/process-event.entity';
import { StringField } from 'src/common/decorators/StringField';
import { NumberField } from 'src/common/decorators/NumberField';

@ObjectType()
@Table({
  tableName: "tire_status_trans",
  timestamps: false,
  underscored: true
})
export class TireStatusTrans extends Model implements ITireStatusTrans {
  @PrimaryField()
  declare idTireStatusTrans: number;
  
  @ForeignKey(() => TireStatusTrans)
  @Column({ type: DataType.INTEGER, allowNull: true, field: "id_tire_status_trans_prev" })
  @Field(() => Int, { nullable: true })
  declare idTireStatusTransPrev?: number | null;

  @BelongsTo(() => TireStatusTrans, { foreignKey: "id_tire_status_trans_prev" })
  declare tireStatusTransPrev?: TireStatusTrans;

  /*======================================================
  * LOCATION
  */
  @ForeignKey(()=>Location)
  @Column({ type: DataType.INTEGER, allowNull: false, field: "id_location" })
  @Field(()=>Int, {nullable: false})
  declare idLocation: number;

  @BelongsTo(()=>Location, { foreignKey: "id_location" })
  @Field(()=> Location, {nullable: false})
  declare location: Location;
  /*======================================================*/

  /*======================================================
  * STATUS
  */
  @ForeignKey(()=>Status)
  @Column({ type: DataType.INTEGER, allowNull: false, field: "id_status" })
  @Field(()=>Int, {nullable: false})
  declare idStatus: number;

  @BelongsTo(()=>Status, { foreignKey: "id_status" })
  @Field(()=> Status, {nullable: false})
  declare status: Status
  /*======================================================*/

  /*======================================================
  * TIRE
  */
  @ForeignKey(()=>Tire)
  @Column({ type: DataType.INTEGER, allowNull: false, field: "id_tire" })
  @Field(()=>Int, {nullable: false})
  declare idTire: number;

  @BelongsTo(()=>Tire, { foreignKey: "id_tire" })
  @Field(()=> Tire, {nullable: false})
  declare tire: Tire;
  /*======================================================*/

  /*======================================================
  * TIRE
  */
  @ForeignKey(()=>TirePosition)
  @Column({ type: DataType.INTEGER, allowNull: false, field: "id_tire_position" })
  @Field(()=>Int, {nullable: false})
  declare idTirePosition: number;

  @BelongsTo(()=>TirePosition, { foreignKey: "id_tire_position" })
  @Field(()=> TirePosition, {nullable: false})
  declare tirePosition: TirePosition;
  /*======================================================*/

  /*======================================================
  * PROCESS_EVENT
  */
  @ForeignKey(()=>ProcessEvent)
  @Column({ type: DataType.INTEGER, allowNull: false, field: "id_process_event" })
  @Field(()=>Int, {nullable: false})
  declare idProcessEvent: number;

  @BelongsTo(()=>ProcessEvent, { foreignKey: "id_process_event" })
  @Field(()=> ProcessEvent, {nullable: false})
  declare processEvent: ProcessEvent
  /*======================================================*/

  @Field(() => Date)
  @Column({ type: DataType.DATE, allowNull: false, field: "start_timestamp" })
  declare startTimestamp: string | Date;

  @Field(() => String, { nullable: true })
  @Column({ 
    type: DataType.DATEONLY,
    allowNull: true,
    field: "start_date" 
  })
  declare startDate: string | Date

  @Field(() => Date, {nullable: true})
  @Column({ 
    type: DataType.DATE, 
    allowNull: true,
    field: "end_timestamp" 
  })
  declare endTimestamp?: string | Date | null | undefined;

  @Field(() => String, { nullable: true })
  @Column({ 
    type: DataType.DATEONLY,
    allowNull: true,
    field: "end_date" 
  })
  declare endDate: string | Date

  @StringField({allowNull: true, unique: false})
  declare comment?: string | null | undefined;

  @NumberField({allowNull: false, unique: false})
  declare startMiliage: number;

  @NumberField({allowNull: true, unique: false})
  declare endMiliage?: number | null | undefined;

  @NumberField({allowNull: true, unique: false})
  declare durationMiliage?: number | null | undefined;

}
