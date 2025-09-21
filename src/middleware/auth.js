
import jwt from "jsonwebtoken";
import { verificarBlacklist } from "../utils/tokenBlacklist.js";

export const autenticar = (request, response, next) => {
  const token = request.headers["authorization"]?.split(" ")[1];

  if (!token){
     response.status(401).json({ mensagem: "Token não fornecido" });
     return
  } 

  if (verificarBlacklist(token)) {
    response.status(401).json({ mensagem: "Token inválido (logout realizado)" });
    return 
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    request.user = decoded;
    next();
  } catch (error) {
    console.log(error);
    response.status(401).json({ mensagem: "Token inválido ou expirado" });
    return 
  }
};