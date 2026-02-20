'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('location_types', [
      {
        name: 'Здание',
      },
      {
        name: 'Автомобиль', // В условии было "Автомобиль", в коде "Автомобиль" (или "Авто" по смыслу)
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('location_types', null, {});
  }
};
