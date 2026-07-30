function adicionarTarefa(){

const input = document.getElementById("tarefaInput");

const lista = document.getElementById("listaTarefas");


if(input.value === ""){

alert("Digite uma tarefa!");

return;

}


const tarefa = document.createElement("li");


tarefa.textContent = input.value;


lista.appendChild(tarefa);


input.value = "";

}