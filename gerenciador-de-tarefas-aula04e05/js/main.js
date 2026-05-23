// Este módulo é o ponto de entrada da aplicação, onde a lógica principal é executada

// Importamos as funções do módulo dom.js para manipular o DOM da página
import {
  obterTextoTarefa,
  limparInput,
  adicionarTarefaNaLista,
  exibirMensagem
} from "./dom.js";

// Importamos a função de validação do módulo tarefas.js para validar as tarefas 
// antes de adicioná-las
import { validarTarefa } from "./tarefas.js";


// Selecionamos o formulário de tarefa e adicionamos um listener para o evento 
// de submit
const form = document.querySelector("#form-tarefa");

// Quando o formulário for submetido, executamos a função para validar e adicionar
// a tarefa à lista
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = obterTextoTarefa();
  const resultado = validarTarefa(texto);

  if (!resultado.valida) {
    exibirMensagem(resultado.mensagem, "erro");
    return;
  }

  adicionarTarefaNaLista(texto);
  exibirMensagem("Tarefa adicionada com sucesso!", "sucesso");
  limparInput();
});