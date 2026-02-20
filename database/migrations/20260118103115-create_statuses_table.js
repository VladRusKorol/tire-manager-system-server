'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('statuses', {
      id_status: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      status: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      status_color: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      }
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('statuses');
  }
};
