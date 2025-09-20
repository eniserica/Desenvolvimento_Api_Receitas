import jwt from "jsonwebtoken";

const senhaToken = "SENHASUPERSEGURA";
export default function autenticacao(request, response, next) {
    const autenticacaoHeader = request.headers.authorization;
    if (!autenticacaoHeader) {
        response.status(400).json({ mensagem: "Token não fornecido" });
        return
    }

    const [, token] = autenticacaoHeader.split(" ");
    try {
        const decoded = jwt.verify(token, senhaToken);
        request.usuario = { id: decoded.id }; 
        next();
    } catch (error) {
        response.status(500).json({ mensagem: "Token inválido" });
        return
    }
}