import { conn } from "../config/sequelize.js";
import { DataTypes } from "sequelize";
import usuarioModel from "./usuarioModel.js";
import receitaModel from "./receitaModel.js";

const curtidaModel = conn.define(
  "curtidas",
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
  },
  {
    tableName: "curtidas",
    createdAt: "created_at",
    updatedAt: false, 
  }
);



export default curtidaModel;