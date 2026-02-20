'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('wheel_schema_positions', {
      id_wheel_schema_position: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_wheel_schema: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'wheel_schemas', // Таблица есть в вашем списке
          key: 'id_wheel_schema', 
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      id_tire_position: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tire_positions', // Таблица есть в вашем списке
          key: 'id_tire_position', // Убедитесь, что в tire_positions ключ называется именно так
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('wheel_schema_positions');
  }
};