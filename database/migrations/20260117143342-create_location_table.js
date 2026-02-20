'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('locations', {
      id_location: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      display_name: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
      },
      id_location_type: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'location_types', // Убедитесь, что имя таблицы совпадает
          key: 'id_location_type',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      id_equipment: {
        type: Sequelize.INTEGER,
        allowNull: true,
        unique: true,
        references: {
          model: 'equipments',
          key: 'id_equipment',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      id_building: {
        type: Sequelize.INTEGER,
        allowNull: true,
        unique: true,
        references: {
          model: 'building',
          key: 'id_building',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
    });

    // Добавляем ограничение CHECK на уровне базы данных
    // Логика: (A NOT NULL AND B NULL) OR (A NULL AND B NOT NULL)
    await queryInterface.sequelize.query(`
      ALTER TABLE locations 
      ADD CONSTRAINT check_equipment_xor_building 
      CHECK ((id_equipment IS NOT NULL AND id_building IS NULL) OR (id_equipment IS NULL AND id_building IS NOT NULL))
    `);
  },

  down: async (queryInterface, Sequelize) => {
    // При откате сначала удаляем ограничение, затем таблицу
    await queryInterface.removeConstraint('locations', 'check_equipment_xor_building');
    await queryInterface.dropTable('locations');
  },
};