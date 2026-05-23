// Este módulo é responsável por validar as tarefas antes de adicioná-las à lista

// Função para validar o texto da tarefa, garantindo que não esteja vazio e tenha
// um comprimento mínimo de ao menos 3 caracteres
export function validarTarefa(texto) {
  if (texto.trim() === "") {
    return {
      valida: false,
      mensagem: "A tarefa não pode estar vazia.",
    };
  }

  if (texto.length < 3) {
    return {
      valida: false,
      mensagem: "A tarefa deve ter pelo menos 3 caracteres.",
    };
  }

  return {
    valida: true,
    mensagem: "Tarefa válida.",
  };
}
