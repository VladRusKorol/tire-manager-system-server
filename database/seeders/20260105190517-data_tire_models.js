'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('tire_models', [
      {
        name: 'XDR 3',
        id_tire_brand: 1, 
        normal_miliage: 100000,
        minimal_miliage: 60000,
        id_tire_seasonality_type: 3, 
        id_tire_size: 1, // 27.00R49
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 80
      },
      {
        name: 'VRPS',
        id_tire_brand: 2, 
        normal_miliage: 110000,
        minimal_miliage: 70000,
        id_tire_seasonality_type: 3,
        id_tire_size: 2, // 33.00R51
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 91
      },
      {
        name: 'RM-4B+',
        id_tire_brand: 3, 
        normal_miliage: 95000,
        minimal_miliage: 55000,
        id_tire_seasonality_type: 1, 
        id_tire_size: 6, // 46/90R57
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 98
      },
      {
        name: 'EARTHMAX SR 45',
        id_tire_brand: 4, 
        normal_miliage: 45000,
        minimal_miliage: 25000,
        id_tire_seasonality_type: 3,
        id_tire_size: 4, // 23.5R25
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 45
      },
      {
        name: 'ContiRT20',
        id_tire_brand: 5, 
        normal_miliage: 40000,
        minimal_miliage: 20000,
        id_tire_seasonality_type: 1,
        id_tire_size: 5, // 18.00-25
        id_tire_carcas_type: 2, // Диагональный
        protector_depth: 65
      },
      {
        name: 'Ф-170 (Бел-170)',
        id_tire_brand: 7, 
        normal_miliage: 80000,
        minimal_miliage: 40000,
        id_tire_seasonality_type: 3,
        id_tire_size: 3, // 40.00-57
        id_tire_carcas_type: 2, // Диагональный
        protector_depth: 95
      },
      {
        name: 'TB598S',
        id_tire_brand: 9, 
        normal_miliage: 60000,
        minimal_miliage: 30000,
        id_tire_seasonality_type: 3,
        id_tire_size: 1, // 27.00R49
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 75
      },
      {
        name: 'M-RIGID',
        id_tire_brand: 10, 
        normal_miliage: 85000,
        minimal_miliage: 45000,
        id_tire_seasonality_type: 3,
        id_tire_size: 2, // 33.00R51
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 88
      },
      {
        name: 'ETOT',
        id_tire_brand: 11, 
        normal_miliage: 50000,
        minimal_miliage: 25000,
        id_tire_seasonality_type: 3,
        id_tire_size: 4, // 23.5R25
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 42
      },
      {
        name: 'RL-53',
        id_tire_brand: 2, 
        normal_miliage: 120000,
        minimal_miliage: 80000,
        id_tire_seasonality_type: 1,
        id_tire_size: 6, // 46/90R57
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 105
      },
      {
        name: 'E-3/L-3',
        id_tire_brand: 12, 
        normal_miliage: 35000,
        minimal_miliage: 15000,
        id_tire_seasonality_type: 3,
        id_tire_size: 5, // 18.00-25
        id_tire_carcas_type: 2, // Диагональный
        protector_depth: 40
      },
      {
        name: 'X Quarry S',
        id_tire_brand: 1, 
        normal_miliage: 90000,
        minimal_miliage: 50000,
        id_tire_seasonality_type: 1,
        id_tire_size: 1, // 27.00R49
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 70
      },
      {
        name: 'Bel-161',
        id_tire_brand: 7, 
        normal_miliage: 75000,
        minimal_miliage: 35000,
        id_tire_seasonality_type: 3,
        id_tire_size: 2, // 33.00R51
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 85
      },
      {
        name: 'VSDL',
        id_tire_brand: 2, 
        normal_miliage: 130000,
        minimal_miliage: 90000,
        id_tire_seasonality_type: 3,
        id_tire_size: 3, // 40.00-57
        id_tire_carcas_type: 2, // Диагональный
        protector_depth: 110
      },
      {
        name: 'Earthmax SR 47',
        id_tire_brand: 4, 
        normal_miliage: 55000,
        minimal_miliage: 30000,
        id_tire_seasonality_type: 3,
        id_tire_size: 1, // 27.00R49
        id_tire_carcas_type: 1, // Радиальный
        protector_depth: 78
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tire_models', null, {});
  }
};
