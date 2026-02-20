'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('equipments', {
      // @PrimaryField() -> id_equipment (так как underscored: true)
      id_equipment: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      // @StringField({ allowNull: false, unique: true })
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      // @ForeignKeyField(() => EquipmentType, { field: "id_equipment_type" })
      id_equipment_type: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'equipment_types', // Убедитесь, что имя таблицы совпадает с EquipmentType
          key: 'id_equipment_type',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT', // Обычно для типов оборудования ставится запрет удаления
      },

      // @ForeignKeyField(() => EquipmentModel, { field: "id_equipment_model" })
      id_equipment_model: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'equipment_models', // Убедитесь, что имя таблицы совпадает с EquipmentModel
          key: 'id_equipment_model',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
    });

    // Добавляем индексы для внешних ключей (Sequelize делает это автоматически для FK в некоторых диалектах, но лучше указать явно)
    await queryInterface.addIndex('equipments', ['id_equipment_type']);
    await queryInterface.addIndex('equipments', ['id_equipment_model']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('equipments');
  }
};