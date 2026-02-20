import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Model, Table } from 'sequelize-typescript';
import { ITirePosition } from './tire-position.entity.interface';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';
import { NumberField } from 'src/common/decorators/NumberField';

@ObjectType()
@Table({
  tableName: "tire_positions"
  ,timestamps: false,
  underscored: true
})
export class TirePosition extends Model implements ITirePosition {
  
  @PrimaryField()
  declare idTirePosition: number;
 
  @StringField({allowNull: false, unique: true})
  declare name: string;
  
  @NumberField({allowNull: false, unique: false})
  declare sortIndex: number;
}
