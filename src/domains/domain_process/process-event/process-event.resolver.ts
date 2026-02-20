import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { ProcessEventService } from './process-event.service';
import { ProcessEvent } from './entities/process-event.entity';
import { CreateProcessEventInput } from './dto/create-process-event.input';
import { UpdateProcessEventInput } from './dto/update-process-event.input';
import { TireStatusTransDataLoader } from '../tire-status-trans/tire-status-trans.loader';

@Resolver(() => ProcessEvent)
export class ProcessEventResolver {
  constructor(
    private readonly processEventService: ProcessEventService,
    private readonly tireStatusTransDataLoader: TireStatusTransDataLoader
  ) {}

  /**
   * QUERY
   */
  @Query(() => [ProcessEvent], { nullable: "items" })
  async processEvents() {
    return await this.processEventService.findAll();
  }

  @Query(() => ProcessEvent,{ nullable: true })
  async processEventById(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.processEventService.findOne(ident);
  }

  /**
   * MITATION
   */
  @Mutation(() => ProcessEvent)
  async createProcessEvent(
    @Args('createInput') createInput: CreateProcessEventInput
  ) {
    return await this.processEventService.create(createInput);
  }

  @Mutation(() => ProcessEvent)
  async updateProcessEvent(
    @Args('ident', { type: () => Int }) ident: number,
    @Args('updateInput') updateInput: UpdateProcessEventInput
  ) {
    return await this.processEventService.update(ident, updateInput);
  }

  @Mutation(() => Int)
  async deleteProcessEvent(
    @Args('ident', { type: () => Int }) ident: number
  ) {
    return await this.processEventService.remove(ident);
  }

  
  /**
  * RESOLVER_FIELDS
  */
  @ResolveField(()=>Int, {nullable: false})
  async countInTireStatusTrans(
    @Parent() processEvent: ProcessEvent
  ){
    const result = await this.tireStatusTransDataLoader.batchCountTireStatusTransByIdProcessEvents.load(processEvent.idProcessEvent);
    return Number(result.cnt);
  }


}
