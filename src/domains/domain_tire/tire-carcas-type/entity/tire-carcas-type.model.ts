import { Column, DataType, DefaultScope, HasMany, Model, Table, Unique } from "sequelize-typescript";
import { ITireCarcasType } from "./tire-carcas-type.model.interface";
import { Injectable } from "@nestjs/common";
import { Field, ID, ObjectType } from "@nestjs/graphql";
import { TireSize } from "src/domains/domain_tire/tire-size/entity/tire-size.model";
import { PrimaryField } from "src/common/decorators/PrimaryField";
import { StringField } from "src/common/decorators/StringField";
import { TireModel } from "../../tire-model/entity/tire-model.model";

@ObjectType()
@Table({
    tableName:"tire_carcas_types",
    timestamps: false,
    underscored: true
})
export class TireCarcasType extends Model implements ITireCarcasType{

    @PrimaryField()
    declare idTireCarcasType: number;

    @StringField({allowNull: false, unique: true})
    declare name: string;

}