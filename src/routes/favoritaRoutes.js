import { Router } from "express";
import { 
    listarTodasFavoritas,
    adicionarReceitaFavorita,
    removerReceitaFavorita,
    listarFavoritasUsuario,
    detalhesFavorita
} from "../controllers/favoritaController.js";

import autenticacao from "../middleware/autenticacaoToken.js";
import verificarAdmin from "../middleware/verificarAdmin.js";

const router = Router();

router.get("/admin/favoritas", autenticacao, verificarAdmin, listarTodasFavoritas);
router.post("/favoritas",adicionarReceitaFavorita);
router.delete("/favoritas/:id",removerReceitaFavorita);
router.get("/favoritas", listarFavoritasUsuario);
router.get("/favoritas/:id", detalhesFavorita);


export default router;