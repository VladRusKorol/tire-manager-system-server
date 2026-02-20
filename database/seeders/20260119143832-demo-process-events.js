'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('process_events', [
      // События для статуса "Новая"
      {
        process_event_name: 'Поступление новой шины на склад',
      },
      {
        process_event_name: 'Регистрация новой шины в системе учёта',
      },

      // События для статуса "В эксплуатации"
      {
        process_event_name: 'Установка шины на технику',
      },
      {
        process_event_name: 'Начало эксплуатации шины',
      },

      // События для статуса "В ремонте"
      {
        process_event_name: 'Обнаружение повреждения шины',
      },
      {
        process_event_name: 'Передача шины в ремонт',
      },
      {
        process_event_name: 'Завершение ремонта шины',
      },

      // События для статуса "На проверке"
      {
        process_event_name: 'Плановая проверка состояния шины',
      },
      {
        process_event_name: 'Проверка шины после ремонта',
      },

      // События для статуса "Списана"
      {
        process_event_name: 'Списание шины по износу',
      },
      {
        process_event_name: 'Списание шины по повреждению',
      },

      // События для статуса "Резерв"
      {
        process_event_name: 'Перевод шины в резерв',
      },
      {
        process_event_name: 'Возврат шины из резерва',
      },

      // Общие события
      {
        process_event_name: 'Инвентаризация шин',
      },
      {
        process_event_name: 'Перемещение шины на другой склад',
      },
      {
        process_event_name: 'Изменение инвентарного номера шины',
      },
    ], {});
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('process_events', null, {});
  },
};

