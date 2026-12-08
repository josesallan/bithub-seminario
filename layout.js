document.addEventListener("DOMContentLoaded", function () {
  const rawName = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");
  const paginaActual = (rawName.split("?")[0].split("#")[0] || "index.html").toLowerCase();
  const esInicio = paginaActual === "index.html" || paginaActual === "";
  const esTutorial = paginaActual === "tutorial.html";

  // Listado completo de las 12 prácticas (solo tienes que añadir o editar aquí)
  const practicas = [
    { archivo: "practica-01.html", texto: "Práctica 01 · Latido y credenciales LED" },
    { archivo: "practica-02.html", texto: "Práctica 02 · Dado y Piedra-Papel-Tijera" },
    { archivo: "practica-03.html", texto: "Práctica 03 · Contador de aforo / Marcador" },
    { archivo: "practica-04.html", texto: "Práctica 04 · Termómetro ambiental con alerta" },
    { archivo: "practica-05.html", texto: "Práctica 05 · Luz automática nocturna / Farola" },
    { archivo: "practica-06.html", texto: "Práctica 06 · Medidor de ruido (Sonómetro)" },
    { archivo: "practica-07.html", texto: "Práctica 07 · Brújula digital y orientador" },
    { archivo: "practica-08.html", texto: "Práctica 08 · Nivel de burbuja / Alarma antirrobo" },
    { archivo: "practica-09.html", texto: "Práctica 09 · Telégrafo inalámbrico y baliza Radio" },
    { archivo: "practica-10.html", texto: "Práctica 10 · Semáforo peatonal con pines E/S" },
    { archivo: "practica-11.html", texto: "Práctica 11 · Dimmer y detector de conductividad" },
    { archivo: "practica-12.html", texto: "Práctica 12 · Estación telemétrica USB / Datos" }
  ];

  // Calculamos índice actual para botones Anterior / Siguiente
  const indiceActual = practicas.findIndex((p) => p.archivo.toLowerCase() === paginaActual);
  const anterior = indiceActual > 0 ? practicas[indiceActual - 1] : null;
  const siguiente = indiceActual >= 0 && indiceActual < practicas.length - 1 ? practicas[indiceActual + 1] : null;

  // Botón derecho de la cabecera (cambia según estemos en portada o en una subpágina)
  const botonCabecera = esInicio
    ? `<a href="https://makecode.microbit.org" target="_blank" rel="noopener noreferrer" class="btn-header-action">Abrir MakeCode ↗</a>`
    : `<a href="index.html" class="btn-volver-header">&larr; Volver a la página inicial</a>`;

  // Opciones del desplegable
  const opcionesSelect = practicas
    .map((p) => {
      const selected = paginaActual === p.archivo.toLowerCase() ? "selected" : "";
      return `<option value="${p.archivo}" ${selected}>${p.texto}</option>`;
    })
    .join("");

  // Botones rápidos de Anterior / Siguiente en la barra de navegación
  const navPrevNext = indiceActual >= 0
    ? `
      <div class="nav-prev-next">
        ${anterior ? `<a href="${anterior.archivo}" class="nav-link" title="${anterior.texto}">&larr; Anterior</a>` : ""}
        ${siguiente ? `<a href="${siguiente.archivo}" class="nav-link" title="${siguiente.texto}">Siguiente &rarr;</a>` : ""}
      </div>
    `
    : "";

  const headerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <div class="header-brand">
          <a href="index.html" class="header-logo-box" title="Ir a la página inicial">
            <img src="imagenes/logo_500.png" alt="Logo IES Fco. Grande Covián">
          </a>
          <div>
            <span class="site-badge">IES Fco. Grande Covián · Dpto. Tecnología</span>
            <h1>Laboratorio de Programación con BBC micro:bit</h1>
            <p>Guiones de prácticas progresivas, sensores y robótica educativa con MakeCode</p>
          </div>
        </div>
        ${botonCabecera}
      </div>
    </header>

    <nav class="top-nav" aria-label="Navegación principal de prácticas">
      <div class="nav-inner nav-flex-between">
        <div class="nav-left-group">
          <a href="index.html" class="nav-link ${esInicio ? "active" : "home-link"}">🏠 Inicio</a>
          <a href="tutorial.html" class="nav-link ${esTutorial ? "active" : ""}">📘 Guía docente</a>
          <label for="selector-practicas" class="nav-label">Ir a:</label>
          <select id="selector-practicas" aria-label="Seleccionar práctica" class="nav-select" onchange="if(this.value) window.location.href=this.value;">
            <option value="index.html" ${esInicio ? "selected" : ""}>-- Selecciona una práctica (12 disponibles) --</option>
            ${opcionesSelect}
          </select>
        </div>
        ${navPrevNext}
      </div>
    </nav>
  `;

  const footerHTML = `
    <footer class="footer-ref">
      📚 <strong>Materiales de referencia:</strong> Adaptado a partir del recurso abierto 
      <a href="https://libros.catedu.es/books/escuela-40-programacion-en-primaria-y-secundaria-con-microbit" target="_blank" rel="noopener noreferrer" style="color:#0284c7; font-weight:600;">
        «Escuela 4.0: Programación en primaria y secundaria con Microbit»
      </a> (Silvia Coscolín Sánchez, Librería CATEDU).
    </footer>
  `;

  const contenedorHeader = document.getElementById("header-include");
  if (contenedorHeader) contenedorHeader.innerHTML = headerHTML;

  const contenedorFooter = document.getElementById("footer-include");
  if (contenedorFooter) contenedorFooter.innerHTML = footerHTML;
});