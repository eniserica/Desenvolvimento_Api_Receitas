import express from  "express";
import cors from "cors";
import {conn} from "./config/sequelize.js"


//Tabelas 
import chefModel from "./models/chefModels.js";

//Rotas 

const app = express();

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

//Usando as rotas

app.get("/", (request, response)=>{
    response.status(200).json({mensagem: "Olá, Mundo"})
})

export default app; 