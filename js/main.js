// ======= VARIABLES GLOBALES =======
const listaTareas = document.querySelector("#listaTareas");
const inputTarea = document.querySelector("#nuevaTarea");
const btnAgregar = document.querySelector("#btnAgregar");
const totalTareas = document.querySelector("#totalTareas");
const tareasCompletadas = document.querySelector("#tareasCompletadas");

// ======= ARREGLO DE TAREAS INICIAL =======
let tareas = [
  { id: 1, descripcion: "Llamar a papá", realizada: false },
  { id: 2, descripcion: "Comprar los regalos", realizada: false },
  { id: 3, descripcion: "Preparar diapositiva", realizada: true },
];

// ======= FUNCIÓN PARA RENDERIZAR LA TABLA =======
function renderTareas() {
  let html = "";

  tareas.forEach((tarea) => {
    html += `
      <tr>
        <td>${tarea.id}</td>
        <td class="${tarea.realizada ? "realizada" : ""}">
          ${tarea.descripcion}
        </td>
        <td>${tarea.realizada ? "✅" : "❌"}</td>
        <td class="acciones">
  <button class="btn-cambiar" onclick="cambiarEstado(${tarea.id})">
    <span class="texto">Cambiar</span>
    <i class="fa-solid fa-rotate"></i>
  </button>
  <button class="btn-eliminar" onclick="borrarTarea(${tarea.id})">
    <span class="texto">Eliminar</span>
    <i class="fa-solid fa-trash"></i>
  </button>
</td>

      </tr>
    `;
  });

  listaTareas.innerHTML = html;
  actualizarResumen();
}

// ======= FUNCIÓN PARA ACTUALIZAR LOS CONTADORES =======
function actualizarResumen() {
  totalTareas.textContent = tareas.length;
  const completadas = tareas.filter((tarea) => tarea.realizada).length;
  tareasCompletadas.textContent = completadas;
}

// ======= FUNCIÓN PARA AGREGAR NUEVA TAREA =======
function agregarTarea() {
  const descripcion = inputTarea.value.trim();
  if (descripcion === "") {
    alert("Por favor ingresa una descripción de tarea.");
    return;
  }

  // ID incremental (no Date.now)
  const nuevoId = tareas.length ? tareas[tareas.length - 1].id + 1 : 1;

  const nuevaTarea = {
    id: nuevoId,
    descripcion,
    realizada: false,
  };

  tareas.push(nuevaTarea);
  inputTarea.value = "";
  renderTareas();
}

// ======= EVENTO CLICK EN EL BOTÓN =======
btnAgregar.addEventListener("click", agregarTarea);

// ======= PERMITIR “ENTER” PARA AGREGAR =======
inputTarea.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    agregarTarea();
  }
});

// ======= ELIMINAR TAREA =======
function borrarTarea(id) {
  const index = tareas.findIndex((tarea) => tarea.id === id);
  if (index !== -1) {
    tareas.splice(index, 1);
    renderTareas();
  }
}

// ======= CAMBIAR ESTADO DE TAREA =======
function cambiarEstado(id) {
  const tarea = tareas.find((tarea) => tarea.id === id);
  if (tarea) {
    tarea.realizada = !tarea.realizada;
    renderTareas();
  }
}

// ======= INICIALIZACIÓN =======
renderTareas();
