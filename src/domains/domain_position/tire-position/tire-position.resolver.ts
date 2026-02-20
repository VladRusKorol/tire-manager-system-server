import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { TirePositionService } from './tire-position.service';
import { TirePosition } from './entities/tire-position.entity';
import { CreateTirePositionInput } from './dto/create-tire-position.input';
import { UpdateTirePositionInput } from './dto/update-tire-position.input';
import { WheelSchemaPositionDataLoader } from '../wheel-schema-position/wheel-schema-position.loader';
import { WheelSchemaPosition } from '../wheel-schema-position/entities/wheel-schema-position.entity';

@Resolver(() => TirePosition)
export class TirePositionResolver {
  constructor(
    private readonly tirePositionService: TirePositionService,
    private readonly wheelSchemaPositionDataLoader: WheelSchemaPositionDataLoader
  ) {}

  /**
   * QUERY
   */
  @Query(() => [TirePosition], { nullable:"items" })
  async tirePositions() {
    return await this.tirePositionService.findAll();
  }

  @Query(() => TirePosition, { nullable: true })
  async tirePositionByPK(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.tirePositionService.findOne(ident);
  }
  /**
   * MITATION
   */
  @Mutation(() => TirePosition)
  async createTirePosition(
    @Args('createInput') createInput: CreateTirePositionInput
  ) {
    return await this.tirePositionService.create(createInput);
  }

  @Mutation(() => TirePosition)
  async updateTirePosition(
    @Args('ident', {type : () => Int}) ident: number,
    @Args('updateInput') updateInput: UpdateTirePositionInput
  ) {
    return await this.tirePositionService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteTirePosition(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.tirePositionService.remove(ident);
  }
  
  
  /**
   * RESOLVER_FIELDS
   */
  @ResolveField(()=>[WheelSchemaPosition],{nullable: "items"})
  async wheelSchemaPosition(
    @Parent() tirePosition: TirePosition
  ){
    return await this.wheelSchemaPositionDataLoader.batchwheelSchemaPositionsByTirePosition.load(tirePosition.idTirePosition)
  }
}
