import { Todo, TodoList } from "../classes";
import { todoList } from "../index";

//referencia HTML
const divTodoList = document.querySelector('.todo-list');
const txtInput = document.querySelector('.new-todo');
const btnBorrar = document.querySelector('.clear-completed');
const ulFiltros = document.querySelector('.filters');
const anchorFiltros = document.querySelectorAll('.filtro');
const fecha = document.querySelector('#Conclusion-de-actividad');

export const crearTodoHtml = (todo) => { 
	const clases = [todo.completado ? 'completed' : '', estaVencida(todo) ? 'vencida' : ''].join(' ').trim();
	   const htmlTodo = `
	   <li class="${clases}" data-id="${todo.id}">
		<div class="view">
			<input class="toggle" type="checkbox" ${todo.completado ? 'checked' : ''}>
            <label style=" display: flex;justify-content: space-between; "> ${todo.tarea} <small style="font-size: 15px; display: flex; align-items: center; margin-right: 35px;">Termina: <date> ${todo.finishDate}</date></small></label>
			<button class="destroy"></button>
		</div>
		<input class="edit" value="Create a TodoMVC template">
		</li>
		`;
	
    const div = document.createElement('div');
	div.innerHTML = htmlTodo;    
	divTodoList.append(div.firstElementChild);
    
	return div.firstElementChild;
}

//eventos
txtInput.addEventListener('keyup', (evento) => {
	if (evento.keyCode === 13 && txtInput.value.length > 0 && fecha.value.length > 0){
        const nuevoTodo = new Todo(txtInput.value, fecha.value);
		todoList.nuevoTodo(nuevoTodo);
		crearTodoHtml(nuevoTodo);    

		txtInput.value = '';
		fecha.value = '';
		todoList.countPendientes();
	}	else if (evento.keyCode === 13) {
        alert('Recuerde llenar correctamente la fecha y tarea')
		todoList.countPendientes();
    }
})

divTodoList.addEventListener('click', (evento) => {

	const nombreElemento = evento.target.localName;
	const todoElemento = evento.target.parentElement.parentElement;
	const todoId = todoElemento.getAttribute('data-id');

	if (nombreElemento.includes('input')){
	    todoList.marcarCompletado(todoId);
		todoElemento.classList.toggle('completed');
		todoList.countPendientes();
	}else if (nombreElemento.includes('button')){
		todoList.eliminarTodo(todoId);
		divTodoList.removeChild(todoElemento);
		todoList.countPendientes(); //test
	}
})

btnBorrar.addEventListener('click', ()=>{

		todoList.eliminarCompletados();
		for (let i=divTodoList.children.length-1;i>=0; i--){
		const e= divTodoList.children[i];
		if(e.classList.contains('completed')){
			divTodoList.removeChild(e);     
		}
	}
});

	ulFiltros.addEventListener('click', (evento)=>{

	
	const filtro = evento.target.text;
	if(!filtro){return;}

	anchorFiltros.forEach(elem=>elem.classList.remove('selected'));
	evento.target.classList.add('selected')

	for(const elemento of divTodoList.children){
		elemento.classList.remove('hidden')
		const completado=elemento.classList.contains('completed');
		
		switch(filtro){
			case 'Pendientes':
				if(completado){
					elemento.classList.add('hidden')
				}
				break;
				case 'Completados':
					if(!completado){
						elemento.classList.add('hidden')
					}
				break
		}
	}
});
//fecha
// Una tarea vence cuando ya pasó su día de término, contado en la hora local.
// No se marca como completada: si se marcara, «Borrar completados» la borraría
// sin que nadie la haya terminado.
export function estaVencida(todo, ahora = new Date()) {
	if (todo.completado || !todo.finishDate) return false;
	const hoy = [
		ahora.getFullYear(),
		String(ahora.getMonth() + 1).padStart(2, '0'),
		String(ahora.getDate()).padStart(2, '0'),
	].join('-');
	// finishDate viene de <input type="date">: siempre AAAA-MM-DD
	return todo.finishDate < hoy;
}
