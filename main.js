const addBtn = document.getElementById('addBtn');
const over = document.getElementById('overlay');
const cancelBtn = document.getElementById('cancelBtn');
const saveBtn = document.getElementById('saveBtn');
const name = document.getElementById('name');
const data = document.getElementById('data');
const date = document.getElementById('date');
const task = document.getElementById('task');
const card = document.getElementById('card');

const dia = new Date();
data.innerText = dia.toLocaleDateString('es-AR')


cancelBtn.addEventListener('click', () => {
    over.classList.remove('active');
})

addBtn.addEventListener('click', () => {
    over.classList.add('active')
})




saveBtn.addEventListener('click', () => {


    const n = name.value;
    const t = task.value;
    const d = date.value;
    const estado = 'pendiente'

    if (n !== '') {
        const tar = createTask(n, t, d, estado)

        card.appendChild(tar)

        over.classList.remove('active');
    } else {
        alert('indique un nombre')
    }



})


function createTask(name, task, date, estado = 'pendiente') {
    const newTask = document.createElement('div');
    newTask.classList.add('cardTask')


    newTask.innerHTML = `

    <div class="content-card">

        <p> Tarea de: ${name} </p>
        <p> Realizar: ${task} </p>
        <p> Fecha: ${date} </p>
        <p> Estado: <span class="status"${estado}</> </p>
        
        <div class="btnsCard"> 
        <button class=" btnCard startTask"> Comenzar Tarea </button>
        <button class="btnCard finishTask"> Finalizar Tarea </button>
        </div>
        
    </div>
        
        `

    const startBtn = newTask.querySelector('.startTask')
    const finishBtn = newTask.querySelector('.finishTask')
    const est = newTask.querySelector('.status')

    startBtn.addEventListener('click', () => {
        newTask.style.backgroundColor = '#d0f6d2'
        est.innerHTML = 'Comenzado'


    })
    finishBtn.addEventListener('click', () => {
        newTask.style.backgroundColor = '#ffcccc'
        est.innerHTML = 'Finalizado'

    })
    return newTask;

}

