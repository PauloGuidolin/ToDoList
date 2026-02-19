export function createCard(nombre, tarea, dia,contenedor) {

    const nuevaTarea = document.createElement('div');
    nuevaTarea.classList.add('card');

    nuevaTarea.innerHTML = `
    
  
    <p>Tarea de: ${nombre}</p>
    <p>${tarea}</p>
    <p>${dia}

    <button class="initialBtn">Comenzar</button>
    <button class="finalizarBtn">Finalizar</button>

    <p class= "estadoTarea">Por iniciar</p>

  
    
    `
    const iniciarTarea = nuevaTarea.querySelector('.initialBtn');
    const finalizarTarea = nuevaTarea.querySelector('.finalizarBtn');
    const estadoTarea= nuevaTarea.querySelector('.estadoTarea')

    const text = document.createElement('p')

    iniciarTarea.addEventListener('click', () => {
        nuevaTarea.style.backgroundColor = '#666'
        nuevaTarea.style.textDecoration = 'none'
        estadoTarea.innerText='tarea en curso'
    })

    finalizarTarea.addEventListener('click', () => {
        nuevaTarea.style.backgroundColor = '#fff'
        nuevaTarea.style.textDecoration = 'line-through'
        estadoTarea.innerText='tarea finalizada'

    })

    contenedor.appendChild(nuevaTarea);

}


