'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    const wheelSchemaPositions = [
      // --- СХЕМА 1: 4x2 (Карьерный самосвал: БелАЗ 7555, CAT 777) ---
      // 2 спереди, 4 сзади (спарка)
      { id_wheel_schema: 1, id_tire_position: 1 }, // 1-ПЛ
      { id_wheel_schema: 1, id_tire_position: 2 }, // 2-ПП
      { id_wheel_schema: 1, id_tire_position: 3 }, // 3-ЗЛВш
      { id_wheel_schema: 1, id_tire_position: 4 }, // 4-ЗЛВн
      { id_wheel_schema: 1, id_tire_position: 5 }, // 5-ЗПВн
      { id_wheel_schema: 1, id_tire_position: 6 }, // 6-ЗПВш

      // --- СХЕМА 2: 4x4 (Фронтальный погрузчик: Komatsu WA600, CAT 988) ---
      // По 1 колесу на каждой оси (всего 4)
      { id_wheel_schema: 2, id_tire_position: 1 }, // 1-ПЛ
      { id_wheel_schema: 2, id_tire_position: 2 }, // 2-ПП
      { id_wheel_schema: 2, id_tire_position: 3 }, // 3-ЗЛВш (используется как задняя левая)
      { id_wheel_schema: 2, id_tire_position: 6 }, // 6-ЗПВш (используется как задняя правая)

      // --- СХЕМА 3: 6x4 (Тяжелый транспорт: Volvo A60H, Scania G500) ---
      // 2 спереди, 4 на средней оси, 4 на задней (всего 10 позиций)
      { id_wheel_schema: 3, id_tire_position: 1 },  // 1-ПЛ
      { id_wheel_schema: 3, id_tire_position: 2 },  // 2-ПП
      { id_wheel_schema: 3, id_tire_position: 7 },  // 7-СЛВш
      { id_wheel_schema: 3, id_tire_position: 8 },  // 8-СЛВн
      { id_wheel_schema: 3, id_tire_position: 9 },  // 9-СПВн
      { id_wheel_schema: 3, id_tire_position: 10 }, // 10-СПВш
      { id_wheel_schema: 3, id_tire_position: 3 },  // 3-ЗЛВш
      { id_wheel_schema: 3, id_tire_position: 4 },  // 4-ЗЛВн
      { id_wheel_schema: 3, id_tire_position: 5 },  // 5-ЗПВн
      { id_wheel_schema: 3, id_tire_position: 6 },  // 6-ЗПВш
    ];

    // Вызываем bulkInsert для добавления данных в таблицу
    return queryInterface.bulkInsert('wheel_schema_positions', wheelSchemaPositions, {});
  },

  down: async (queryInterface) => {
    // Убедитесь, что имя таблицы соответствует вашей базе данных
    return queryInterface.bulkDelete('wheel_schema_positions', null, {});
  }
};