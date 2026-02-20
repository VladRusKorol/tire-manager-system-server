'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tires = [];

    /**
     * @param modelId - ID модели
     * @param prefix - Префикс серийника
     * @param count - Кол-во в партии
     * @param date - Дата ввода в систему
     * @param entryMiliage - Пробег ПРИ ПОСТАНОВКЕ (для Б/У > 0)
     * @param currentMiliage - Текущий общий пробег
     */
    const createBatch = (modelId, prefix, count, date, entryMiliage, currentMiliage) => {
      for (let i = 1; i <= count; i++) {
        tires.push({
          serial_number: `${prefix}-${String(i).padStart(3, '0')}`,
          id_tire_model: modelId,
          entry_system_data: date,
          entry_system_miliage: entryMiliage,
          current_miliage: currentMiliage + Math.floor(Math.random() * 300),
          is_active: true,
          disposal_date: null,
        });
      }
    };

    // --- НОВЫЕ ШИНЫ (введены с нуля) ---
    createBatch(1, 'MICH-XDR3-NEW', 6, '2025-10-10', 0, 15000); 
    createBatch(10, 'BRID-RL53-NEW', 6, '2025-05-15', 0, 45000);
    createBatch(15, 'BKT-SR47-NEW', 4, '2026-01-10', 0, 500); // Совсем свежие (Январь 2026)

    // --- Б/У ШИНЫ (Введены в систему уже с пробегом) ---
    
    // Партия Michelin (модель 12), куплены или переданы с другого участка с пробегом 30к
    createBatch(12, 'MICH-XQS-USED', 4, '2025-06-20', 30000, 55000);

    // Партия Bridgestone (модель 14), "докатка", введены с огромным пробегом 80к
    createBatch(14, 'BRID-VSDL-USED', 2, '2025-11-20', 80000, 92000);

    // Партия Белшина (модель 6), введена в 2026 году как Б/У фонд
    createBatch(6, 'BEL-170-USED', 6, '2026-01-15', 15000, 16200);

    // Модель 8 Magna, введена с пробегом 10к
    createBatch(8, 'MAG-RIG-USED', 4, '2025-03-01', 10000, 42000);

    // --- ОДИНОЧНЫЕ ЗАПИСИ И СПИСАННЫЕ ---
    
    // Шина, которая была введена как Б/У и уже списана
    tires.push({
      serial_number: 'OLD-TR-001-DISP',
      id_tire_model: 7,
      entry_system_data: '2025-01-10',
      entry_system_miliage: 40000,
      current_miliage: 65000, // Достигла лимита
      is_active: false,
      disposal_date: '2026-01-05',
    });

    // Редкая модель (11), введена как Б/У
    tires.push({
      serial_number: 'ADV-E3-USED-99',
      id_tire_model: 11,
      entry_system_data: '2025-12-28',
      entry_system_miliage: 5000,
      current_miliage: 7800,
      is_active: true,
      disposal_date: null,
    });

    await queryInterface.bulkInsert('tires', tires, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tires', null, {});
  }
};
