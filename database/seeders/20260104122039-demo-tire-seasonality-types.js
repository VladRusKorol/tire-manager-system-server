'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('tire_seasonality_types', [
      { name: 'Летняя' },
      { name: 'Зимняя' },
      { name: 'Всесезонная' },
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tire_seasonality_types', null, {});
  }
};
