import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { WheelSchemaService } from './wheel-schema.service';
import { WheelSchema } from './entities/wheel-schema.entity';
import { CreateWheelSchemaInput } from './dto/create-wheel-schema.input';
import { UpdateWheelSchemaInput } from './dto/update-wheel-schema.input';
import { EquipmentModelDataLoader } from '../equipment-model/equipment-model.loader';
import { EquipmentModel } from '../equipment-model/entities/equipment-model.entity';
import { WheelSchemaPosition } from 'src/domains/domain_position/wheel-schema-position/entities/wheel-schema-position.entity';
import { WheelSchemaPositionDataLoader } from 'src/domains/domain_position/wheel-schema-position/wheel-schema-position.loader';

@Resolver(() => WheelSchema)
export class WheelSchemaResolver {

  constructor(
    private readonly wheelSchemaService: WheelSchemaService,
    private readonly equipmentModelDataLoader: EquipmentModelDataLoader,
    private readonly wheelSchemaPositionDataLoader: WheelSchemaPositionDataLoader
  ) {}

  /**
   * QUERY
   */
  @Query(() => [WheelSchema], { nullable: "items" })
  async wheelSchemas() {
    return await this.wheelSchemaService.findAll();
  }

  @Query(() => WheelSchema, { nullable: true })
  async wheelSchemasById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.wheelSchemaService.findOne(ident);
  }
  /**
   * MUTATION
   */
  @Mutation(() => WheelSchema)
  async createWheelSchema(
    @Args('createInput') createInput: CreateWheelSchemaInput
  ) {
    return await this.wheelSchemaService.create(createInput);
  }

  @Mutation(() => WheelSchema)
  async updateWheelSchema(
    @Args('ident',{ type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateWheelSchemaInput
  ) {
    return await this.wheelSchemaService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteWheelSchema(
    @Args('ident', { type: () => ID }) ident: number
  ) {
    return await this.wheelSchemaService.remove(ident);
  }

  /**
   * RESOLVER_FIELDS
   */
  @ResolveField(()=>[EquipmentModel],{nullable: "items"})
  async equipmentModels(
    @Parent() wheelSchema: WheelSchema
  ){
    return await this.equipmentModelDataLoader.batchEquipmentModelsByWheelSchemas.load(wheelSchema.idWheelSchema)
  }

  @ResolveField(()=>[WheelSchemaPosition],{nullable: "items"})
  async wheelSchemaPosition(
    @Parent() wheelSchema: WheelSchema
  ){
    return await this.wheelSchemaPositionDataLoader.batchwheelSchemaPositionsByWheelSchemas.load(wheelSchema.idWheelSchema)
  }


}
