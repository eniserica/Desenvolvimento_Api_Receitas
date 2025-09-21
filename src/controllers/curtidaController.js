import curtidaModel from "../models/curtidaModel.js";
import receitaModel from "../models/receitaModel.js";
import { Op } from "sequelize";

export const curtirReceita = async (request, response) => {
  const { id: receita_id } = request.params;
  const usuario_id = request.usuario?.id;

  try {
    const jaCurtiu = await curtidaModel.findOne({ where: { usuario_id, receita_id } });
    if (jaCurtiu) {
         response.status(400).json({ mensagem: "Receita já curtida" });
         return
    }

    const curtida = await curtidaModel.create({ usuario_id, receita_id });
    response.status(201).json(curtida);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao curtir" });
  }
};

export const removerCurtida = async (request, response) => {
  const { id: receita_id } = request.params;
  const usuario_id = request.usuario.id;

  try {
    const curtida = await curtidaModel.findOne({ where: { usuario_id, receita_id } });
    if (!curtida) {
         response.status(404).json({ mensagem: "Curtida não encontrada" });
         return
    }

    await curtida.destroy();
    response.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao remover curtida" });
  }
};

export const listarCurtidasUsuario = async (request, response) => {
  const usuario_id = request.usuario?.id;

  try {
    const curtidas = await curtidaModel.findAll({
      where: { usuario_id },
      include: [{ model: receitaModel }],
      order: [["created_at", "DESC"]],
    });

    response.status(200).json(curtidas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro interno do servidor ao listar curtidas do usuario" });
  }
};

export const receitasPopulares = async (request, response) => {
  try {
    const curtidas = await curtidaModel.findAll({
      attributes: [
        "receita_id",
        [curtidaModel.sequelize.fn("COUNT", curtidaModel.sequelize.col("receita_id")), "totalCurtidas"]
      ],
      group: ["receita_id"],
      order: [[curtidaModel.sequelize.fn("COUNT", curtidaModel.sequelize.col("receita_id")), "DESC"]],
      include: [{ model: receitaModel }],
    });

    response.status(200).json(curtidas);
  } catch (error) {
    console.error(error);
    response.status(500).json({ mensagem: "Erro interno do servidor ao mostrar receitas mais curtidasS" });
  }
};