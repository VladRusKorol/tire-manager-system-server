import { Args, ID, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { TireSizeService } from "./tire-size.service";
import { TireSize } from "./entity/tire-size.model";
import { CreateTireSizeInput } from "./dto/create-tire-size.input";
import { UpdateTireSizeInput } from "./dto/update-tire-size.input";
import { TireModel } from "../tire-model/entity/tire-model.model";
import { TireModelDataLoader } from "../tire-model/tire-model.loader";

@Resolver(()=>TireSize)
export class TireSizeResolver {

    constructor(
        private readonly tireSizeService: TireSizeService,
        private readonly tireModelDataLoader: TireModelDataLoader
    ){}

    /* 
    ======================================================================= 
    Query
    ======================================================================= 
    */

    @Query(() => [TireSize], { nullable: true })
    async tireSizes(): Promise<TireSize[] | null> {
        return await this.tireSizeService.findAll();      
    }

    @Query(() => TireSize, { nullable: true })
    async tireSizeById(
        @Args('ident',{ type: () => Int}) ident: number
    ): Promise<TireSize | null> {
        return this.tireSizeService.findOne(ident);
    }
    /* 
    ======================================================================= 
    Mutation
    ======================================================================= 
    */
    @Mutation(()=> TireSize, {nullable: false})
    async createTireSize(
        @Args('input') input: CreateTireSizeInput
    ): Promise<TireSize|null> {
        return this.tireSizeService.create(input);
    }
    
    @Mutation(()=> Int, {nullable: true})
    async deleteTireSizeById(
        @Args('ident', {type: ()=> Int }) ident: number
    ): Promise<number|null>{
        return this.tireSizeService.remove(ident); 
    }

    @Mutation(() => TireSize, {nullable: true})
    async updateTireSizeById(
        @Args('ident', {type: ()=> Int }) ident: number, 
        @Args('input') input: UpdateTireSizeInput
    ): Promise<TireSize|null> {
        return this.tireSizeService.update(ident, input);
    }
    /* 
    ======================================================================= 
    ResolverFields
    ======================================================================= 
    */
    @ResolveField(()=>[TireModel],{nullable: "items"})
    async tireModels( @Parent() tireSize: TireSize ){
        return this.tireModelDataLoader.batchTireModelsByTireSizes.load(tireSize.idTireSize)
    }
}