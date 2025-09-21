import favoritaModel from "../models/favoritaModel.js";
import receitasModel from "../models/receitaModel.js";

export const adicionarReceitaFavorita = async (request, response) => {
  const { 
    receita_id, 
    categoria, 
    observacoes, 
    prioridade, 
    tentativas_preparo } = request.body;
  const {usuario_id} =  request.usuario?.id

  if (!receita_id) {
    response.status(400).json({ mensagem: "Campo receita_id obrigatório" });
    return
  }

  try {
    const receitaJaFavoritada = await favoritaModel.findOne({ where: { usuario_id, receita_id } });
    if (receitaJaFavoritada) {
        response.status(400).json({ mensagem: "Receita já está nos favoritos" });
        return
    }

    const favorita = await favoritaModel.create({
      usuario_id,
      receita_id,
      categoria,
      observacoes,
      prioridade,
      tentativas_preparo,
    });

    response.status(201).json(favorita);
  } catch (error) {
    //erro na tabela 
     if (error.name === "SequelizeUniqueConstraintError") {
      return response.status(400).json({ mensagem: "Receita já está nos favoritos" });
    }
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao adicionar receita aos favoritos" });
  }
};

export const removerReceitaFavorita = async (request, response) => {
  const { id } = request.params;
  const {usuario_id} = req.usuario?.id;

  try {
    const favorita = await favoritaModel.findOne({ where: { id, usuario_id } });
    if (!favorita) {
         response.status(404).json({ mensagem: "Favorita não encontrada" });
         return
         
    }

    await favorita.destroy();
    response.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao remover receita favoritada" });
  }
};

export const listarFavoritasUsuario = async (request, response) => {
  const {usuario_id} =  request.usuario?.id;

  try {
    const favoritasUsuario = await favoritaModel.findAll({
      where: { usuario_id },
      include: [{ model: receitasModel }] 
    });

    response.status(200).json(favoritasUsuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao listar as favoritas do usuario" });
  }
};

export const detalhesFavorita = async (request, response) => {
  const { id } = request.params;
  const usuario_id =  request.usuario?.id

  try {
    const favorita = await favoritaModel.findOne({
      where: { id, usuario_id },
      include: [{ model: receitasModel }]
    });

    if (!favorita){
        response.status(404).json({mensagem: "Favorita não encontrada"})
        return
    } 

    response.status(200).json(favorita);
  } catch (error) {
    console.error(error);
    response.status(500).json({ mensagem: "Erro interno do servidor ao mostrar detalhes da favorita" });
  }
};

///api/admin/favoritas
export const listarTodasFavoritas = async (request, response) => {
  try {
    const favoritas = await favoritaModel.findAll({ include: [{ model: receitasModel }] });
    response.status(200).json(favoritas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao listar todas as favoritas" });
  }
};