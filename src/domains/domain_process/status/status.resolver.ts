import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { StatusService } from './status.service';
import { Status } from './entities/status.entity';
import { CreateStatusInput } from './dto/create-status.input';
import { UpdateStatusInput } from './dto/update-status.input';
import { TireStatusTransDataLoader } from '../tire-status-trans/tire-status-trans.loader';

@Resolver(() => Status)
export class StatusResolver {
  constructor(
    private readonly statusService: StatusService,
    private readonly tireStatusTransDataLoader: TireStatusTransDataLoader
  ) {}

  /**
   * QUERY
   */
  @Query(() => [Status], { nullable: "items" })
  async statuses() {
    return await this.statusService.findAll();
  }

  @Query(() => Status, { nullable: true })
  async statusById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.statusService.findOne(ident);
  }

  /**
   * MITATION
   */
  @Mutation(() => Status)
  async createStatus(
    @Args('createInput') createInput: CreateStatusInput
  ) {
    return await this.statusService.create(createInput);
  }

  @Mutation(() => Status)
  async updateStatus(
    @Args('ident', { type: ()=> Int}) ident: number,
    @Args('updateInput') updateInput: UpdateStatusInput
  ) {
    return await this.statusService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteStatus(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.statusService.remove(ident);
  }

  /**
    * RESOLVER_FIELDS
    */
    @ResolveField(()=>Int, {nullable: false})
    async countInTireStatusTrans(
      @Parent() status: Status
    ){
      const result = await this.tireStatusTransDataLoader.batchCountTireStatusTransByIdStatuses.load(status.idStatus);
      return Number(result.cnt);
    }
  
}
