import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { BuildingTypeService } from './building-type.service';
import { BuildingType } from './entities/building-type.entity';
import { CreateBuildingTypeInput } from './dto/create-building-type.input';
import { UpdateBuildingTypeInput } from './dto/update-building-type.input';
import { BuildingDataLoader } from '../building/building.loader';
import { Building } from '../building/entities/building.entity';

@Resolver(() => BuildingType)
export class BuildingTypeResolver {

  constructor(
    private readonly buildingTypeService: BuildingTypeService,
    private readonly buildingDataLoader: BuildingDataLoader
  ) {}
  
  /* 
  ======================================================================= 
  Query
  ======================================================================= 
  */
  @Query(() => [BuildingType], {nullable: "items"})
  async buildingTypes() {
    return await this.buildingTypeService.findAll();
  }

  @Query(() => BuildingType,  {nullable: true})
  async buildingTypeById(
    @Args('ident', { type: () => Int } ) ident: number
  ) {
    return await this.buildingTypeService.findOne(ident);
  }


  /* 
  ======================================================================= 
  Mutation
  ======================================================================= 
  */
  @Mutation(() => BuildingType)
  async createBuildingType(
    @Args('createInput') createInput: CreateBuildingTypeInput
  ) {
    return await this.buildingTypeService.create(createInput);
  }

  @Mutation(() => BuildingType)
  async updateBuildingType( 
    @Args('ident', { type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateBuildingTypeInput
  ) {
    return await this.buildingTypeService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteBuildingType(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.buildingTypeService.remove(ident);
  }


  /* 
  ======================================================================= 
  ResolveFields
  ======================================================================= 
  */
 @ResolveField(()=>[Building], { nullable: "items"})
 async buildings(@Parent() buildingType: BuildingType){
    return await this.buildingDataLoader.batchBuildingsByBuildingTypes.load(buildingType.idBuildingType);
 }

} 
