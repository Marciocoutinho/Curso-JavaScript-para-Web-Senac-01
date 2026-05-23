// Este módulo é o ponto de entrada da aplicação, onde a lógica principal é executada

// Importação das funções dos outros módulos
import {
  obterTextoTarefa,
  limparInput,
  renderizarTarefas,
  exibirMensagem,
  exibirDica,
} from "./dom.js";

// Importação das funções de tarefas
import {
  validarTarefa,
  adicionarTarefa,
  obterTarefas,
  concluirTarefa,
  excluirTarefa,
  carregarTarefas,
} from "./tarefas.js";

// Importação da função para buscar dica
import { buscarDica } from "./api.js";

// Importação das funções de autenticação
import {
  validarLogin,
  salvarAutenticacao,
  removerAutenticacao,
  estaAutenticado,
} from "./auth.js";

// Seleção dos elementos principais
const telaLogin = document.querySelector("#tela-login");
const app = document.querySelector("#app");
const formLogin = document.querySelector("#form-login");
const erroLogin = document.querySelector("#erro-login");
const formTarefa = document.querySelector("#form-tarefa");
const btnLogout = document.querySelector("#btn-logout");

/* ===============================
   GERENCIAMENTO DE LOGIN
   =============================== */

function mostrarTelaLogin() {
  telaLogin.style.display = "flex";
  app.style.display = "none";
}

function mostrarAplicacao() {
  telaLogin.style.display = "none";
  app.style.display = "block";
}

// Evento de submit do formulário de login
formLogin.addEventListener("submit", function (event) {
  event.preventDefault();

  const usuario = document.querySelector("#usuario").value;
  const senha = document.querySelector("#senha").value;

  const resultado = validarLogin(usuario, senha);

  if (!resultado.valido) {
    erroLogin.textContent = resultado.mensagem;
    return;
  }

  // Login bem-sucedido
  erroLogin.textContent = "";
  salvarAutenticacao();
  iniciarAplicacao();
  mostrarAplicacao();

  // Limpar formulário
  document.querySelector("#usuario").value = "";
  document.querySelector("#senha").value = "";
});

// Evento de logout
btnLogout.addEventListener("click", function () {
  removerAutenticacao();
  mostrarTelaLogin();
});

/* ===============================
   GERENCIAMENTO DA APLICAÇÃO
   =============================== */

// Função para iniciar a aplicação, buscando uma dica e exibindo-a
async function iniciarAplicacao() {
  // Carregar tarefas salvas do localStorage
  carregarTarefas();
  renderizarTarefas(obterTarefas());

  // Buscar e exibir dica
  const dica = await buscarDica();
  exibirDica(dica);
}

// Evento de submit do formulário para adicionar uma nova tarefa
formTarefa.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = obterTextoTarefa();
  const resultado = validarTarefa(texto);

  if (!resultado.valida) {
    exibirMensagem(resultado.mensagem, "erro");
    return;
  }

  adicionarTarefa(texto);
  renderizarTarefas(obterTarefas());
  exibirMensagem("Tarefa adicionada com sucesso!", "sucesso");
  limparInput();
});

// Evento de delegação para os botões de tarefas
document.addEventListener("click", function (event) {
  const btnConcluir = event.target.closest(".btn-concluir");
  const btnExcluir = event.target.closest(".btn-excluir");

  if (btnConcluir) {
    const id = Number(btnConcluir.dataset.id);
    concluirTarefa(id);
    renderizarTarefas(obterTarefas());
  }

  if (btnExcluir) {
    const id = Number(btnExcluir.dataset.id);
    excluirTarefa(id);
    renderizarTarefas(obterTarefas());
    exibirMensagem("Tarefa excluída com sucesso!", "sucesso");
  }
});

/* ===============================
   VERIFICAÇÃO DE AUTENTICAÇÃO
   =============================== */

// Ao carregar a página, verificar se o usuário está autenticado
if (estaAutenticado()) {
  iniciarAplicacao();
  mostrarAplicacao();
} else {
  mostrarTelaLogin();
}
