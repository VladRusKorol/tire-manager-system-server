import { Args, ID, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";

import { TireSeasonalityTypeService } from "./tire-seasonality-type.service";
import { CreateTireSeasonalityTypeInput } from "./dto/create-tire-seasonality-type.input";
import { UpdateTireSeasonalityTypeInput } from "./dto/update-tire-seasonality-type.input";
import { TireSeasonalityType } from "./entity/tire-seasonality-type.model";
import { TireModelDataLoader } from "../tire-model/tire-model.loader";
import { TireModel } from "../tire-model/entity/tire-model.model";

@Resolver(()=>TireSeasonalityType)
export class TireSeasonalityTypeResolver {

    constructor(
        private readonly tireSeasonalityTypeService: TireSeasonalityTypeService,
        private readonly tireModelDataLoader: TireModelDataLoader
    ){}

    /* 
    ======================================================================= 
    Query
    ======================================================================= 
    */
    @Query(() => [TireSeasonalityType], { nullable: true })
    async tireSeasonalityTypes(): Promise<TireSeasonalityType[] | null> {
        return this.tireSeasonalityTypeService.findAll();
    }
    
    @Query(() => TireSeasonalityType, { nullable: true })
    async tireSeasonalityTypeById(
        @Args('ident', {type: ()=> Int }) ident: number
    ): Promise<TireSeasonalityType | null> {
        return this.tireSeasonalityTypeService.findOne(ident);
    }

    /* 
    ======================================================================= 
    Mutation
    ======================================================================= 
    */   
    @Mutation(()=> TireSeasonalityType, {nullable: false})
    async createTireSeasonalityType(
        @Args('input') input: CreateTireSeasonalityTypeInput
    ): Promise<TireSeasonalityType> {
        return this.tireSeasonalityTypeService.create(input);
    }

    @Mutation(()=> Int, {nullable: true})
    async deleteTireSeasonalityTypeById(
        @Args('ident', {type: ()=> Int }) ident: number
    ): Promise<number|null>{
        return this.tireSeasonalityTypeService.remove(ident); 
    }

    @Mutation(() => TireSeasonalityType, {nullable: true})
    async updateTireSeasonalityTypeById(
        @Args('ident', {type: ()=> Int }) ident: number, 
        @Args('input') input: UpdateTireSeasonalityTypeInput
    ): Promise<TireSeasonalityType|null> {
        return this.tireSeasonalityTypeService.update(ident, input);
    }

    /* 
    ======================================================================= 
    ResolverField
    ======================================================================= 
    */ 
    @ResolveField(()=>[TireModel], {nullable: "items"})
    async tireModels(@Parent() tireSeasonalityType: TireSeasonalityType){
        return this.tireModelDataLoader.batchTireModelsBySeasonalityTypes.load(tireSeasonalityType.idTireSeasonalityType)
    }
}