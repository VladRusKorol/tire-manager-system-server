import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Model, Table } from 'sequelize-typescript';
import { IProcessEvent } from './process-event.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName: 'process_events',
  timestamps: false,
  underscored: true
})
export class ProcessEvent extends Model implements IProcessEvent{
  
  @PrimaryField()
  declare idProcessEvent: number;
  
  @StringField({allowNull: false, unique: true})
  declare processEventName: string;
}
