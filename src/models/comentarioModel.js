import { conn } from "../config/sequelize.js";
import { DataTypes } from "sequelize";
import usuarioModel from "./usuarioModel.js";
import receitaModel from "./receitaModel.js";

const comentarioModel = conn.define(
  "comentarios",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    usuario_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    receita_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    texto: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    avaliacao: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 1,
        max: 5,
      },
    },
    aprovado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    }

  },
  {
    tableName: "comentarios",
    createdAt: "created_at",
    updatedAt: "updated_at"
  }
);



export default comentarioModel;