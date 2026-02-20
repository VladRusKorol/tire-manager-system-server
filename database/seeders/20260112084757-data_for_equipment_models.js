'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('equipment_models', [
      {
        name: 'Caterpillar 777G',
        id_wheel_schema: 1, // 4x2 (2+2) - Карьерный самосвал
      },
      {
        name: 'BelAZ 7555B',
        id_wheel_schema: 1, // 4x2 (2+2) - Карьерный самосвал
      },
      {
        name: 'Komatsu WA600-8',
        id_wheel_schema: 2, // 4x4 (2+2) - Фронтальный погрузчик
      },
      {
        name: 'Caterpillar 988K',
        id_wheel_schema: 2, // 4x4 (2+2) - Фронтальный погрузчик
      },
      {
        name: 'Volvo A60H',
        id_wheel_schema: 3, // 6x4 (2+4) - Тяжелый самосвал (сочлененный)
      },
      {
        name: 'Scania G500 XT 6x4',
        id_wheel_schema: 3, // 6x4 (2+4) - Тяжелый самосвал
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    // Удаляем все записи из таблицы моделей
    await queryInterface.bulkDelete('equipment_models', null, {});
  }
};
