import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { EquipmentModelService } from './equipment-model.service';
import { EquipmentModel } from './entities/equipment-model.entity';
import { CreateEquipmentModelInput } from './dto/create-equipment-model.input';
import { UpdateEquipmentModelInput } from './dto/update-equipment-model.input';
import { Equipment } from '../equipment/entities/equipment.entity';
import { EquipmentDataLoader } from '../equipment/equipment.loader';

@Resolver(() => EquipmentModel)
export class EquipmentModelResolver {

  constructor(
    private readonly equipmentModelService: EquipmentModelService,
    private readonly equipmentDataLoader: EquipmentDataLoader
  ) {}

  /**
   * QUERY
   */
  @Query(() => [EquipmentModel], { nullable: "items" })
  async equipmentModels() {
    return await this.equipmentModelService.findAll();
  }

  @Query(() => EquipmentModel, { nullable: true })
  async equipmentModelById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return this.equipmentModelService.findOne(ident);
  }

  /**
   * MUTATION
   */
  @Mutation(() => EquipmentModel)
  async createEquipmentModel(
    @Args('createInput') createInput: CreateEquipmentModelInput
  ) {
    return await this.equipmentModelService.create(createInput);
  }

  @Mutation(() => EquipmentModel)
  async updateEquipmentModel(
    @Args('ident', {type: ()=> Int}) ident: number,
    @Args('updateInput') updateInput: UpdateEquipmentModelInput
  ) {
    return await this.equipmentModelService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteEquipmentModel(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.equipmentModelService.remove(ident);
  }

  /**
   * RESOLVER_FIELD
   */
  @ResolveField(()=>[Equipment], {nullable: "items"})
  async equipments(
    @Parent() equipmentModel: EquipmentModel
  ){
    return await this.equipmentDataLoader.batchEquipmentsByEquipmentModels.load(equipmentModel.idEquipmentModel)
  }
}
