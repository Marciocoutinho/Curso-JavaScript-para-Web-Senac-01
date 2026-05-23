// Este módulo é responsável por gerenciar a autenticação do usuário

// Credenciais corretas
const USUARIO_CORRETO = "Marcio";
const SENHA_CORRETA = "tarefa123";
const CHAVE_AUTH = "usuario_autenticado";

/* ===============================
   VALIDAÇÃO DE LOGIN
   =============================== */

export function validarLogin(usuario, senha) {
  if (usuario === USUARIO_CORRETO && senha === SENHA_CORRETA) {
    return { valido: true, mensagem: "" };
  }

  return {
    valido: false,
    mensagem: "Usuário ou senha incorretos.",
  };
}

/* ===============================
   GERENCIAMENTO DE SESSÃO
   =============================== */

export function salvarAutenticacao() {
  localStorage.setItem(CHAVE_AUTH, "true");
}

export function removerAutenticacao() {
  localStorage.removeItem(CHAVE_AUTH);
}

export function estaAutenticado() {
  return localStorage.getItem(CHAVE_AUTH) === "true";
}
