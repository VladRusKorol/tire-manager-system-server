'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    const locations = [
      // --- Локации для Оборудования (id_location_type = 2) ---
      { display_name: 'CAT-777-001 (Рабочая зона)', id_location_type: 2, id_equipment: 1, id_building: null },
      { display_name: 'CAT-777-002 (Рабочая зона)', id_location_type: 2, id_equipment: 2, id_building: null },
      { display_name: 'BELAZ-7555-104 (Линия)', id_location_type: 2, id_equipment: 3, id_building: null },
      { display_name: 'LOADER-KOM-01 (Погрузка)', id_location_type: 2, id_equipment: 4, id_building: null },
      { display_name: 'LOADER-CAT-988-A (Карьер)', id_location_type: 2, id_equipment: 5, id_building: null },
      { display_name: 'VOLVO-ARTIC-05 (Транзит)', id_location_type: 2, id_equipment: 6, id_building: null },
      { display_name: 'SCANIA-G500 (Логистика)', id_location_type: 2, id_equipment: 7, id_building: null },

      // --- Локации для Зданий (id_location_type = 1) ---
      { display_name: 'Склад КГШ (Сектор A)', id_location_type: 1, id_equipment: null, id_building: 1 },
      { display_name: 'Цех мойки (Бокс 1)', id_location_type: 1, id_equipment: null, id_building: 2 },
      { display_name: 'Площадка Б/У (Зона 1)', id_location_type: 1, id_equipment: null, id_building: 3 },
      { display_name: 'Зимний склад (Сектор Б)', id_location_type: 1, id_equipment: null, id_building: 4 },
      { display_name: 'Шиномонтаж (Пост 1)', id_location_type: 1, id_equipment: null, id_building: 5 },
      { display_name: 'Терминал (Офис)', id_location_type: 1, id_equipment: null, id_building: 6 },
      { display_name: 'Склад БелАЗ (Ангар)', id_location_type: 1, id_equipment: null, id_building: 7 },
    ];

    return queryInterface.bulkInsert('locations', locations.map(loc => ({
      ...loc,
      // Добавляем технические поля, если они есть
      // display_name: loc.display_name
    })));
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('locations', null, {});
  }
};
