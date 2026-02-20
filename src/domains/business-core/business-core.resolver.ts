import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { BusinessCoreService } from "./business-core.service";
import { TireStatusTrans } from "../domain_process/tire-status-trans/entities/tire-status-tran.entity";
import { MoveTireInput } from "./dto/move-tire.input";
import { ITireStatusTrans } from "../domain_process/tire-status-trans/entities/tire-status-tran.entity.interface";

@Resolver()
export class BusinessCoreResolver {
    constructor(
        private readonly businessCoreService: BusinessCoreService
    ){}

    /* 
    ======================================================================= 
    Mutation
    ======================================================================= 
    */
    @Mutation(() => TireStatusTrans)
    moveTire(
        @Args(`moveTireInput`) moveTireInput: MoveTireInput
    ): Promise<ITireStatusTrans> {
        return this.businessCoreService.moveTire(moveTireInput); 
    }
}