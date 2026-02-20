'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('tire_seasonality_types', {
      id_tire_seasonality_type: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('tire_seasonality_types');
  }
};
