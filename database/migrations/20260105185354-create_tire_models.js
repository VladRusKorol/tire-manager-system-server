module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tire_models', {
      id_tire_model: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        unique: true
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      id_tire_brand: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tire_brands',
          key: 'id_tire_brand'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION'
      },
      normal_miliage: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      minimal_miliage: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      id_tire_seasonality_type: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tire_seasonality_types',
          key: 'id_tire_seasonality_type'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION'
      },
      id_tire_size: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tire_sizes',
          key: 'id_tire_size'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION'
      },
      id_tire_carcas_type: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tire_carcas_types',
          key: 'id_tire_carcas_type'
        },
        onUpdate: 'CASCADE',
        onDelete: 'NO ACTION'
      },
      protector_depth: {
        type: Sequelize.INTEGER,
        allowNull: true
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tire_models');
  }
};