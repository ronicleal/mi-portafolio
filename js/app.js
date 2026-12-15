// código que lee los datos y los dibuja en pantalla

// 1. Seleccionamos el contenedor vacío de nuestro index.html
const contenedorProyectos = document.getElementById("contenedor-proyectos");
const modal = document.getElementById("modal-proyecto");
const modalCuerpo = document.getElementById("modal-cuerpo");
const btnCerrarModal = document.getElementById("cerrar-modal");

// 2. Creamos una función que recibe la lista de proyectos y los dibuja en pantalla
function renderizarProyectos(lista_proyectos) {
    // Limpiamos el contenedor por si en el futuro usamos filtros y volvemos a llamar a esta función
    contenedorProyectos.innerHTML = "";

    // 3. Recorremos cada proyecto uno por uno
    lista_proyectos.forEach((proyecto) => {
        // Transformamos el array de tecnologías ["HTML5", "CSS3"] en etiquetas <span> individuales
        const etiquetasTech = proyecto.tecnologias
            .map((tech) => `<span class="tag">${tech}</span>`)
            .join("");

        // 4. Creamos el molde HTML de la tarjeta usando Template Literals (comillas invertidas ``)
        const tarjetaHTML = `
        <article class="tarjeta-proyecto">
            <div class="tarjeta-img-wrapper">
                <img src="${proyecto.imagen}" alt="Vista previa de ${proyecto.titulo}" class="tarjeta-img">
            </div>

            <div class="tarjeta-contenido">
            <h3>${proyecto.titulo}</h3>
            <p>${proyecto.descripcion}</p>
            
            <div class="tarjeta-tecnologias">
                ${etiquetasTech}
            </div>
            
            <div class="tarjeta-enlaces">
                <button class="btn-secundario btn-detalles" data-id="${proyecto.id}">Detalles</button>
                <a href="${proyecto.demo}" target="_blank" rel="noopener noreferrer" class="btn-primario">Ver Demo</a>
            </div>
            </div>
        </article>
     `;

    // 5. Inyectamos la tarjeta dentro del contenedor en el HTML
    contenedorProyectos.innerHTML += tarjetaHTML;

    });
}

// Función para llenar y abrir la modal con el proyecto elegido
function abrirModal(idProyecto) {
  // Buscamos el proyecto exacto en nuestro array usando su ID
  const proyecto = misProyectos.find((item) => item.id === Number(idProyecto));
  if (!proyecto) return;

  const listaAprendizajes = proyecto.aprendizajes
    .map((punto) => `<li>${punto}</li>`)
    .join("");

  const etiquetasTech = proyecto.tecnologias
    .map((tech) => `<span class="tag">${tech}</span>`)
    .join("");

  modalCuerpo.innerHTML = `
    <img src="${proyecto.imagen}" alt="${proyecto.titulo}" class="modal-img">
    <h2>${proyecto.titulo}</h2>
    <div class="tarjeta-tecnologias" style="margin-top: 0.75rem;">
      ${etiquetasTech}
    </div>

    <div class="modal-seccion">
      <h4>Sobre el proyecto</h4>
      <p style="color: var(--texto-secundario);">${proyecto.descripcionLarga}</p>
    </div>

    <div class="modal-seccion">
      <h4>Retos técnicos y solución</h4>
      <p style="color: var(--texto-secundario);">${proyecto.retos}</p>
    </div>

    <div class="modal-seccion">
      <h4>Lo que aprendí</h4>
      <ul class="modal-lista">
        ${listaAprendizajes}
      </ul>
    </div>

    <div class="hero-botones" style="margin-top: 2rem;">
      <a href="${proyecto.github}" target="_blank" rel="noopener noreferrer" class="btn-secundario">Ver Código en GitHub</a>
      <a href="${proyecto.demo}" target="_blank" rel="noopener noreferrer" class="btn-primario">Probar Demo en Vivo</a>
    </div>
  `;

  // showModal() es un método nativo de <dialog> que activa el ::backdrop y bloquea el fondo
  modal.showModal();
}

// Delegación de eventos: escuchamos clics dentro del contenedor de proyectos
contenedorProyectos.addEventListener("click", (evento) => {
  if (evento.target.classList.contains("btn-detalles")) {
    const id = evento.target.getAttribute("data-id");
    abrirModal(id);
  }
});

// Cerrar al hacer clic en la "X"
btnCerrarModal.addEventListener("click", () => {
  modal.close();
});

// Cerrar si el usuario hace clic fuera de la caja (en el fondo oscuro)
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    modal.close();
  }
});


// 6. Ejecutamos la función apenas carga la página
renderizarProyectos(misProyectos);


const btnCopiar = document.getElementById("btn-copiar-email");

btnCopiar.addEventListener("click", () =>{
    const email = btnCopiar.getAttribute("data-email");
    navigator.clipboard.writeText(email)

    const textoOriginal = btnCopiar.textContent;
    btnCopiar.textContent = "¡Copiado al portapapeles!";
    btnCopiar.style.borderColor = "#34d399"
    btnCopiar.style.color = "#34d399";

    setTimeout(() => {
        btnCopiar.textContent = textoOriginal;
        btnCopiar.style.borderColor = "";
        btnCopiar.style.color = "";

    }, 2500);
});


// Menú móvil desplegable
const btnMenuMovil = document.getElementById("btn-menu-movil");
const navMenu = document.getElementById("nav-menu");

if (btnMenuMovil && navMenu) {
  btnMenuMovil.addEventListener("click", () => {
    const estaAbierto = navMenu.classList.toggle("activo");
    btnMenuMovil.setAttribute("aria-expanded", estaAbierto);
  });

  // Cerrar el menú automáticamente al hacer clic en cualquier enlace
  navMenu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      navMenu.classList.remove("activo");
      btnMenuMovil.setAttribute("aria-expanded", "false");
    });
  });
}