'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tire_status_trans', {
      id_tire_status_trans: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      id_tire_status_trans_prev: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'tire_status_trans',
          key: 'id_tire_status_trans'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL' // Если прошлая запись удалена, цепочка просто обрывается
      },
      id_location: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'locations',
          key: 'id_location'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION' // Запрещает удаление локации, если есть транзакции
      },
      id_status: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'statuses',
          key: 'id_status'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION'
      },
      id_tire: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tires',
          key: 'id_tire'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION' // Запрещает удаление шины, если есть история статусов
      },
      id_tire_position: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'tire_positions',
          key: 'id_tire_position'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL' // Если позиция удалена, в транзакции будет NULL
      },
      id_process_event: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'process_events',
          key: 'id_process_event'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION'
      },
      start_timestamp: {
        type: Sequelize.DATE,
        allowNull: false
      },
      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      end_timestamp: {
        type: Sequelize.DATE,
        allowNull: true
      },
      end_date: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      comment: {
        type: Sequelize.STRING,
        allowNull: true
      },
      start_miliage: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      end_miliage: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      duration_miliage: {
        type: Sequelize.INTEGER,
        allowNull: true
      }
    });

    // Индексы для оптимизации
    await queryInterface.addIndex('tire_status_trans', ['id_tire', 'id_status']);
    await queryInterface.addIndex('tire_status_trans', ['start_timestamp']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tire_status_trans');
  }
};