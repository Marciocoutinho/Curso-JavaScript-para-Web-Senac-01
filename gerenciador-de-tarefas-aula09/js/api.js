// Este módulo é responsável por buscar uma dica de um serviço externo.

// Função para traduzir texto para português usando API gratuita
async function traduzirParaPortugues(texto) {
  try {
    const resposta = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt`,
    );

    if (!resposta.ok) {
      throw new Error("Erro ao traduzir texto.");
    }

    const dados = await resposta.json();

    // Verifica se a tradução foi bem-sucedida
    if (dados.responseStatus === 200) {
      return dados.responseData.translatedText;
    }

    return texto; // Retorna o texto original se a tradução falhar
  } catch (erro) {
    console.error("Erro na tradução:", erro);
    return texto; // Retorna o texto original em caso de erro
  }
}

// A função buscarDica faz uma requisição para a API de dicas e retorna a dica obtida.
export async function buscarDica() {
  try {
    const resposta = await fetch("https://api.adviceslip.com/advice");

    if (!resposta.ok) {
      throw new Error("Erro ao buscar dica externa.");
    }

    const dados = await resposta.json();
    const dicaEmIngles = dados.slip.advice;

    // Traduzir a dica para português
    const dicaEmPortugues = await traduzirParaPortugues(dicaEmIngles);

    return dicaEmPortugues;
  } catch (erro) {
    return null;
  }
}
