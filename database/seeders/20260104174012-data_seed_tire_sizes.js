'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('tire_sizes', [
      {
        size: '27.00R49', // Карьерные самосвалы (БелАЗ, Caterpillar)
        width: 685.0,     // ~27 дюймов в мм
        profile: 80.0,
        diametr: 49.0,
      
      },
      {
        size: '33.00R51', // Сверхтяжелые самосвалы
        width: 840.0,
        profile: 80.0,
        diametr: 51.0,

      },
      {
        size: '40.00-57', // Диагональная шина для очень большой спецтехники
        width: 1015.0,
        profile: 95.0,
        diametr: 57.0,

      },
      {
        size: '23.5R25',  // Фронтальные погрузчики
        width: 595.0,
        profile: 80.0,
        diametr: 25.0,

      },
      {
        size: '18.00-25', // Портовая техника / Ричстакеры
        width: 495.0,
        profile: 90.0,
        diametr: 25.0,

      },
      {
        size: '46/90R57', // Современная маркировка КГШ
        width: 1170.0,
        profile: 90.0,
        diametr: 57.0,

      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tire_sizes', null, {});
  }
};