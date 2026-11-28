// SELECCION DE ELEMENTOS DEL DOM 
const encabezado = document.querySelector("#encabezado");
const btnAzul = document.querySelector("#btn-azul");
const btnGris = document.querySelector("#btn-gris");
const btnVerde = document.querySelector("#btn-verde");
const ingresoTarea = document.querySelector("#ingreso-tarea");
const contadorCaracteres = document.querySelector("#contador-caracteres");

//  contador de caracteres
ingresoTarea.addEventListener("input", () => {
    const cantidad = ingresoTarea.value.length;
    contadorCaracteres.textContent = `${cantidad}/40 caracteres`;
});

// Cambiar color del encabezado con click
btnAzul.addEventListener("click", () => {
    encabezado.classList.remove("tema-gris", "tema-verde");
    encabezado.classList.add("tema-azul");
});

btnGris.addEventListener("click", () => {
    encabezado.classList.remove("tema-azul", "tema-verde");
    encabezado.classList.add("tema-gris");
});

btnVerde.addEventListener("click", () => {
    encabezado.classList.remove("tema-azul", "tema-gris");
    encabezado.classList.add("tema-verde");
});



const formTarea = document.querySelector("#form-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const mensajeError = document.querySelector("#mensaje-error");
const listaTareas = document.querySelector("#lista-tareas");

// CREAR Y CONFIGURAR UNA NUEVA TAREA
const agregarTarea = () => {
    const texto = ingresoTarea.value.trim();

    // Evita agregar tareas vacías o solo con espacios(MENSAJE DE ERROR)
    if (texto === "") {
        mensajeError.textContent = "Escribe una tarea válida (no puede estar vacía).";
        return;
    }

    mensajeError.textContent = "";

    // CREA EL ELEMENTO <li> Y LE ASIGNA SU CLASE BASE
    const nuevaTarea = document.createElement("li");
    nuevaTarea.textContent = texto;
    nuevaTarea.classList.add("tarea-item");

    // RESALTA AL PASAR EL PUNTERO
    nuevaTarea.addEventListener("mouseover", () => {
        nuevaTarea.classList.add("resaltada");
    });

    nuevaTarea.addEventListener("mouseout", () => {
        nuevaTarea.classList.remove("resaltada");
    });

    // MARCAR O DESMARCAR LA TAREA 
    nuevaTarea.addEventListener("click", () => {
        nuevaTarea.classList.toggle("completada");
    });

    // AGREGA LA TAREA A LA LISTA, LIMPIA EL CAMPO Y EL CONTADOR
    listaTareas.appendChild(nuevaTarea);

    ingresoTarea.value = "";
    contadorCaracteres.textContent = "0/40 caracteres";
};

formTarea.addEventListener("submit", (evento) => {
    evento.preventDefault();
    agregarTarea();
});

ingresoTarea.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        evento.preventDefault();
        agregarTarea();
    }
});
