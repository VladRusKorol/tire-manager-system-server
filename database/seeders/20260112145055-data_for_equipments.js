'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('equipments', [
      {
        // Карьерный самосвал Caterpillar 777G
        name: 'CAT-777-001 (Участок №1)',
        id_equipment_type: 1, 
        id_equipment_model: 1,
      },
      {
        name: 'CAT-777-002 (Участок №1)',
        id_equipment_type: 1,
        id_equipment_model: 1,
      },
      {
        // БелАЗ 7555B
        name: 'BELAZ-7555-104',
        id_equipment_type: 1,
        id_equipment_model: 2,
      },
      {
        // Фронтальный погрузчик Komatsu WA600
        name: 'LOADER-KOM-01',
        id_equipment_type: 2,
        id_equipment_model: 3,
      },
      {
        // Фронтальный погрузчик Caterpillar 988K
        name: 'LOADER-CAT-988-A',
        id_equipment_type: 2,
        id_equipment_model: 4,
      },
      {
        // Шарнирно-сочлененный самосвал Volvo A60H
        name: 'VOLVO-ARTIC-05',
        id_equipment_type: 3,
        id_equipment_model: 5,
      },
      {
        // Спецтранспорт Scania
        name: 'SCANIA-G500-LOGISTIC',
        id_equipment_type: 7,
        id_equipment_model: 6,
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    // Удаляем все записи из таблицы equipments
    await queryInterface.bulkDelete('equipments', null, {});
  }
};
