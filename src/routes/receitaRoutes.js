import { 
    atualizarReceita, 
    buscarReceita, 
    buscarReceitaChef, 
    buscarTodasReceitas, 
    cadastrarReceita, 
    deletarReceita,
    cadastrarImagemReceita,
    buscarImagemReceita,
    deletarImagemReceita

} from "../controllers/receitaController.js"
import { Router } from "express"
import { imageUpload } from "../middleware/imageUpload.js";

const router = Router()

router.post("/",  cadastrarReceita)
router.get('/:id', buscarReceita)
router.get('/', buscarTodasReceitas)
router.put('/:id', atualizarReceita)
router.delete('/:id', deletarReceita)
router.get('/chef/filtro', buscarReceitaChef)

//ROTAS DAS IMAGENS
router.post("/:id/imagem", imageUpload.single('imagem'), cadastrarImagemReceita);
router.get("/upload/livros/:filename", buscarImagemReceita)
router.delete("/:id/imagem", deletarImagemReceita)

export default router;