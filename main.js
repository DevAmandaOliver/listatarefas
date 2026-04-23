let tarefas = [];

function addTarefa() {
  const input = document.getElementById("tarefa");
  const texto = input.value;

  if (!texto) {
    alert("Digite uma tarefa!");
    return;
  }

  tarefas.push({ texto, concluida: false });
  input.value = "";
  atualizar();
}

function atualizar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    li.innerHTML = `
      ${tarefa.texto}
      <div>
        <button onclick="toggle(${index})">✔</button>
        <button onclick="remover(${index})">🗑</button>
      </div>
    `;

    lista.appendChild(li);
  });
}

function toggle(index) {
  tarefas[index].concluida = !tarefas[index].concluida;
  atualizar();
}

function remover(index) {
  tarefas.splice(index, 1);
  atualizar();
}