import usuarioModel from "../models/usuarioModel.js"
import bcrypt from 'bcryptjs'

import { request } from "node:http";
import { response } from "express";

// POST   /api/usuarios/registro  - Registrar novo usuário
export const registrarUsuario = async (request, response) => {
    const {nome, email, senha, telefone, endereco, ativo} = request.body
    const tipo_usuario = request.body.tipoUsuario || "comum"

    if(!nome){
        response.status(400).json({mensagem:"nome é obrigatório"})
        return
    }

    if(!email){
        response.status(400).json({mensagem:"email é obrigatório"})
        return
    }

    if(!senha){
        response.status(400).json({mensagem:"senha é obrigatório"})
        return
    }
    if(!telefone){
        response.status(400).json({mensagem:"telefone é obrigatório"})
        return
    }
    if(!endereco){
        response.status(400).json({mensagem:"endereco é obrigatório"})
        return
    }

    const usuarioExistente = await usuarioModel.findOne({ 
        where: { email } 
    });

    if (usuarioExistente) {
        response.status(409).json({ mensagem: "Email já cadastrado" });
        return
    }
    const salt = bcrypt.genSaltSync(12);
    const senhaCrypt = bcrypt.hashSync(senha, salt);

    const usuario = {
        nome, 
        email,
        senha: senhaCrypt, 
        telefone,
        endereco,
        ativo,
        tipo_usuario
    }

    try {
        const novoUsuario = await usuarioModel.create(usuario)
        response.status(201).json(novoUsuario)
    } catch (error) {
        console.log(error)
        response.status(500).json({mensagem:"Erro interno ao cadastrar usuário"})
    }
}

// GET    /api/usuarios/:id       - Buscar usuário por ID (público)
export const buscarUsuario = async (request, response) => {
  const { id } = request.params;

  if (!id) {
    return response.status(400).json({
      mensagem: "Campo 'id' precisa ser preenchido"
    });
  }

  try {
    const usuario = await usuarioModel.findOne({
      where: { id },
      attributes: { exclude: ["senha"] },
    });

    if (!usuario) {
      return response.status(404).json({
        mensagem: "Usuário não encontrado"
      });
    }

    response.status(200).json(usuario);
  } catch (error) {
    console.error(error);
    response.status(500).json({
      mensagem: "Erro interno no servidor"
    });
  }
};

export const buscarTodos = async (request, response) => {
    try {
        
        const usuarios = await usuarioModel.findAll()
        response.status(200).json(usuarios)

    } catch (error) {

        console.log(error)
        response.status(500).json({mensagem: "internal server error"})
        
    }
}

// PUT    /api/usuarios/perfil    - Atualizar perfil
export const editarPerfilUsuario = async (request, response) => {
    const {id} = request.usuario?.id
    const {nome, senha, email} = request.body

    if(!id){
        response.status(400).json({
            erro: "Parametro ID incorreto",
            mensagem:"ID é obrigatório"
        })
        return
    }

    try {
        const usuario = await usuarioModel.findByPk(id)

        if(!usuario){
            response.status(404).json({mensagem:"Usuário não encontrado"})
            return
        }

        if(nome !== undefined){
            usuario.nome = nome
        }
       

        if(email !== undefined){
            usuario.email = email
        }

        if(senha !== undefined){
            usuario.senha = senha
        }

        await usuario.save()
        response.status(200).json({mensagem:"Usuário atualizado"})
    } catch (error) {
        console.log(error)
        response.status(500).json({mensagem:"Erro interno ao atualizar usuário"})
    }
}

// GET    /api/usuarios/perfil    - Buscar perfil do usuário logado
export const buscarPerfilLogado = async (request, response) =>{
    try {
        const usuario = await usuarioModel.findByPk(request.usuario.id, {
            attributes: { exclude: ["senha"] },
        });

        if (!usuario) {
            response.status(404).json({ mensagem: "Usuário não encontrado" });
            return
        }

        response.status(200).json(usuario);
    } catch (error) {
        console.error(error);
        response.status(500).json({ mensagem: "Erro interno do servidor ao buscar perfil do usuario" });
    }
}

