import { TBaseSequelizeColumnOptions } from "./TBaseSequelizeColumnOptions";
import { TGraphQLFieldOptions } from "./TGraphQLFieldOptions";

export type MixOptions<T extends TBaseSequelizeColumnOptions> = T & {
    graphql?: TGraphQLFieldOptions
}