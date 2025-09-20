import jwt from "jsonwebtoken"

const senhaToken = "SENHASUPERSEGURA"

const createUserToken = async(usuario, request, response)=>{
   
    const token = jwt.sign(
        {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            papel: usuario.papel,
        },
        senhaToken,
        {
            expiresIn: '12h'
        }
    );
    response.status(200).json({mensagem: "Voce está logado", token, usuarioId: usuario.id})
};

export default createUserToken;