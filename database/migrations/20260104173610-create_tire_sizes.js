'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tire_sizes', {
      // Первичный ключ с учетом field: "id_tire_size"
      id_tire_size: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      // Уникальное поле размера
      size: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      // Поля типа FLOAT
      width: {
        type: Sequelize.FLOAT,
        allowNull: true
      },
      profile: {
        type: Sequelize.FLOAT,
        allowNull: true
      },
      diametr: {
        type: Sequelize.FLOAT,
        allowNull: true
      }
    });

    // Дополнительный индекс для ускорения поиска по размеру (опционально, так как unique уже создает индекс)
    await queryInterface.addIndex('tire_sizes', ['size']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tire_sizes');
  }
};
