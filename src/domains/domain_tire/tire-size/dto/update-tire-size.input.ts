import { Field, Float, InputType, PartialType } from "@nestjs/graphql";
import { CreateTireSizeInput } from "./create-tire-size.input";
import { IsOptional } from "class-validator";

@InputType()
export class UpdateTireSizeInput extends PartialType(CreateTireSizeInput) {}