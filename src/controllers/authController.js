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

export const logout = (request, response) => {
  const token = request.headers["authorization"]?.split(" ")[1];
  if (token) adicionarBlacklist(token);
  response.status(200).json({ mensagem: "Logout realizado com sucesso" });
};

export const refreshToken = (request, response) => {
  const { refreshToken } = request.body;
  if (!refreshToken) {
    response.status(400).json({ mensagem: "Refresh token não fornecido" });
    return
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const accessToken = jwt.sign(
      { id: decoded.id },
      process.env.JWT_SECRET,
      { expiresIn: 15 * 60 }
    );
    response.status(200).json({ accessToken });
  } catch (error) {
    response.status(401).json({ mensagem: "Refresh token inválido ou expirado" });
  }
};