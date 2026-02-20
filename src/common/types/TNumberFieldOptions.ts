import { TBaseSequelizeColumnOptions } from "./TBaseSequelizeColumnOptions";

export type TNumberFieldOptions = TBaseSequelizeColumnOptions & {
    /**
     * Беззнаковое число (INT UNSIGNED)
     */
    //unsigned?: boolean;
    /**
     * Заполнение нулями (INT(10) ZEROFILL)
     */
    //zerofill?: boolean; 
}