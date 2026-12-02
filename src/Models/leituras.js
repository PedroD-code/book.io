const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Livro = require("./livros");

const Leitura = sequelize.define("Leitura", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    livro_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { isInt: true, min: 1 }
    },
    status: {
        type: DataTypes.ENUM("planejo_ler", "lendo", "completo", "dropado"),
        allowNull: false,
        defaultValue: "planejo_ler"
    },
    progresso: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: { isInt: true, min: 0 }
    },
    nota: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: { isInt: true, min: 0, max: 10 }
    }
}, {
    tableName: "leituras"
});

Leitura.belongsTo(Livro, { foreignKey: "livro_id" });
Livro.hasOne(Leitura, { foreignKey: "livro_id" });

module.exports = Leitura;