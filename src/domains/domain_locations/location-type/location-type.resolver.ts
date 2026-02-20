import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { LocationTypeService } from './location-type.service';
import { LocationType } from './entities/location-type.entity';
import { CreateLocationTypeInput } from './dto/create-location-type.input';
import { UpdateLocationTypeInput } from './dto/update-location-type.input';
import { Location } from '../location/entities/location.entity';
import { LocationDataLoader } from '../location/location.loader';

@Resolver(() => LocationType)
export class LocationTypeResolver {

  constructor(
    private readonly locationTypeService: LocationTypeService,
    private readonly locationDataLoader: LocationDataLoader
  ) {}

  /* 
  ======================================================================= 
  Query
  ======================================================================= 
  */
  @Query(() => [LocationType], {nullable: "items"})
  async locationTypes() {
    return await this.locationTypeService.findAll();
  }

  @Query(() => LocationType, {nullable: true})
  async locationTypeById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.locationTypeService.findOne(ident);
  }

   /* 
  ======================================================================= 
  Mutation
  ======================================================================= 
  */ 
  @Mutation(() => LocationType)
  async createLocationType(
    @Args('createInput') createInput: CreateLocationTypeInput
  ) {
    return await this.locationTypeService.create(createInput);
  }

  @Mutation(() => LocationType)
  async updateLocationType(
    @Args('ident',{ type: () => Int}) ident: number, 
    @Args('updateInput') updateInput: UpdateLocationTypeInput
  ) {
    return await this.locationTypeService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteLocationTypeById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.locationTypeService.remove(ident);
  }

  /* 
  ======================================================================= 
  ResolveFields
  ======================================================================= 
  */ 
  @ResolveField(()=>[Location], {nullable: "items"})
  async locations( @Parent() locationType: LocationType ){
    return await this.locationDataLoader.batchLocationsByLocationTypes.load(locationType.idLocationType)
  }
}
