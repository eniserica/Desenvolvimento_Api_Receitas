import { Router } from "express";
import{
    curtirReceita,
    removerCurtida,
    listarCurtidasUsuario,

} from "../controllers/curtidaController.js";
import { autenticar } from "../middleware/auth.js";

const router = Router();

router.post("receitas/curtir/:id", autenticar, curtirReceita);
router.delete("receitas/:id/curtir", autenticar, removerCurtida);
router.get("usuarios/curtidas", autenticar, listarCurtidasUsuario);

export default router;