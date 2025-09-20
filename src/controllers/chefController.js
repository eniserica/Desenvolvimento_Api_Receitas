/**
 * GET    /api/chefs           - Listar todos os chefs
   GET    /api/chefs/:id       - Buscar chef por ID
   POST   /api/chefs           - Criar novo chef -> OK!!!
   PUT    /api/chefs/:id       - Atualizar chef
   DELETE /api/chefs/:id       - Deletar chef
 */

import chefModel from "../models/chefModels.js";

export const cadastrarChef = async(request, response)=>{
    const {nome, biografia, especialidade, experiencia , nacionalidade } = request.body;

    if(!nome){
        response.status(400).json({
            erro: "Campo nome incorreto",
            mensagem: "Nome não pode ser nulo"
        })
        return;
    }
    if(!biografia){
        response.status(400).json({
            erro: "Campo biografia incorreto",
            mensagem: "biografia não pode ser nulo"
        })
        return;
    }
    if(!especialidade){
        response.status(400).json({
            erro: "Campo especialidade incorreto",
            mensagem: "especialidade não pode ser nulo"
        })
        return;
    }
    if(!experiencia){
        response.status(400).json({
            erro: "Campo experiencia incorreto",
            mensagem: "experiencia não pode ser nulo"
        })
        return;
    }
    if(!nacionalidade){
        response.status(400).json({
            erro: "Campo nacionalidade incorreto",
            mensagem: "nacionalidade não pode ser nulo"
        })
        return;
    }

    const chef = {
        nome,
        biografia,
        especialidade,
        experiencia,
        nacionalidade
    };

    try{
        const novoChef = await chefModel.create(chef);
        response.status(201).json({mensagem: "Chef cadastrado com sucesso", novoChef})
    }catch(error){
        console.log(error)
        response.status(500).json({mensagem: "Erro interno do servidor ao cadastrar chef"})
    }
}

export const listarTodosChefs = async(request, response)=>{
    const page = parseInt(request.query.page) || 1;
    const limit = parseInt(request.query.limit) || 10;
    const offset = (page-1) * limit ; 

    try{
        const chefs = await chefModel.findAndCountAll({
            offset,
            limit
        });
        console.log("Total: ", chefs.count);
        console.log("Dados: ", chefs.rows);

        const totalPaginas = Math.ceil(chefs.count / limit)
        response.status(200).json({
            totalPaginas: chefs.count,
            totalPaginas,
            paginaAtual: page,
            chefsPorPagina: limit,
            chefs: chefs.rows,
        });
    }catch(error){
        console.log(error);
        response.status(500).json({mensagem: "Erro interno no servidor ao listar chefs"})
    }
}

export const listarChef = async(request, response)=>{
    const {id} = request.params ;

    if(!id){
        response.status(400).json({
            erro: "Parametro ID incorreto",
            mensagem: "O id não pode ser nulo"
        })
        return
    }

    try{
        const chef = await chefModel.findByPk(id)

        if(!chef){
            response.status(404).json({mensagem: "Chef não existe!"})
            return 
        }

        response.status(200).json(chef);
    }catch(error){
        console.log(error);
        response.status(500).json({mensagem:"Erro interno ao buscar chef"})
    }
}

export const atualizarChef = async(request, response)=>{
    const id = request.params.id ;
    const {nome, biografia, especialidade, experiencia , nacionalidade} = request.body ;

    if(!id){
        response.status(400).json({
            erro: "Parametro ID incorreto",
            mensagem: "O id nao pode ser nulo"
        })
        return
    }

    try{
        const chefSelecionado = await chefModel.findOne({
            where: {id}, 
        })

        if(!chefSelecionado){
            response.status(404).json({mensagem:"Chef não encontrado"})
            return
        }

        if(nome !== undefined){
        chefSelecionado.nome = nome
        }
        if(biografia !== undefined){
        chefSelecionado.biografia = biografia
        }
        if(especialidade !== undefined){
        chefSelecionado.especialidade = especialidade
        }
        if(experiencia !== undefined){
        chefSelecionado.experiencia = experiencia
        }
        if(nacionalidade !== undefined){
        chefSelecionado.nacionalidade = nacionalidade
        }

        await chefSelecionado.save()
        response.status(200).json({mensagem: "Chef atualizado com sucesso!"})
    }catch(error){
        console.log(error)
        response.status(500).json({mensagem: "Erro interno ao atualizar chef"})
    }
}

export const deletarChef = async(request, response)=>{
    const id = request.params.id ;

    if(!id){
        response.status(400).json({
            erro: "Parametro ID incorreto",
            mensagem: "O id não pode ser nulo"
        })
        return
    }

    try{
        const deletarChef = await chefModel.destroy({
            where: {id}
        })

        if(deletarChef === 0){
            response.status(404).json({mensagem: "Chef não encontrado"})
            return
        }

        response.status(204).send()
    }catch(error){
        console.log(error)
        response.status(500).json({mensagem: "Erro interno do servidor ao excluir chef "})
    }
}