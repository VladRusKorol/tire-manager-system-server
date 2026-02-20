'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date('2026-01-22T10:00:00Z');

    const transactions = [
      // --- CAT-777-001 (Location 1, Schema 1: 4x2, Positions 1-6)
      ...[1, 2, 3, 4, 5, 6].map(id => ({
        id_location: 1, id_status: 2, id_tire: id, id_tire_position: id,
        id_process_event: 4, start_timestamp: new Date('2025-10-10T08:00:00Z'),
        start_date: '2025-10-10', start_miliage: 0, id_tire_status_trans_prev: null
      })),

      // --- CAT-777-002 (Location 2, Schema 1: 4x2, Positions 1-6)
      ...[23, 24, 25, 26, 27, 28].map((tireId, index) => ({
        id_location: 2, id_status: 2, id_tire: tireId, id_tire_position: index + 1,
        id_process_event: 4, start_timestamp: new Date('2026-01-15T09:00:00Z'),
        start_date: '2026-01-15', start_miliage: 15000, id_tire_status_trans_prev: null
      })),

      // --- LOADER-KOM-01 (Location 4, Schema 2: 4x4, Positions 1,2,3,6)
      ...[
        {t: 7, p: 1}, {t: 8, p: 2}, {t: 9, p: 3}, {t: 10, p: 6}
      ].map(item => ({
        id_location: 4, id_status: 2, id_tire: item.t, id_tire_position: item.p,
        id_process_event: 4, start_timestamp: new Date('2025-05-15T07:00:00Z'),
        start_date: '2025-05-15', start_miliage: 0, id_tire_status_trans_prev: null
      })),

      // --- LOADER-CAT-988-A (Location 5, Schema 2: 4x4, Positions 1,2,3,6)
      ...[
        {t: 11, p: 1}, {t: 12, p: 2}, {t: 21, p: 3}, {t: 22, p: 6}
      ].map(item => ({
        id_location: 5, id_status: 2, id_tire: item.t, id_tire_position: item.p,
        id_process_event: 4, start_timestamp: new Date('2025-11-20T08:00:00Z'),
        start_date: '2025-11-20', start_miliage: 80000, id_tire_status_trans_prev: null
      })),

      // --- Склад КГШ (Location 8, Reserve)
      {
        id_location: 8, id_status: 6, id_tire: 34, id_tire_position: 12,
        id_process_event: 12, start_timestamp: new Date('2025-12-28T12:00:00Z'),
        start_date: '2025-12-28', start_miliage: 5000, id_tire_status_trans_prev: null
      },

      // --- Площадка Б/У (Location 10, Списана)
      // Для наглядности оставим одну закрытую запись без предка
      {
        id_location: 10, id_status: 5, id_tire: 33, id_tire_position: 12,
        id_process_event: 10, start_timestamp: new Date('2025-01-10T08:00:00Z'),
        start_date: '2025-01-10', start_miliage: 40000, 
        end_timestamp: new Date('2026-01-05T15:00:00Z'), end_date: '2026-01-05',
        end_miliage: 65000, duration_miliage: 25000, id_tire_status_trans_prev: null
      }
    ];

    return queryInterface.bulkInsert('tire_status_trans', transactions);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('tire_status_trans', null, {});
  }
};