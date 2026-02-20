import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TireService } from './tire.service';
import { Tire } from './entities/tire.entity';
import { CreateTireInput } from './dto/create-tire.input';
import { UpdateTireInput } from './dto/update-tire.input';


@Resolver(() => Tire)
export class TireResolver {

  constructor(private readonly tireService: TireService) {}

  /* 
  ======================================================================= 
  Query
  ======================================================================= 
  */
  @Query(() => [Tire], { nullable: "items" })
  async tires(): Promise<Tire[]> {
    return await this.tireService.findAll();
  }

  @Query(() => Tire, {nullable: true})
  tireById(
    @Args('ident', { type: () => Int }) ident: number
  ): Promise<Tire | null> {
    return this.tireService.findOne(ident);
  }

  /* 
  ======================================================================= 
  Mutation
  ======================================================================= 
  */
  @Mutation(() => Tire)
  createTire(
    @Args('createTireInput') createTireInput: CreateTireInput
  ): Promise<Tire> {
    return this.tireService.create(createTireInput);
  }

  @Mutation(() => Tire)
  updateTire(
    @Args('ident', { type: () => Int }) ident: number,
    @Args('updateTireInput') updateTireInput: UpdateTireInput
  ): Promise<Tire> {
    return this.tireService.update(ident, updateTireInput);
  }

  @Mutation(() => Int)
  async deleteTire(
    @Args('ident', { type: () => Int }) ident: number
  ): Promise<number|null> {
    return this.tireService.remove(ident);
  }
}