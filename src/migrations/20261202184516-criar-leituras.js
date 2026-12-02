'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('leituras', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      livro_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'livros',
          key: 'id'
        },
        onDelete: 'RESTRICT'
      },
      status: {
        type: Sequelize.ENUM('planejo_ler', 'lendo', 'completo', 'dropado'),
        allowNull: false,
        defaultValue: 'planejo_ler'
      },
      progresso: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      nota: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('leituras');
  }
};