import { Resolver, Query, Args, Mutation, ID, Int, ResolveField, Parent, Context } from "@nestjs/graphql";
import { TireBrand } from "./entity/tire-brand.model";
import { TireBrandService } from "./tire-brand.service";
import { CreateTireBrandInput } from "./dto/create-tire-brand.input";
import { UpdateTireBrandInput } from "./dto/update-tire-brand.input";
import { TireModelService } from "../tire-model/tire-model.service";
import { TireModel } from "../tire-model/entity/tire-model.model";
import { TireModelDataLoader } from "../tire-model/tire-model.loader";

@Resolver(()=>TireBrand)
export class TireBrandResolver{

    constructor(
        private readonly tireBrandService: TireBrandService,
        private readonly tireModelDataLoader: TireModelDataLoader
    ){}

    /* 
    ======================================================================= 
    Query
    ======================================================================= 
    */

    @Query(() => [TireBrand], { nullable: "itemsAndList" })
    async tireBrands(): Promise<TireBrand[] | null> {
        return await this.tireBrandService.findAll();
    }

    @Query(() => TireBrand, { nullable: true }) // Указываем, что результат может быть null
    async tireBrandById(
        @Args('ident', {type: ()=> Int }) ident: number
    ): Promise<TireBrand | null> {
        return await this.tireBrandService.findOne(ident);
    }

    /* 
    ======================================================================= 
    Mutation
    ======================================================================= 
    */
    @Mutation(()=> TireBrand, {nullable: false})
    async createTireBrand(
        @Args('input') input: CreateTireBrandInput
    ): Promise<TireBrand> {
        return this.tireBrandService.create(input);
    }

    @Mutation(()=> Int, {nullable: true})
    async deleteTireBrandById(
        @Args('ident', {type: ()=> Int }) ident: number
    ): Promise<number|null>{
        return this.tireBrandService.remove(ident); 
    }

    @Mutation(() => TireBrand, {nullable: true})
    async updateTireBrandById(
        @Args('ident', {type: ()=> Int }) ident: number, 
        @Args('input') input: UpdateTireBrandInput
    ): Promise<TireBrand|null> {
        return this.tireBrandService.update(ident, input);
    }

    /* 
    ======================================================================= 
    ResolveFields
    ======================================================================= 
    */
    @ResolveField(()=>[TireModel], {nullable: "items"})
    async tireModels(@Parent() tireBrand: TireBrand){
        return this.tireModelDataLoader.batchTireModelsByBrands.load(tireBrand.idTireBrand)
    }
}