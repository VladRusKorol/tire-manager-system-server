import { Resolver, Query, Mutation, Args, Int, ID } from '@nestjs/graphql';
import { BuildingService } from './building.service';
import { Building } from './entities/building.entity';
import { CreateBuildingInput } from './dto/create-building.input';
import { UpdateBuildingInput } from './dto/update-building.input';

@Resolver(() => Building)
export class BuildingResolver {

  constructor(private readonly buildingService: BuildingService) {}

  @Query(() => [Building], {nullable: "items"})
  async buildings() {
    return await this.buildingService.findAll();
  }

  @Query(() => Building, {nullable: true})
  async buildingById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.buildingService.findOne(ident);
  }

  @Query(() => [Building], {nullable: "items"})
  async accessibleBuildings() {
    const buildings: Building[] = await this.buildingService.findAll();
    return buildings.filter((value : Building) => {
      return  value.location.length === 0
    })
  }

  @Mutation(() => Building)
  async createBuilding(
    @Args('createInput') createInput: CreateBuildingInput
  ) {
    return await this.buildingService.create(createInput);
  }

  
  @Mutation(() => Building)
  async updateBuilding(
    @Args('ident', {type: ()=> Int}) ident: number,
    @Args('updateInput') updateInput: UpdateBuildingInput
  ) {
    return await this.buildingService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  deleteBuilding(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return this.buildingService.remove(ident);
  }
}
