import {Router} from "express";
import{
    registrarUsuario,
    buscarUsuario,
    buscarTodos
} from "../controllers/usuarioController.js";

const router = Router();

router.post("/registro", registrarUsuario)
router.get("/:id", buscarUsuario)
router.get("/", buscarTodos)


export default router; 