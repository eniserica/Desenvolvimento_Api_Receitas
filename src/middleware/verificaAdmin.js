export default function verificarAdmin(request, response, next) {
  
    if (request.usuario && ( request.usuario.tipo_usuario === "admin")) {
        return next();
    }
    return response.status(403).json({ mensagem: "Acesso restrito a administradores" });
}