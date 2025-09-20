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
    } = req.body;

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
        res.status(200).json(novaReceita);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: "Erro interno do servidor ao cadastrar receita " });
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

export const buscarReceitaChef = async (req, res) => {
    const { chefs_id, titulo, dificuldade, tempoMin, tempoMax } = req.query;

    try {
        if (!chefs_id) {
            return res.status(400).json({ mensagem: "ID do chef não fornecido" });
        }

        const where = { chefs_id };

        if (titulo) {
            where.titulo = { [Op.like]: `%${titulo}%` };
        }

        if (dificuldade) {
            where.dificuldade = dificuldade;
        }

        if (tempoMin || tempoMax) {
            where.tempoPreparo = {};
            if (tempoMin) where.tempoPreparo[Op.gte] = tempoMin;
            if (tempoMax) where.tempoPreparo[Op.lte] = tempoMax;
        }

        const receitas = await receitaModel.findAll({
            where,
            order: [["titulo", "ASC"]] // Ordenação opcional
        });

        if (receitas.length === 0) {
            return res.status(404).json({ mensagem: "Nenhuma receita encontrada com os filtros fornecidos" });
        }

        res.status(200).json(receitas);

    } catch (error) {
        console.error("Erro ao buscar receitas por chef:", error);
        res.status(500).json({ mensagem: "Erro interno do servidor" });
    }
};

export const atualizarReceita = async (req, res) => {
    const { id } = req.params
    const { titulo, descricao, ingredientes, modoPreparo, tempoPreparo, porcoes, dificuldade, chefs_id } = req.body

    try {

        const receitas = await receitaModel.findByPk(id)


        if (!titulo) {
            res.status(400).json({
                error: "preencha o campo titulo",
                mensagem: "Erro de campo"
            })
            return
        }

        if (!descricao) {
            res.status(400).json({
                error: "preencha o campo descricao",
                mensagem: "Erro de campo"
            })
            return
        }
        if (!modoPreparo) {
            res.status(400).json({
                error: "preencha o campo modo de preparo",
                mensagem: "Erro de campo"
            })
            return
        }
        if (!tempoPreparo) {
            res.status(400).json({
                error: "preencha o campo tempo experiencia",
                mensagem: "Erro de campo"
            })
        }
        if (!dificuldade) {
            res.status(400).json({
                error: "preencha o campo dificuldades",
                mensagem: "Erro de campo"
            })
            return
        }
        if (!chefs_id) {
            res.status(400).json({
                error: "preencha o campo chef id",
                mensagem: "Erro de campo"
            })
            return
        }
        if (!porcoes) {
            res.status(400).json({
                error: "preencha o campo porcoes",
                mensagem: "Erro de campo"
            })
            return
        }

        receitas.titulo = titulo
        receitas.descricao = descricao
        receitas.ingredientes = ingredientes
        receitas.modoPreparo = modoPreparo
        receitas.tempoPreparo = tempoPreparo
        receitas.porcoes = porcoes
        receitas.dificuldade = dificuldade
        receitas.chefs_id = chefs_id

        await receitas.save()

        res.status(200).json(receitas)

    } catch (error) {
        console.log(error)
        res.status(500).json({ mensagem: "Internal server error" })
    }
};

export const deletarReceita = async (req, res) => {
    const { id } = req.params

    try {

        const receitas = await receitaModel.findByPk(id)

        if (!id) {
            return res.status(400).json({ mensagem: 'id invalido' })
        }


        await receitasModel.destroy({
            where: { id: receitas.id }
        });

        res.status(204).send();
        console.log(`receita com id ${id} deletado com sucesso!👍`)

    } catch (error) {
        console.error("Erro ao buscar receitas:", error);
        res.status(500).json({ mensagem: 'Erro interno do servidor' });
    }
};