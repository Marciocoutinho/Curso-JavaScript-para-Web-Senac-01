// Este módulo é responsável por validar as tarefas antes de adicioná-las à lista

// Array para armazenar as tarefas
let tarefas = [];

// Chave para localStorage
const CHAVE_STORAGE = "tarefas_app";

/* ===============================
   GERENCIAMENTO DE ARMAZENAMENTO
   =============================== */

// Função para salvar tarefas no localStorage
export function salvarTarefas() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(tarefas));
}

// Função para carregar tarefas do localStorage
export function carregarTarefas() {
  const tarefasSalvas = localStorage.getItem(CHAVE_STORAGE);
  if (tarefasSalvas) {
    tarefas = JSON.parse(tarefasSalvas);
  }
  return tarefas;
}

/* ===============================
   OPERAÇÕES COM TAREFAS
   =============================== */

// Função para adicionar uma nova tarefa
export function adicionarTarefa(texto) {
  const tarefa = {
    id: Date.now(),
    texto: texto,
    concluida: false,
  };

  tarefas.push(tarefa);
  salvarTarefas();
  return tarefa;
}

// Função para validar o texto da tarefa
export function validarTarefa(texto) {
  if (texto.trim() === "") {
    return { valida: false, mensagem: "A tarefa não pode estar vazia." };
  }

  if (texto.length < 3) {
    return {
      valida: false,
      mensagem: "A tarefa deve ter pelo menos 3 caracteres.",
    };
  }

  return { valida: true };
}

// Função para obter todas as tarefas
export function obterTarefas() {
  return tarefas;
}

// Função para marcar uma tarefa como concluída
export function concluirTarefa(id) {
  const tarefa = tarefas.find((t) => t.id === id);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida;
    salvarTarefas();
  }
}

// Função para excluir uma tarefa
export function excluirTarefa(id) {
  tarefas = tarefas.filter((t) => t.id !== id);
  salvarTarefas();
}
