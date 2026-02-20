import { ObjectType, Field, Int, ID } from '@nestjs/graphql';
import { BelongsTo, Column, DataType, DefaultScope, ForeignKey, Model, Table} from 'sequelize-typescript';
import { ILocation } from './location.entity.interface';
import { LocationType } from '../../location-type/entities/location-type.entity';
import { PrimaryField } from 'src/common/decorators/PrimaryField';
import { StringField } from 'src/common/decorators/StringField';
import { ForeignKeyField } from 'src/common/decorators/ForeignKeyField';
import { BelongsToField } from 'src/common/decorators/BelongsToFields';
import { Equipment } from '../../subdomain_equipment/equipment/entities/equipment.entity';
import { Building } from '../../subdomain_building/building/entities/building.entity';
import { BuildingType } from '../../subdomain_building/building-type/entities/building-type.entity';

@ObjectType()
@Table({
  tableName: "locations", 
  timestamps: false,
  underscored: true
})
export class Location extends Model implements ILocation{
  
  @PrimaryField()
  declare idLocation: number;

  @StringField({ unique: true, allowNull: false })
  declare displayName: string;

  /* 
  ======================================================================= 
  LocationType
  ======================================================================= 
  */
  @ForeignKey( () => LocationType)
  @Field( () => Int, { nullable: false })
  @Column({ type: DataType.INTEGER, allowNull: false, field: "id_location_type" })
  declare idLocationType: number;

  @Field( () => LocationType, { nullable: false }) 
  @BelongsTo(() => LocationType, { foreignKey: "id_location_type" })
  declare locationType: LocationType;
  /*
  ======================================================================= 
  */


  /* 
  ======================================================================= 
  Equipment
  ======================================================================= 
  */
  @ForeignKey( () => Equipment)
  @Field( () => Int, { nullable: true })
  @Column({ type: DataType.INTEGER, allowNull: true, unique: true, field: "id_equipment", validate: {
    onlyOneField(value?: number | null | undefined){
        // 'this' ссылается на текущий экземпляр модели
        const validateIdEquipment = value;
        const validateIdBuilding = this.getDataValue('idBuilding')

        // Логика: если оба заполнены или оба пусты — ошибка
        if ((validateIdEquipment && validateIdBuilding) || (!validateIdEquipment && !validateIdBuilding)) {
          throw new Error('Должно быть заполнено ровно одно поле: id_equipment или id_building');
        }
    }
  }})
  declare idEquipment?: number | null | undefined;

  @Field( () => Equipment, { nullable: true }) 
  @BelongsTo(() => Equipment, { foreignKey: "id_equipment" })
  declare equipment: Equipment;
  /*
  ======================================================================= 
  */


  /* 
  ======================================================================= 
  Building
  ======================================================================= 
  */
  @ForeignKey( () => Building)
  @Field( () => Int, { nullable: true }) 
  @Column({ type: DataType.INTEGER, allowNull: true, unique: true, field: "id_building", validate: {
    onlyOneField(value?: number | null | undefined){
        // 'this' ссылается на текущий экземпляр модели
        const validateIdBuilding = value;
        const validateIdEquipment = this.getDataValue('idEquipment');

        // Логика: если оба заполнены или оба пусты — ошибка
        if ((validateIdEquipment && validateIdBuilding) || (!validateIdEquipment && !validateIdBuilding)) {
          throw new Error('Должно быть заполнено ровно одно поле: id_equipment или id_building');
        }
    }
  } })
  declare idBuilding?: number | null | undefined;
  
  @Field( () => Building, { nullable: true }) 
  @BelongsTo(() => Building, { foreignKey: "id_building" })
  declare building: Building;
  /*
  ======================================================================= 
  */
}
