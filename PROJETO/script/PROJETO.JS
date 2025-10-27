window.onload = () => {
    const agora = new Date();
    const hora = agora.getHours();
    const saudacaoElemento = document.getElementById("bomx");
    const nomeUsuario = "Samuel";

    const saudacao = (hora >= 0 && hora <= 12) ? "Bom dia" :
                     (hora > 12 && hora < 18) ? "Boa tarde" : 
                     "Boa noite";

    saudacaoElemento.innerHTML = `<p>${saudacao}, <strong>${nomeUsuario}</strong>👋</p>`;
};

const formulario = document.getElementById("formulario-tarefa");
const secaoTarefas = document.getElementById("caixa-principal");
const contagemTarefas = document.getElementById("contador-tarefas");
let vazio = document.getElementById("vazio");
const tarefas = [];

const atualizarContador = () => {
    const concluidas = tarefas.filter(tarefa => tarefa.concluida).length;
    let contador = document.getElementById("contador");

    if (!contador) {
        contador = document.createElement("div");
        contador.id = "contador";
        contagemTarefas.appendChild(contador);
    }

    contador.innerHTML = `<h4>${concluidas} de ${tarefas.length} <strong>concluídas</strong></h4>`;
};

const criarElementoTarefa = (tarefa, indice) => {
    const caixaTarefa = document.createElement("div");
    caixaTarefa.className = "caixa-tarefa";
    caixaTarefa.id = `Tarefa${indice + 1}`;

    const conteudoTarefa = document.createElement("div");
    conteudoTarefa.className = "conteudo-tarefa";
    caixaTarefa.appendChild(conteudoTarefa);

    const caixaSelecao = document.createElement("input");
    caixaSelecao.type = "checkbox";
    caixaSelecao.className = "marcador";
    caixaSelecao.checked = tarefa.concluida;
    conteudoTarefa.appendChild(caixaSelecao);

    const textoTarefa = document.createElement("div");
    textoTarefa.className = "texto-tarefa";
    conteudoTarefa.appendChild(textoTarefa);

    const titulo = document.createElement("h4");
    titulo.className = "titulo-tarefa";
    titulo.textContent = tarefa.nome;
    textoTarefa.appendChild(titulo);

    const paragrafoData = document.createElement("p");
    paragrafoData.textContent = tarefa.concluida 
        ? `Concluída em: ${tarefa.data}` 
        : `Criada em: ${tarefa.data}`;
    textoTarefa.appendChild(paragrafoData);

    const iconeLixeira = document.createElement("i");
    iconeLixeira.className = "fa-solid fa-trash fa-lg";
    iconeLixeira.style.color = "#de015d";
    iconeLixeira.id = `excluir${indice + 1}`;
    caixaTarefa.appendChild(iconeLixeira);

    caixaSelecao.addEventListener("change", () => alterarStatusTarefa(indice, caixaSelecao, titulo, paragrafoData, caixaTarefa));
    iconeLixeira.addEventListener("click", () => excluirTarefa(indice));

    secaoTarefas.appendChild(caixaTarefa);
};

const alterarStatusTarefa = (indice, caixaSelecao, titulo, paragrafoData, caixa) => {
    tarefas[indice].concluida = caixaSelecao.checked;
    const tarefa = tarefas[indice];

    if (tarefa.concluida) {
        paragrafoData.textContent = `Concluída em: ${tarefa.data}`;
        caixa.style.backgroundColor = "#E4FFF6";
        caixa.style.border = "1px solid #02AF75";
        titulo.style.color = "#02AF75";
    } else {
        paragrafoData.textContent = `Criada em: ${tarefa.data}`;
        caixa.style.backgroundColor = "";
        caixa.style.border = "";
        titulo.style.color = "";
    }

    atualizarContador();
};

const excluirTarefa = (indice) => {
    const todasAsCaixas = Array.from(document.getElementsByClassName("caixa-tarefa"));
    if (!todasAsCaixas[indice]) return;

    todasAsCaixas[indice].remove();
    tarefas.splice(indice, 1);

    Array.from(document.getElementsByClassName("caixa-tarefa")).forEach((caixa, idx) => {
        caixa.id = `Tarefa${idx + 1}`;
        const lixeira = caixa.querySelector(".fa-solid.fa-trash.fa-lg");
        if (lixeira) lixeira.id = `excluir${idx + 1}`;
    });

    atualizarContador();

    if (tarefas.length === 0) {
        secaoTarefas.appendChild(vazio);
        const contador = document.getElementById("contador");
        if (contador) contador.remove();
    }
};

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const agora = new Date();
    const nome = document.getElementById("nome-tarefa").value.trim();
    if (!nome) return;

    const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    const data = `${agora.getDate()} de ${meses[agora.getMonth()]} ${agora.getFullYear()}`;

    const novaTarefa = { nome, data, concluida: false };
    tarefas.push(novaTarefa);

    if (vazio) {
        vazio.remove();
        vazio = null;
    }

    criarElementoTarefa(novaTarefa, tarefas.length - 1);
    atualizarContador();

    formulario.reset();
});
