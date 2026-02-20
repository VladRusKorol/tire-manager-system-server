'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('equipment_models', {
      // Первичный ключ из декоратора @PrimaryAttr
      id_equipment_model: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // Поле name из @StringAttr
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      // Внешний ключ из @ForeignAttr
      id_wheel_schema: {
        type: Sequelize.INTEGER,
        allowNull: false, // На основе типичного FK (или укажите true, если nullable)
        references: {
          model: 'wheel_schemas', // Имя таблицы (обычно во множественном числе)
          key: 'id_wheel_schema',              // Поле, на которое ссылаемся
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT', // Или CASCADE/SET NULL в зависимости от логики
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('equipment_models');
  }
};