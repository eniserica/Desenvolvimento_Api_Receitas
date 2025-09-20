import { conn } from "../config/sequelize.js";
import { DataTypes } from "sequelize";
import bcrypt from "bcryptjs";

export const usuarioModel = conn.define(
    "usuarios",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },

        senha: {
            type: DataTypes.STRING,
            allowNull: false
        },

        endereco:{
            type: DataTypes.STRING,
            allowNull: false
        },
        tipo_usuario: {
            type:DataTypes.ENUM('admin', 'comum'),
            allowNull:false 
        },
        ativo:{
            type: DataTypes.BOOLEAN
        }

    },
    {
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        tableName: 'usuarios',
        hooks: {
        beforeCreate: async (usuario) => {
        if (usuario.senha) {
          const salt = await bcrypt.genSalt(10);
          usuario.senha = await bcrypt.hash(usuario.senha, salt);
        }
      },
      beforeUpdate: async (usuario) => {
        if (usuario.changed("senha")) {
          const salt = await bcrypt.genSalt(10);
          usuario.senha = await bcrypt.hash(usuario.senha, salt);
        }
      },
    },
    }
);

export default usuarioModel;