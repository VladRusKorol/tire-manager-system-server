import { CreateProcessEventInput } from './create-process-event.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateProcessEventInput extends PartialType(CreateProcessEventInput) {}
