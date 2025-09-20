import {Router} from "express";
import{
    registrarUsuario,
    buscarUsuario,
    buscarTodos,
    buscarPerfilLogado,
    editarPerfilUsuario,
} from "../controllers/usuarioController.js";

import autenticacao from "../middleware/autenticacaoToken.js";

const router = Router();

router.post("/registro", registrarUsuario)
router.get("/:id", buscarUsuario)
router.get("/", buscarTodos)
router.get("/perfil", autenticacao, buscarPerfilLogado)
router.put("/perfil", editarPerfilUsuario)


export default router; 