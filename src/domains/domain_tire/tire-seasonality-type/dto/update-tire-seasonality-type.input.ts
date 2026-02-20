import { InputType, PartialType } from "@nestjs/graphql";
import { CreateTireSeasonalityTypeInput } from "./create-tire-seasonality-type.input";

@InputType()
export class UpdateTireSeasonalityTypeInput extends PartialType(CreateTireSeasonalityTypeInput){}