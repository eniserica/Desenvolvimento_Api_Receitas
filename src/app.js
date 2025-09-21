import express from  "express";
import cors from "cors";
import {conn} from "./config/sequelize.js"

import path from "node:path";
import { fileURLToPath } from "node:url";

//Tabelas 
import "./models/associacoes.js";

//Rotas 
import chefRoutes from "./routes/chefRoutes.js"
import receitaRoutes from "./routes/receitaRoutes.js"
import usuarioRoutes from "./routes/usuarioRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import curtidaRoutes from "./routes/curtidaRoutes.js"

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    })
);

app.use(express.json())

conn
  .sync()
  .then(() => {
    console.log("Banco de dados conectado 😎");
  })
  .catch((error) => console.log(error));

app.use(express.urlencoded({extended: true})) 

app.use("/public", express.static(path.join(__dirname, '../public')))

//Usando as rotas
app.use("/api/chefs", chefRoutes);
app.use("/api/receitas", receitaRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/", curtidaRoutes);

app.get("/", (request, response)=>{
    response.status(200).json({mensagem: "Olá, Mundo"})
})


export default app; 