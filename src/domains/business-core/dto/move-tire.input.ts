import { Field, InputType, Int } from "@nestjs/graphql";
import { IsNotEmpty, IsNumber } from "class-validator";

@InputType()
export class MoveTireInput {

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()

    idTireStatusTrans: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
 
    idTire: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    endMiliageOldStatus: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    startMiliageNewStatus: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    newIdLocation: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    newIdStatus: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    newIdTirePosition: number

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    newIdProcessEvent: number

    @Field(()=>String)
    newComment?: string

    @Field(() => Int)
    @IsNotEmpty()
    @IsNumber()
    idTirePosition: number

    @Field(() => String)
    @IsNotEmpty()
    endTimestamp: string
    
}