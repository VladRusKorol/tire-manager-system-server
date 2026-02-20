import { Args, ID, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { TireCarcasType } from "./entity/tire-carcas-type.model";
import { TireCarcasTypeService } from "./tire-carcas-type.service";
import { CreateTireCarcasTypeInput } from "./dto/create-tire-carcas-type.input";
import { UpdateTireCarcasTypeInput } from "./dto/update-tire-carcas-type.input";
import { TireModel } from "../tire-model/entity/tire-model.model";
import { TireModelService } from "../tire-model/tire-model.service";
import { TireModelDataLoader } from "../tire-model/tire-model.loader";

@Resolver(()=>TireCarcasType)
export class TireCarcasTypeResolver {

    constructor(
        private readonly tireCarcasTypeService: TireCarcasTypeService,
        private readonly tireModelDataLoader: TireModelDataLoader
    ){}

    /* 
    ======================================================================= 
    Query
    ======================================================================= 
    */
    @Query(() => [TireCarcasType], { nullable: true })
    async tireCarcasTypes(): Promise<TireCarcasType[] | null> {
        return this.tireCarcasTypeService.findAll();
    }

    @Query(() => TireCarcasType, { nullable: true })
    async tireCarcasTypeById(
        @Args('ident',{ type: () => Int}) ident: number
    ): Promise<TireCarcasType | null> {
        return this.tireCarcasTypeService.findOne(ident);
    }

    /* 
    ======================================================================= 
    Mutation
    ======================================================================= 
    */
    @Mutation(()=> TireCarcasType, {nullable: false})
    async createTireCarcasType(
        @Args('input') input: CreateTireCarcasTypeInput
    ): Promise<TireCarcasType> {
        return this.tireCarcasTypeService.create(input);
    }

    @Mutation(()=> Int, {nullable: true})
    async deleteTireCarcasTypeById(
        @Args('ident',{ type: () => Int}) ident: number
    ): Promise<number|null>{
        return this.tireCarcasTypeService.remove(ident); 
    }

    @Mutation(() => TireCarcasType, { nullable: true })
    async updateTireCarcasTypeById(
        @Args('ident',{ type: () => Int}) ident: number,
        @Args('input') input: UpdateTireCarcasTypeInput
    ): Promise<TireCarcasType | null> {
        return this.tireCarcasTypeService.update(ident, input);
    }

    /* 
    ======================================================================= 
    ResolverFields
    ======================================================================= 
    */
    @ResolveField(()=>[TireModel], {nullable: "items"})
    async tireModels(@Parent() tireCarcasType: TireCarcasType){
        return this.tireModelDataLoader.batchTireModelsByCarcasTypes.load(tireCarcasType.idTireCarcasType)
    }
}