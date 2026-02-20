import { FieldOptions } from "@nestjs/graphql";

/**
 * Partial<FieldOptions> включает все стандартные опции @Field() декоратора
 */
export type TGraphQLFieldOptions = Partial<FieldOptions> & {
    /**
     * Может ли поле быть null в GraphQL схеме
     */
    nullable?: boolean;
    /**
     * Описание поля в GraphQL схеме (документация)
     */
    description?: string;
}