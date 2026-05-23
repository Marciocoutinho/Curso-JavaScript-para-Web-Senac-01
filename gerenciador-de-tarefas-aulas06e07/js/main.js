// Este módulo é o ponto de entrada da aplicação, onde a lógica principal é executada

// Importando funções dos módulos de DOM e tarefas
import {
  obterTextoTarefa,
  limparInput,
  renderizarTarefas,
  exibirMensagem
} from "./dom.js";

// Importando funções do módulo de tarefas
import {
  validarTarefa,
  adicionarTarefa,
  obterTarefas
} from "./tarefas.js";

// Selecionando o formulário e adicionando um evento de submit
const form = document.querySelector("#form-tarefa");

// Evento de submit para adicionar uma nova tarefa
form.addEventListener("submit", function (event) {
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