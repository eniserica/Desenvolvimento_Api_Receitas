import { 
    atualizarReceita, 
    buscarReceita, 
    buscarReceitaChef, 
    buscarTodasReceitas, 
    cadastrarReceita, 
    deletarReceita,

} from "../controllers/receitaController.js"
import { Router } from "express"

const router = Router()

router.post("/",  cadastrarReceita)
router.get('/:id', buscarReceita)
router.get('/', buscarTodasReceitas)
router.put('/:id', atualizarReceita)
router.delete('/:id', deletarReceita)
router.get('/chef/filtro', buscarReceitaChef)



export default router;