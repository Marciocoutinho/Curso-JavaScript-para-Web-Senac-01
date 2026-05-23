// dom.js

// Este módulo é responsável por manipular o DOM (Document Object Model) da página.
// Ele contém funções para obter o texto da tarefa, limpar o campo de input e
// adicionar uma tarefa à lista.
// Essa função é exportada para ser utilizada em outros módulos, como o main.js.
export function obterTextoTarefa() {
  const input = document.querySelector("#input-tarefa");
  // Seleciona o elemento de input pelo ID "input-tarefa"
  // e o armazena na variável "input"
  return input.value;
  // Retorna o valor do input, que é o texto da tarefa digitada pelo usuário
}

// Esta função é exportada para ser utilizada em outros módulos, como o main.js.
// Ela é responsável por limpar o campo de input após a tarefa ser adicionada à lista.
export function limparInput() {
  document.querySelector("#input-tarefa").value = "";
}

// Esta função é exportada para ser utilizada em outros módulos, como o main.js.
// Ela é responsável por adicionar uma nova tarefa à lista de tarefas na página.
// O parâmetro "texto" é o texto da tarefa que será adicionada à lista.
export function adicionarTarefaNaLista(texto) {
  const lista = document.querySelector("#lista-tarefas");

  const li = document.createElement("li");
  li.textContent = texto;

  lista.appendChild(li);
}
