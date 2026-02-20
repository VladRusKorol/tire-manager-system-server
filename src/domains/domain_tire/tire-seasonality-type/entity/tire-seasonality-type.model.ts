import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { ITireSeasonalityType } from "./tire-seasonality-type.model.interface";
import { Field, ObjectType } from "@nestjs/graphql";
import { PrimaryField } from "src/common/decorators/PrimaryField";
import { StringField } from "src/common/decorators/StringField";
import { TireModel } from "../../tire-model/entity/tire-model.model";

@ObjectType()
@Table({
    tableName:"tire_seasonality_types",
    timestamps: false,
    underscored: true
})
export class TireSeasonalityType extends Model implements ITireSeasonalityType {
    
    @PrimaryField()
    declare idTireSeasonalityType: number;
    
    @StringField({allowNull: false, unique: true})
    declare name: string;

}