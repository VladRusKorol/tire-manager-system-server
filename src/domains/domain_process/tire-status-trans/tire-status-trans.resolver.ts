import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TireStatusTransService } from './tire-status-trans.service';
import { TireStatusTrans } from './entities/tire-status-tran.entity';
import { CreateTireStatusTranInput } from './dto/create-tire-status-tran.input';
import { UpdateTireStatusTranInput } from './dto/update-tire-status-tran.input';

@Resolver(() => TireStatusTrans)
export class TireStatusTransResolver {

  constructor(private readonly tireStatusTransService: TireStatusTransService) {}

  /**
   * QUERY
   */
  @Query(() => [TireStatusTrans], { nullable: "items" })
  async tireStatusTranses() {
    return await this.tireStatusTransService.findAll();
  }

  @Query(() => TireStatusTrans,  { nullable: true })
  async tireStatusTransById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.tireStatusTransService.findOne(ident);
  }

  @Query(() => [TireStatusTrans],  { nullable: "items" })
  async tireStatusTransByIdTire(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.tireStatusTransService.findAllByIdTire(ident);
  }
  /**
   * MITATION
   */
  @Mutation(() => TireStatusTrans)
  async createTireStatusTrans(
    @Args('createInput') createInput: CreateTireStatusTranInput
  ) {
    return await this.tireStatusTransService.create(createInput);
  }

  @Mutation(() => TireStatusTrans)
  async updateTireStatusTrans(
    @Args('ident', {type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateTireStatusTranInput
  ) {
    return await this.tireStatusTransService.update(ident, updateInput);
  }

  @Mutation(() => TireStatusTrans)
  async deleteTireStatusTran(@Args('ident', {type: () => Int }) ident: number) {
    return this.tireStatusTransService.remove(ident);
  }
}
