import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { WheelSchemaPositionService } from './wheel-schema-position.service';
import { WheelSchemaPosition } from './entities/wheel-schema-position.entity';
import { CreateWheelSchemaPositionInput } from './dto/create-wheel-schema-position.input';
import { UpdateWheelSchemaPositionInput } from './dto/update-wheel-schema-position.input';

@Resolver(() => WheelSchemaPosition)
export class WheelSchemaPositionResolver {

  constructor(private readonly wheelSchemaPositionService: WheelSchemaPositionService) {}

  /**
   * QUERY
   */
  @Query(() => [WheelSchemaPosition], { nullable: "items"})
  async wheelSchemaPositions() {
    return await this.wheelSchemaPositionService.findAll();
  }

  @Query(() => WheelSchemaPosition, { nullable: true })
  async wheelSchemaPositionById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.wheelSchemaPositionService.findOne(ident);
  }

  @Query(() => [WheelSchemaPosition], { nullable: true })
  async wheelSchemaPositionsByWheelSchemaId(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.wheelSchemaPositionService.findWheelSchemaPositionByWheelSchemaId(ident);
  }

  
  /**
   * MUTATION
   */
  @Mutation(() => WheelSchemaPosition)
  async createWheelSchemaPosition(
    @Args('createInput') createInput: CreateWheelSchemaPositionInput
  ) {
    return await this.wheelSchemaPositionService.create(createInput);
  }

  @Mutation(() => WheelSchemaPosition)
  async updateWheelSchemaPosition( 
    @Args('ident', { type: () => Int}) ident: number,
    @Args('updateInput') updateInput: UpdateWheelSchemaPositionInput
  ) {
    return await this.wheelSchemaPositionService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteWheelSchemaPosition(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.wheelSchemaPositionService.remove(ident);
  }
}
