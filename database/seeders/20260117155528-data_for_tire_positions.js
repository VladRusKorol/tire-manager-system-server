'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    const positions = [
      // ПЕРЕДНЯЯ ОСЬ (ID 1-2)
      { name: '1-ПЛ (Передняя левая)', sort_index: 1 },
      { name: '2-ПП (Передняя правая)', sort_index: 1 },

      // ЗАДНЯЯ ОСЬ / ВТОРАЯ ОСЬ (ID 3-6)
      { name: '3-ЗЛВш (Задняя левая внешняя)', sort_index: 2 },
      { name: '4-ЗЛВн (Задняя левая внутренняя)', sort_index: 2 },
      { name: '5-ЗПВн (Задняя правая внутренняя)', sort_index: 2 },
      { name: '6-ЗПВш (Задняя правая внешняя)', sort_index: 2 },

      // ТРЕТЬЯ ОСЬ (Для Volvo A60H и Scania) (ID 7-10)
      { name: '7-СЛВш (Средняя левая внешняя)', sort_index: 3 },
      { name: '8-СЛВн (Средняя левая внутренняя)', sort_index: 3 },
      { name: '9-СПВн (Средняя правая внутренняя)', sort_index: 3 },
      { name: '10-СПВш (Средняя правая внешняя)', sort_index: 3 },

      // ВСПОМОГАТЕЛЬНЫЕ
      { name: 'ЗП (Запасная)', sort_index: 10 },
      { name: 'Склад (Демонтирована)', sort_index: 20 },
    ];

    return queryInterface.bulkInsert('tire_positions', positions);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('tire_positions', null, {});
  }
};