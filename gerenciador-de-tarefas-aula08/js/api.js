// Este módulo é responsável por buscar uma dica de um serviço externo.

// A função buscarDica faz uma requisição para a API de dicas e retorna a dica obtida.
export async function buscarDica() {
  try {
    const resposta = await fetch("https://api.adviceslip.com/advice");

    if (!resposta.ok) {
      throw new Error("Erro ao buscar dica externa.");
    }

    const dados = await resposta.json();
    return dados.slip.advice;
  } catch (erro) {
    return null;
  }
}
