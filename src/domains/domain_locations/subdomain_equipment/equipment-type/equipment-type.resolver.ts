import { Resolver, Query, Mutation, Args, Int, ID, ResolveField, Parent } from '@nestjs/graphql';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentType } from './entities/equipment-type.entity';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import { Equipment } from '../equipment/entities/equipment.entity';
import { EquipmentDataLoader } from '../equipment/equipment.loader';

@Resolver(() => EquipmentType)
export class EquipmentTypeResolver {
  
  constructor(
    private readonly equipmentTypeService: EquipmentTypeService,
    private readonly equipmentDataLoader: EquipmentDataLoader
  ) {}

  /* 
  ======================================================================= 
  Query
  ======================================================================= 
  */
  @Query(() => [EquipmentType], { nullable: "items" })
  async equipmentTypes() {
    return await this.equipmentTypeService.findAll();
  }

  @Query(() => EquipmentType, { nullable: true })
  async equipmentTypeById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.equipmentTypeService.findOne(ident);
  }

  /* 
  ======================================================================= 
  Mutation
  ======================================================================= 
  */
  @Mutation(() => EquipmentType)
  async createEquipmentType(
    @Args('createInput') createInput: CreateEquipmentTypeInput
  ) {
    return await this.equipmentTypeService.create(createInput);
  }

  @Mutation(() => EquipmentType)
  async updateEquipmentType(
    @Args('ident', { type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateEquipmentTypeInput
  ) {
    return await this.equipmentTypeService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteEquipmentType(
    @Args('ident', { type: () => ID }) ident: number
  ) {
    return await this.equipmentTypeService.remove(ident);
  }

  /* 
  ======================================================================= 
  ResolveField
  ======================================================================= 
  */
  @ResolveField(()=>[Equipment], {nullable: "items"})
  async equipments(
    @Parent() equipmentType: EquipmentType 
  ){
    return await this.equipmentDataLoader.batchEquipmentsByEquipmentTypes.load(equipmentType.idEquipmentType)
  }
  
}
