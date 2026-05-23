// dom.js

/* ===============================
   LEITURA DE DADOS DA INTERFACE
   =============================== */

export function obterTextoTarefa() {
  const input = document.querySelector("#input-tarefa");
  return input.value;
}

/* ===============================
   LIMPEZA E CONTROLE DE CAMPOS
   =============================== */

export function limparInput() {
  const input = document.querySelector("#input-tarefa");
  input.value = "";
  input.focus();
}

/* ===============================
   RENDERIZAÇÃO DE TAREFAS
   =============================== */

export function renderizarTarefas(tarefas) {
  const lista = document.querySelector("#lista-tarefas");
  lista.innerHTML = "";

  tarefas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.style.textDecoration = "line-through";
      li.style.opacity = "0.6";
    }

    lista.appendChild(li);
  });
}

/* ===============================
   MENSAGENS AO USUÁRIO (FEEDBACK)
   =============================== */

export function exibirMensagem(mensagem, tipo) {
  let areaMensagem = document.querySelector("#mensagem");

  if (!areaMensagem) {
    areaMensagem = document.createElement("p");
    areaMensagem.id = "mensagem";
    document.body.insertBefore(
      areaMensagem,
      document.querySelector("#lista-tarefas"),
    );
  }

  areaMensagem.textContent = mensagem;

  if (tipo === "erro") {
    areaMensagem.style.color = "red";
  } else {
    areaMensagem.style.color = "green";
  }
}

/* ===============================
   EXIBIÇÃO DE DADOS EXTERNOS (API)
   =============================== */

export function exibirDica(dica) {
  let areaDica = document.querySelector("#dica");

  if (!areaDica) {
    areaDica = document.createElement("p");
    areaDica.id = "dica";
    document.body.appendChild(areaDica);
  }

  if (dica) {
    areaDica.textContent = `💡 Dica do dia: ${dica}`;
  } else {
    areaDica.textContent = "⚠️ Não foi possível carregar a dica externa.";
  }
}
