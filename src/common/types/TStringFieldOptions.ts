import { TBaseSequelizeColumnOptions } from "./TBaseSequelizeColumnOptions";

export type TStringFieldOptions = TBaseSequelizeColumnOptions & {
    /**
     * Длинна строки
     */
    length? : number
}