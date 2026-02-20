'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('process_events', {
      id_process_event: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        field: 'id_process_event',
      },
      process_event_name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        field: 'process_event_name',
      }
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('process_events');
  },
};