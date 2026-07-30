function adicionarTarefa(){

const input = document.getElementById("tarefaInput");

const lista = document.getElementById("listaTarefas");


if(input.value === ""){

alert("Digite uma tarefa!");

return;

}


const tarefa = document.createElement("li");


const textoTarefa = document.createElement("span");

textoTarefa.textContent = input.value;


const botaoExcluir = document.createElement("button");

botaoExcluir.textContent = "🗑️";


botaoExcluir.onclick = function(){

tarefa.remove();

};


tarefa.appendChild(textoTarefa);

tarefa.appendChild(botaoExcluir);


lista.appendChild(tarefa);


input.value = "";

}