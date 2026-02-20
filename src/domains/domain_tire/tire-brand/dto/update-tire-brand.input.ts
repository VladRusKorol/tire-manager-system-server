import { InputType, PartialType } from "@nestjs/graphql";
import { CreateTireBrandInput } from "./create-tire-brand.input";

@InputType()
export class UpdateTireBrandInput extends PartialType(CreateTireBrandInput){}