'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('building', {
      // idBuilding -> id_building
      id_building: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      // name
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      // idBuildingType -> id_building_type (Foreign Key)
      id_building_type: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'building_types', // Название целевой таблицы (обычно в единственном или множественном числе, проверьте вашу БД)
          key: 'id_building_type'              // Поле в целевой таблице, на которое ссылаемся
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('building');
  }
};
