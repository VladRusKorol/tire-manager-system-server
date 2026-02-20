export type TBaseSequelizeColumnOptions = {
    /**
     * Может ли поле быть NULL в БД
     */
    allowNull?: boolean;
    /**
     * Уникальное ли поле (создаст UNIQUE индекс)
     */
    unique?: boolean;
    /**
     * Значение по умолчанию в БД
     */
    defaultValue?: any;
    /**
     * Комментарий к колонке в БД (для документации)
     */
    comment?: string;
    /**
     * Имя поля в БД, если отличается от имени свойства
     */
    field?: string;
    /**
     * Является ли первичным ключом
     */
    primaryKey?: boolean;
    /**
     *  Автоинкремент (для ID)
     */
    autoIncrement?: boolean;
    /**
     *  Валидация Sequelize (isEmail, len, и т.д.)
     */   
    validate?: Record<string, any>;
}