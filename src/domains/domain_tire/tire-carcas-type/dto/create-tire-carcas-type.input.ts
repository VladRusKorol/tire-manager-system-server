import { Field, InputType } from "@nestjs/graphql";
import { IsNotEmpty, Length} from "class-validator";


@InputType()
export class CreateTireCarcasTypeInput {
    @Field()
    @IsNotEmpty()
    @Length(3, 20)
    name: string
}