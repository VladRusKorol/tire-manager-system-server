'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('building', [
      {
        name: 'Центральный склад КГШ (Закрытый)',
        id_building_type: 1, // Закрытый склад
      },
      {
        name: 'Цех первичного осмотра и мойки',
        id_building_type: 2, // Производственный цех/Бокс
      },
      {
        name: 'Площадка для хранения б/у каркасов',
        id_building_type: 3, // Открытая площадка
      },
      {
        name: 'Склад зимнего хранения №2',
        id_building_type: 4, // Навес/Ангар
      },
      {
        name: 'Мобильный пункт шиномонтажа',
        id_building_type: 5, // Модульное здание
      },
      {
        name: 'Офис логистического терминала',
        id_building_type: 6, // Административное здание
      },
      {
        name: 'Склад спецтехники (БелАЗ)',
        id_building_type: 1, // Закрытый склад
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    // Удаляем все записи из таблицы building при откате сида
    await queryInterface.bulkDelete('building', null, {});
  }
};
