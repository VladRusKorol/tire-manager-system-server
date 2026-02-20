import { InputType } from "@nestjs/graphql";
import { CreateTireCarcasTypeInput } from "./create-tire-carcas-type.input";

@InputType()
export class UpdateTireCarcasTypeInput extends CreateTireCarcasTypeInput {}