import { DataTypes } from "sequelize";
import { conn } from "../config/sequelize.js";
import receitaModel from "./receitaModel.js";
import usuarioModel from "./usuarioModel.js";

export const favoritaModel = conn.define(
    "favoritas",
    {   
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        categoria:{
            type: DataTypes.STRING,
            allowNull: false
        },
        observacoes:{
            type: DataTypes.STRING,
            allowNull: false
        },
        prioridade: {
            type:DataTypes.ENUM('baixa', 'media', 'alta'),
            allowNull:false 
        },
        tentativas_preparo:{
            type: DataTypes.INTEGER,
            allowNull: false
        },
        data_adicionada:{
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        usuario_id:{
            type: DataTypes.UUID,
            references:{
                model: usuarioModel,
                key: 'id'
            }
        },
        receita_id:{
            type: DataTypes.UUID,
            references:{
                model: receitaModel,
                key: 'id'
            }
        }
    },
    {
        timestamps: true,
        tableName: 'favoritas',
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
)

export default favoritaModel;