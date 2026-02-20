import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { LocationService } from './location.service';
import { Location } from './entities/location.entity';
import { CreateLocationInput } from './dto/create-location.input';
import { UpdateLocationInput } from './dto/update-location.input';
import { TireStatusTrans } from 'src/domains/domain_process/tire-status-trans/entities/tire-status-tran.entity';
import { TireStatusTransDataLoader } from 'src/domains/domain_process/tire-status-trans/tire-status-trans.loader';

@Resolver(() => Location)
export class LocationResolver {

  constructor(
    private readonly locationService: LocationService,
    private readonly tireStatusTransDataLoader: TireStatusTransDataLoader
  ) {}

  /**
   * QUERY
   */
  @Query(() => [Location], { nullable: "items" }) 
  locations() {
    return this.locationService.findAll();
  }

  @Query(() => Location, { nullable: true })
  locationByPK(@Args('ident', { type: () => Int }) ident: number) { 
    return this.locationService.findOne(ident);
  }
  

  /**
   * MUTATION
   */
  @Mutation(() => Location)
  createLocation(
    @Args('createnput') createnput: CreateLocationInput
  ) {
    return this.locationService.create(createnput);
  }

  @Mutation(() => Location)
  updateLocation(
    @Args('ident', { type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateLocationInput
  ) {
    return this.locationService.update(ident, updateInput);
  }

  @Mutation(() => Int) 
  deleteLocation(@Args('ident', { type: () => Int }) ident: number) {
    return this.locationService.remove(ident);
  }

  @ResolveField(()=>[TireStatusTrans], { nullable: "items"})
  activeTires(
    @Parent() 
    location: Location
  ){
    return this.tireStatusTransDataLoader.batchTireStatusTransesByIdLocations.load(location.idLocation)
  }

}