'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('tire_carcas_types', [
      {
        name: 'Радиальный' // В модели указано number, но в БД и DataType — String
      },
      {
        name: 'Диагональный'
      },
      {
        name: 'Смешанный'
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tire_carcas_types', null, {});
  }
};
