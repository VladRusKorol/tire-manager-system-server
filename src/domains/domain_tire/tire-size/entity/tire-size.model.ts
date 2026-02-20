import { BelongsTo, Column, DataType, DefaultScope, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import { ITireSize } from "./tire-size.model.interface";
import { Field, Float, ID, Int, ObjectType } from "@nestjs/graphql";
import { TireCarcasType } from "src/domains/domain_tire/tire-carcas-type/entity/tire-carcas-type.model";
import { TireModel } from "../../tire-model/entity/tire-model.model";
import { PrimaryField } from "src/common/decorators/PrimaryField";
import { StringField } from "src/common/decorators/StringField";
import { FloatField } from "src/common/decorators/FloatField";

@ObjectType()
@Table({
    tableName: "tire_sizes", 
    timestamps: false,
    underscored: true
})
export class TireSize extends Model implements ITireSize {
    
    @PrimaryField()
    declare idTireSize: number;

    @StringField({allowNull: false, unique: true})
    declare size: string;

    @FloatField({allowNull: true, unique: false})
    declare width?: number | undefined;
    
    @FloatField({allowNull: true, unique: false})
    declare profile?: number | undefined;

    @FloatField({allowNull: true, unique: false})
    declare diametr?: number | undefined;

}







// @Field({
//     nullable: false,
//     description: "Размер шины который пишется на боку",
// })
// @Column({
//     type: DataType.STRING,
//     allowNull: false,
//     unique: true
// })   