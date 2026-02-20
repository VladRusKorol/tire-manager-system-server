import { BelongsTo, Column, DataType, DefaultScope, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import { ITireModel } from "./tire-model.model.interface";
import { Field, ID, Int, ObjectType } from "@nestjs/graphql";
import { TireBrand } from "src/domains/domain_tire/tire-brand/entity/tire-brand.model";
import { TireSize } from "src/domains/domain_tire/tire-size/entity/tire-size.model";
import { TireSeasonalityType } from "../../tire-seasonality-type/entity/tire-seasonality-type.model";
import { PrimaryField } from "src/common/decorators/PrimaryField";
import { StringField } from "src/common/decorators/StringField";
import { TireCarcasType } from "../../tire-carcas-type/entity/tire-carcas-type.model";
import { Tire } from "../../tire/entities/tire.entity";
import { NumberField } from "src/common/decorators/NumberField";

@ObjectType()
@Table({
  tableName: 'tire_models',
  timestamps: false,
  underscored: true
})
export class TireModel extends Model implements ITireModel{
    
    @PrimaryField()
    declare idTireModel: number;

    @StringField({allowNull: false, unique: true})
    declare name: string;

    @NumberField({allowNull: false, unique: false})
    declare normalMiliage?: number | undefined;

    @NumberField({allowNull: false, unique: false})
    declare minimalMiliage?: number | undefined;

    @NumberField({allowNull: false, unique: false})
    declare protectorDepth?: number | undefined;

    /* 
    ======================================================================= 
    TireBrand
    ======================================================================= 
    */
    @ForeignKey(()=> TireBrand)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: "id_tire_brand"
    })
    @Field(()=>Int,{nullable: false})
    declare idTireBrand: number;
    
    @Field(()=>TireBrand,{nullable: false})
    @BelongsTo(() => TireBrand)
    declare tireBrand: TireBrand;

    /* 
    ======================================================================= 
    TireSeasonalityType
    ======================================================================= 
    */
    @ForeignKey(()=> TireSeasonalityType)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: "id_tire_seasonality_type"
    })
    @Field(()=>Int,{nullable: false})
    declare idTireSeasonalityType: number;

    @Field(()=>TireSeasonalityType,{nullable: false})
    @BelongsTo(() => TireSeasonalityType)
    declare tireSeasonalityType: TireSeasonalityType;
    
    /* 
    ======================================================================= 
    TireSize
    ======================================================================= 
    */   
    @ForeignKey(()=> TireSize)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: "id_tire_size"
    })
    @Field(()=>Int,{nullable: false})
    declare idTireSize: number;

    @Field(()=>TireSize,{nullable: false})
    @BelongsTo(() => TireSize, 'id_tire_size')
    declare tireSize: TireSize;

    /* 
    ======================================================================= 
    TireCarcasType
    ======================================================================= 
    */  
    @ForeignKey(()=> TireCarcasType)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        field: "id_tire_carcas_type"
    })
    @Field(()=>Int,{nullable: false})
    declare idTireCarcasType: number;

    @Field(()=>TireCarcasType,{nullable: false})
    @BelongsTo(() => TireCarcasType)
    declare tireCarcasType: TireCarcasType;

}




// @Field(()=> Int, { nullable: true })
// @Column({
//     type: DataType.INTEGER,
//     allowNull: true,
// })