const { DataTypes } = require('sequelize');
const sequelize = require('../bd');

const Estudante = sequelize.define('Estudante', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Estudante;