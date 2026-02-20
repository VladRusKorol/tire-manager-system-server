'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    return queryInterface.bulkInsert('statuses', [
      { status: 'Новая', status_color: '#00FF00' },          // В запасе
      { status: 'В эксплуатации', status_color: '#0000FF' }, // На машине
      { status: 'В ремонте', status_color: '#FFFF00' },      // На вулканизации
      { status: 'На проверке', status_color: '#FFA500' },    // Ожидает дефектовки
      { status: 'Списана', status_color: '#FF0000' },        // Утиль
      { status: 'Резерв', status_color: '#808080' }          // Б/У годная
    ]);
  },
  down: async (queryInterface) => {
    return queryInterface.bulkDelete('statuses', null, {});
  }
};
