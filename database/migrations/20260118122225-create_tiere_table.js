'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tires', {
      id_tire: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      serial_number: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      id_tire_model: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tire_models', // Имя таблицы, на которую ссылаемся (обычно во множественном числе)
          key: 'id_tire_model', // Первичный ключ в таблице tire_models
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      entry_system_data: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      entry_system_miliage: {
        type: Sequelize.INTEGER, // Или DOUBLE/FLOAT в зависимости от требований к точности пробега
        allowNull: false,
      },
      current_miliage: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      disposal_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tires');
  },
};