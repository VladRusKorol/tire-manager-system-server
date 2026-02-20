'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('building_types', [
      {
        name: 'Закрытый склад', // Капитальное здание, стены, крыша (идеально для новых шин)
      },
      {
        name: 'Производственный цех/Бокс', // Место, где идет работа (РММ, Шиномонтаж)
      },
      {
        name: 'Открытая площадка', // Улица, бетон или грунт (для б/у шин и дисков)
      },
      {
        name: 'Навес/Ангар', // Есть крыша, но может не быть стен или отопления
      },
      {
        name: 'Модульное здание', // Вагончики, контейнеры, мобильные посты
      },
      {
        name: 'Административное здание', // Офис, кабинет, диспетчерская
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('building_types', null, {});
  }
};