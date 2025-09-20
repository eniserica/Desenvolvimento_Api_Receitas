import {Router} from "express";
import { cadastrarChef, listarTodosChefs, listarChef, atualizarChef, deletarChef } from "../controllers/chefController.js";


const router = Router();

router.post("/", cadastrarChef);
router.get("/", listarTodosChefs);
router.get("/:id", listarChef);
router.put("/:id", atualizarChef);
router.delete("/:id", deletarChef)

export default router;