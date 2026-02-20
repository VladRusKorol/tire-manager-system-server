'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('equipment_types', [
      {
        name: 'Карьерный самосвал', // Например: БелАЗ, Caterpillar
      },
      {
        name: 'Фронтальный погрузчик', // Тяжелые погрузчики КГШ
      },
      {
        name: 'Шарнирно-сочлененный самосвал',
      },
      {
        name: 'Подземная погрузочно-доставочная машина (ПДМ)',
      },
      {
        name: 'Грейдер / Скрепер',
      },
      {
        name: 'Колесный бульдозер',
      },
      {
        name: 'Тягач / Спецтранспорт',
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    // Удаление данных при откате
    await queryInterface.bulkDelete('equipment_types', null, {});
  }
};