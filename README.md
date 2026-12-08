# 🤖 Laboratorio de Programación con BBC micro:bit

Repositorio del laboratorio web de prácticas progresivas con **BBC micro:bit** y **Microsoft MakeCode**, desarrollado para el **IES Fco. Grande Covián** (Departamento de Tecnología).

> Sitio estático multipágina en HTML, CSS y JavaScript sin dependencias complejas: fácil de abrir en local, alojar en servidor o publicar en **GitHub Pages**, y pensado para crecer a medida que se incorporan nuevas prácticas.

---

## ✨ Qué incluye este proyecto

- **Portada e itinerario de 12 retos (`index.html`):** Acceso directo a prácticas ordenadas por dificultad (Inicial, Básico, Intermedio y Avanzado), desde la matriz LED y los sensores integrados hasta radio, pines E/S, señales analógicas/digitales y registro de datos.
- **Cabecera, menú y pie unificados (`layout.js`):** Inyección dinámica de navegación, selector rápido de prácticas, botones de *Anterior / Siguiente*, logotipo institucional y atribución en todas las páginas desde un único punto.
- **Hoja de estilos compartida (`estilos.css`):** Estética limpia y *responsive* con la identidad visual del centro, tarjetas de fases (`.phase-box`), bloques de consejo/aviso (`.consejo-box`, `.callout`), desglose de parámetros (`.bloque-huecos`) y pastillas de colores para las categorías de MakeCode.
- **Guía docente y flujo acelerado (`tutorial.html` y `GUIA_CREACION_PRACTICAS.md`):** Plantilla base, chuleta de clases y *Prompt Maestro* con botón de copiado rápido para generar nuevas fichas apoyándose en NotebookLM y en los materiales de referencia.
- **Prácticas de ejemplo y en desarrollo (`practica-01.html`, `practica-06.html`, `plantilla.html`):** Guiones paso a paso divididos en fases (entorno/simulador, programación y prueba en placa real), con preguntas de reflexión y propuestas de ampliación.

---

## 📁 Estructura del repositorio

```text
├── imagenes/               # Logotipo del centro y capturas de apoyo (p. ej. logo_500.png, 1.1.png, 6.1-simulador-sonometro.png)
├── estilos.css             # Estilos globales, maquetación de fichas y pastillas de bloques MakeCode
├── layout.js               # Cabecera, barra de navegación, selector de prácticas y pie de página compartidos
├── index.html              # Página inicial con el itinerario de 12 prácticas
├── practica-01.html        # Práctica 01 · Latido y credenciales digitales
├── practica-06.html        # Práctica 06 · Medidor de ruido en el aula (Sonómetro)
├── plantilla.html          # Plantilla base para crear nuevas prácticas
├── tutorial.html           # Guía interactiva para el profesorado con Prompt Maestro
└── GUIA_CREACION_PRACTICAS.md # Documentación de estilo, colores por nivel y convenciones de bloques
```

---

## 🚀 Uso rápido en local o en GitHub Pages

1. **Clona o descarga** este repositorio en tu equipo.
2. **Abre `index.html`** directamente en tu navegador (o sirve la carpeta con cualquier servidor estático local como *Live Server* en VS Code).
3. **Publicación web:** Puedes subir el contenido a **GitHub Pages** (activando Pages desde la rama principal y la raíz `/`) o copiar la carpeta al alojamiento web del centro o espacio de seminario.

---

## 🛠️ Cómo añadir o editar una práctica

1. Duplica `plantilla.html` con el nombre correspondiente (por ejemplo, `practica-02.html`).
2. Redacta los apartados de la ficha siguiendo las convenciones de `GUIA_CREACION_PRACTICAS.md` o apoyándote en el *Prompt Maestro* de `tutorial.html`.
3. Añade las imágenes necesarias en `imagenes/` y enlácese con rutas relativas (`imagenes/...`).
4. Registra o actualiza la práctica en el array `practicas` dentro de `layout.js` para que aparezca en la navegación general y en los botones de avance.

---

## 📚 Materiales de referencia y licencia

- Contenidos y actividades adaptados a partir del libro abierto **«Escuela 4.0: Programación en primaria y secundaria con Microbit»** (Silvia Coscolín Sánchez), publicado en la **Librería CATEDU** (Centro Aragonés de Tecnologías para la Educación).
- Entorno de programación por bloques: **Microsoft MakeCode para micro:bit** (`makecode.microbit.org`).
- Identidad visual e institucional: **IES Fco. Grande Covián**.