import {
  obterTextoTarefa,
  limparInput,
  adicionarTarefaNaLista,
} from "./dom.js";

// main.js

// Este módulo é responsável por gerenciar a lógica principal do aplicativo de tarefas.
// Ele importa funções do módulo dom.js para manipular o DOM da página e
// adiciona um evento de submit ao formulário para adicionar novas tarefas à lista.

// Seleciona o formulário pelo ID "form-tarefa" e o armazena na variável "form"
const form = document.querySelector("#form-tarefa");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = obterTextoTarefa();

  adicionarTarefaNaLista(texto);
  limparInput();
});
