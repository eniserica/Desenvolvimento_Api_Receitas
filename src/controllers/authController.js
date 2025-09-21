import usuarioModel from "../models/usuarioModel.js";
import jwt from "jsonwebtoken";
import { adicionarBlacklist } from "../util/tokenBlackList.js";
import bcrypt from "bcryptjs";
import createUserToken from "../helpers/create-user-token.js";

const ACCESS_TOKEN_EXPIRES = 15 * 60; 
const REFRESH_TOKEN_EXPIRES = 7 * 24 * 60 * 60;

export const login = async (request, response) => {
  const {email, senha} = request.body

    if (!email) {
        res.status(400).json({ mensagem: "email é obrigatorio" });
        return;
    }
    if (!senha) {
        res.status(400).json({ mensagem: "senha é obrigatorio" });
        return;
    }

    try {
        const usuario = await usuarioModel.findOne({
            where: {
                email
            }
        })

        if(!usuario){
            response.status(404).json({ mensagem: "e-mail não encontrado" });
            return;
        }

        const compararSenha= bcrypt.compareSync(senha, usuario.senha)
        if(!compararSenha){
            response.status(404).json({mensagem: "Senha incorreta"})
            return
        }

        await createUserToken(usuario, request, response)
       
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem: "Erro interno do servido ao fazer o login"})
    }
};

export const verificarToken = (request, response) => {
  const token = request.headers["authorization"]?.split(" ")[1];
  if (!token) {
    response.status(400).json({ mensagem: "Token não fornecido" });
    return 
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    response.status(200).json({ valido: true });
  } catch (error) {
    console.log(error);
    response.status(401).json({ valido: false, mensagem: "Token inválido ou expirado" });
  }
};