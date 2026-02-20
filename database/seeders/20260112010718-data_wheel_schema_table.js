'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('wheel_schemas', [
      {
        name: '4x2 (2+2) - Карьерный самосвал', // 2 передних, 2 сдвоенных задних
      },
      {
        name: '4x4 (2+2) - Фронтальный погрузчик',
      },
      {
        name: '6x4 (2+4) - Тяжелый самосвал',
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('wheel_schemas', null, {});
  }
};