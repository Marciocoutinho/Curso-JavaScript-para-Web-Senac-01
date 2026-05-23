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
    li.className = "tarefa-item";
    li.dataset.id = tarefa.id;

    // Container para o texto da tarefa
    const textoContainer = document.createElement("span");
    textoContainer.className = "tarefa-texto";
    textoContainer.textContent = tarefa.texto;

    if (tarefa.concluida) {
      textoContainer.style.textDecoration = "line-through";
      textoContainer.style.opacity = "0.6";
      li.classList.add("concluida");
    }

    // Container para os botões
    const botoesContainer = document.createElement("div");
    botoesContainer.className = "tarefa-botoes";

    // Botão de concluir
    const btnConcluir = document.createElement("button");
    btnConcluir.className = "btn-concluir";
    btnConcluir.textContent = tarefa.concluida ? "Desfazer" : "Concluir";
    btnConcluir.dataset.id = tarefa.id;
    btnConcluir.type = "button";

    // Botão de excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.className = "btn-excluir";
    btnExcluir.textContent = "Excluir";
    btnExcluir.dataset.id = tarefa.id;
    btnExcluir.type = "button";

    botoesContainer.appendChild(btnConcluir);
    botoesContainer.appendChild(btnExcluir);

    li.appendChild(textoContainer);
    li.appendChild(botoesContainer);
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

  // Remove a mensagem após 2 segundos
  setTimeout(() => {
    areaMensagem.textContent = "";
  }, 2000);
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
