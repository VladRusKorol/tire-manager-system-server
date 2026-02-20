import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { ITireBrand } from "./tire-brand.model.interface";
import { Field, ID, ObjectType } from "@nestjs/graphql";
import { PrimaryField } from "src/common/decorators/PrimaryField";
import { StringField } from "src/common/decorators/StringField";
import { TireModel } from "../../tire-model/entity/tire-model.model";

@ObjectType()
@Table({
    tableName: "tire_brands", 
    timestamps: false,
    underscored: true
})
export class TireBrand extends Model implements ITireBrand {

    @PrimaryField()
    declare idTireBrand: number;

    @StringField({allowNull: false, unique: true})
    declare name: string;
    
    @StringField({allowNull: true, unique: false})  
    declare comment?: string;

}