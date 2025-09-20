/**
 * GET    /api/receitas            - Listar todas as receitas
   GET    /api/receitas/:id        - Buscar receita por ID
   GET    /api/receitas?chef=:id   - Filtrar receitas por chef
   POST   /api/receitas            - Criar nova receita
   PUT    /api/receitas/:id        - Atualizar receita
   DELETE /api/receitas/:id        - Deletar receita
 */ 

import { request } from "express";
import receitaModel from "../models/receitaModel.js";

export const cadastrarReceita = async (request, response) => {
    const {
        titulo,
        descricao,
        ingredientes,
        modo_preparo,
        tempo_preparo,
        porcoes,
        dificuldade,
        chefs_id
    } = request.body;

    // Validações 
    if (!titulo) {
        response.status(400).json({ 
            error: "Campo titulo incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!descricao) {
         response.status(400).json({ 
            error: "Campo descricao incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!ingredientes) {
         response.status(400).json({ 
            error: "Campo ingredientes incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!modo_preparo) {
         response.status(400).json({ 
            error: "Campo modo_preparo incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!tempo_preparo) {
         response.status(400).json({ 
            error: "Campo tempo_preparo incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!porcoes) {
        response.status(400).json({ 
            error: "Campo porcoes incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!dificuldade) {
        response.status(400).json({ 
            error: "Campo dificuldade incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }
    if (!chefs_id) {
         response.status(400).json({ 
            error: "Campo chefs_id incorreto", 
            mensagem: "O campo nao pode ser nulo" 
        });
        return
    }


    const receita = {
        titulo,
        descricao,
        ingredientes,
        modo_preparo,
        tempo_preparo,
        porcoes,
        dificuldade,
        chefs_id
    };

    try {
        const novaReceita = await receitaModel.create(receita);
        response.status(200).json(novaReceita);
    } catch (error) {
        console.log(error);
        response.status(500).json({ mensagem: "Erro interno do servidor ao cadastrar receita " });
    }
};
  
export const buscarReceita = async (request, response) => {
    const { id } = request.params

    if (!id) {
        response.status(400).json({ 
            mensagem: "Parametro ID incorreto" 
        })
        return 
    }

    try {

        const receita = await receitaModel.findByPk(id)
        res.status(200).json(receita)

    } catch (error) {
        console.log(error)
        res.status(500).json({ mensagem: "Erro interno do servidor ao buscar receita por id " })
    }
};

export const buscarTodasReceitas = async (request, response) => {
    const page = parseInt(request.query.page) || 1
    const limit = parseInt(request.query.limit) || 10;

    const offset = (page-1) *limit;

    try{
        const receitas = await receitaModel.findAndCountAll({offset, limit});
        console.log("Total: ", receitas.count);
        console.log("Dados: ", receitas.rows);

        const totalPaginas = Math.ceil(receitas.count/limit)
        response.status(200).json({
            totalPaginas: receitas.count,
            totalPaginas,
            paginaAtual: page,
            receitasPorPagina:limit,
            receitas: receitas.rows,
        });
    }catch(error){
        console.log(error)
        response.status(500).json({mensagem: "Erro interno do servidor ao listar todas as receitas"})
    };
};


export const buscarReceitaChef = async (request, response) => {
    const { chefs_id } = request.query;

    if (!chefs_id) {
        response.status(400).json({ 
            mensagem: "Parametro chefs_id incorreto" 
        });
        return 
    }

    try {
        const receitas = await receitaModel.findAll({
            where: { chefs_id }
        });

        if (receitas.length === 0) {
            response.status(404).json({ 
                mensagem: "Nenhuma receita encontrada para este chef" 
            }); return 
        }

        response.status(200).json(receitas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: "Erro interno do servidor ao buscar receita por chef" });
    }
};

export const atualizarReceita = async (request, response) => {
    const { id } = request.params
    const { titulo, descricao, ingredientes, modo_preparo, tempo_preparo, porcoes, dificuldade, chefs_id } = request.body

    try {

        const receitaSelecionada = await receitaModel.findOne({where: {id}})

        if(!receitaSelecionada){
            response.status(404).json({
                mensagem: "Receita nao encontrada"
            })
        }

        if(titulo !== undefined){
            receitaSelecionada.titulo = titulo 
        }
        if(descricao !== undefined){
            receitaSelecionada.descricao = descricao 
        }
        if(ingredientes !== undefined){
            receitaSelecionada.ingredientes = ingredientes 
        }
        if(modo_preparo !== undefined){
            receitaSelecionada.modo_preparo = modo_preparo 
        }
        if(tempo_preparo !== undefined){
            receitaSelecionada.tempo_preparo = tempo_preparo 
        }
        if(porcoes !== undefined){
            receitaSelecionada.porcoes = porcoes 
        }
        if(dificuldade !== undefined){
            receitaSelecionada.dificuldade = dificuldade 
        }
        if(chefs_id !== undefined){
            receitaSelecionada.chefs_id = chefs_id 
        }

        await receitaSelecionada.save()
        response.status(200).json({mensagem: "Receita atualizada com sucesso!"})
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensagem: "Erro interno do servidor ao atualizar uma receita" })
    }
};

export const deletarReceita = async (request, response) => {
    const { id } = request.params

    try {

        const receitas = await receitaModel.findByPk(id)

        if (!id) {
            response.status(400).json({ mensagem: 'Parametro ID incorreto' })
            return 
        }


        await receitaModel.destroy({
            where: { id: receitas.id }
        });

        response.status(204).send();

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: 'Erro interno do servidor ao deletar uma receita' });
    }
};

//ROTAS DE IMAGENS
export const cadastrarImagemReceita = async (request, response) => {
  const { id } = request.params;
  const { filename, path } = request.file;

  if (!id) {
    response.status(400).json({ mensagem: "O Id é obrigatório" });
    return;
  }

  try {
    const receita = await receitaModel.findByPk(id);

    if (!receita) {
      response.status(404).json({ mensagem: "Receita não existe" });
      return;
    }

    receita.imagem_receita = filename;
    receita.imagem_url = path;

    await receita.save();

    response.status(200).json({ mensagem: "Imagem cadastrada", receita });
  } catch (error) {
    console.log(error);
    response.status(500).json({ mensagem: "Erro interno ao cadastrar imagem da receita" });
  }
};

export const buscarImagemReceita = async (request, response) => {
  const { filename } = request.params;

  if (!filename) {
    response.status(400).json({ mensagem: "parâmetro filename é obrigatório" });
    return;
  }

  try {
    const receita = await receitaModel.findOne({
      where: {
        imagem_receita: filename,
      },
    });

    if (!receita) {
      response.status(404).json({ mensagem: "Receita não encontrada" });
      return;
    }

    const caminhoImagem = path.join(__dirname, "../../public/receitas", filename);

    //validação

    response.status(200).sendFile(caminhoImagem);
  } catch (error) {
    console.log(error)
    response.status(500).json({mensagem: "Erro interno ao buscar imagem da receita"})
  }
};

export const deletarImagemReceita = async (request, response) => {
  const { id } = request.params;

  //validar a informação
  if (!id) {
    response.status(400).json({ mensagem: "O ID é obrigatório" });
    return;
  }

  try {
    const receita = await receitaModel.findByPk(id);
    const imagemURLDaReceita = receita.imagem_url
    console.log(imagemURLDaReceita)
    if (!receita) {
      response.status(404).json({ mensagem: "Receita não encontrado" });
      return;
    }

    if (receita.imagem_receita === "filename") {
      response.status(500).json({ mensagem: "Essa receita não possui imagem" });
      return;
    }

    if (imagemURLDaReceita === "caminhoDaImagem"){
      response.status(404).json({mensagem: "Essa receita não pode deletar a imagem"})
      return
    }

    const caminhoDaImagemNaPastaPublic = path.join(
      __dirname,
      "../../public/receitas",
      receita.imagem_capa
    );

    if (existsSync(caminhoDaImagemNaPastaPublic)) {
      unlinkSync(caminhoDaImagemNaPastaPublic);
    }

    receita.imagem_receita = "filename";
    receita.imagem_url = "caminhoDaImagem" ; 


    await receita.save()
    response.status(200).json({mensagem:"Imagem da receita removida"})

  } catch (error) {
    console.log(error)
    response.status(500).json({mensagem: "Erro interno do servidor ao deletar a imagem da receita"})
  }
};