import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { EquipmentService } from './equipment.service';
import { Equipment } from './entities/equipment.entity';
import { CreateEquipmentInput } from './dto/create-equipment.input';
import { UpdateEquipmentInput } from './dto/update-equipment.input';
import { LocationDataLoader } from '../../location/location.loader';

@Resolver(() => Equipment)
export class EquipmentResolver {

  constructor(
    private readonly equipmentService: EquipmentService
  ) {}

  /**
   * QUERY
   */
  @Query(() => [Equipment], { nullable: "items" })
  async equipments() {
    return await this.equipmentService.findAll();
  }

  @Query(() => Equipment, { nullable: true })
  async equipmentsById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.equipmentService.findOne(ident);
  }

  @Query(() => [Equipment], { nullable: "items" })
  async accessibleEquipments() {
    return await this.equipmentService.findAllAccessibleEquipmentsToCreateLocation();
  }
 
  /**
   * MUTATION
   */
  @Mutation(() => Equipment)
  async createEquipment(
    @Args('createInput') createInput: CreateEquipmentInput
  ) {
    return await this.equipmentService.create(createInput);
  }

  @Mutation(() => Equipment)
  updateEquipment(
    @Args('ident', { type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateEquipmentInput
  ) {
    return this.equipmentService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  deleteEquipment(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return this.equipmentService.remove(ident);
  }


}
