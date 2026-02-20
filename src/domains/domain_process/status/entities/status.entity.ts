import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Model, Table } from 'sequelize-typescript';
import { IStatus } from './status.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';

@ObjectType()
@Table({
  tableName: "statuses",
  timestamps: false,
  underscored: true
})
export class Status extends Model implements IStatus{
  
  @PrimaryField()
  declare idStatus: number;

  @StringField({allowNull: false, unique: true})
  declare status: string;
  
  @StringField({allowNull: false, unique: true})
  declare statusColor: string;

}
