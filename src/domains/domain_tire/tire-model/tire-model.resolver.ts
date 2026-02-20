import { Args, ID, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { TireModel } from "./entity/tire-model.model";
import { TireModelService } from "./tire-model.service";
import { CreateTireModelInput } from "./dto/create-tire-model.input";
import { UpdateTireModelInput } from "./dto/update-tire-model.input";
import { Tire } from "../tire/entities/tire.entity";
import { TireDataLoader } from "../tire/tire.loader";

@Resolver(()=>TireModel)
export class TireModelResolver {

    constructor(
        private readonly tireModelService: TireModelService,
        private readonly tireDataLoader: TireDataLoader
    ){}
  /* 
  ======================================================================= 
  Query
  ======================================================================= 
  */
    @Query(()=>[TireModel], {nullable: "items"})
    async tireModels(): Promise<TireModel[]|null>{
        return this.tireModelService.findAll();
    }

    @Query(()=>TireModel, {nullable: true})
    async tireModelById( 
        @Args('ident', {type: ()=> Int }) ident: number 
    ): Promise<TireModel|null>{
        return this.tireModelService.findOne(ident);
    }
  /* 
  ======================================================================= 
  Mutation
  ======================================================================= 
  */
    @Mutation(()=> TireModel, {nullable: false})
    async createTireModel(
        @Args('input') input: CreateTireModelInput
    ): Promise<TireModel> {
        return this.tireModelService.create(input);
    }

    @Mutation(()=> Int, {nullable: true})
    async deleteTireModelById(
        @Args('ident', {type: ()=> Int }) ident: number
    ): Promise<number|null>{
        return this.tireModelService.remove(ident); 
    }

    @Mutation(() => TireModel, {nullable: true})
    async updateTireModelById(
        @Args('ident', {type: ()=> Int }) ident: number, 
        @Args('input') input: UpdateTireModelInput
    ): Promise<TireModel|null> {
        return this.tireModelService.update(ident, input);
    }

    /* 
    ======================================================================= 
    ResolverFields
    ======================================================================= 
    */
    @ResolveField(()=>[Tire], { nullable: "items"})
    async tires(
        @Parent() tireModel: TireModel
    ){
        return this.tireDataLoader.batchTiresByTireModels.load(tireModel.idTireModel); 
    }
}