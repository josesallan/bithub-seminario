# 📖 Guía de Creación y Maquetación de Prácticas
### Laboratorio BBC micro:bit · Dpto. Tecnología
*IES Fco. Grande Covián*

Esta guía describe el procedimiento estándar para que el equipo docente cree y maquete de forma coherente las prácticas pendientes (de la **02** a la **12**).

---

## 🚀 1. Pasos para crear una nueva práctica

1. **Duplica la plantilla:**
   Copia el archivo `plantilla.html` y renómbralo siguiendo el patrón numérico:
   ```bash
   cp plantilla.html practica-02.html
   ```

2. **Rellena los contenidos en el HTML:**
   - `<title>`: Práctica XX: [Nombre de la práctica] · BBC micro:bit
   - Cabecera: Número, Nivel y Tiempo estimado.
   - 1. 🎯 **Objetivo de la práctica.**
   - 2. 🛠️ **Materiales y recursos.**
   - 3. 📋 **Pasos a seguir** organizados en cajas de fase (`.phase-box`).
   - 4. 💡 **Conclusiones y resultados** (preguntas para la memoria del alumno).
   - 5. 🚀 **Propuestas de mejora** (retos de ampliación para subir nota).

3. **Registra la práctica en `layout.js`:**
   Abre el archivo `layout.js` y comprueba que el nombre del archivo y el título coinciden en el array `practicas`:
   ```javascript
   { archivo: "practica-02.html", texto: "Práctica 02 · Dado y Piedra-Papel-Tijera" },
   ```
   *Con solo esto, la práctica aparecerá automáticamente en el menú desplegable superior y en los botones "← Anterior / Siguiente →".*

---

## 🎨 2. Colores por Nivel de Dificultad (Cabeceras)

La cabecera de la ficha cambia de color automáticamente añadiendo la clase correspondiente a `<div class="ficha-header ...">`:

| Nivel | Clase HTML | Color resultante |
| :--- | :--- | :--- |
| **Inicial / Básico** | `<div class="ficha-header">` | Verde azulado (*Teal*) |
| **Intermedio** | `<div class="ficha-header intermedio">` | Magenta (*Rosa corporativo*) |
| **Avanzado** | `<div class="ficha-header avanzado">` | Ámbar / Dorado |

---

## 🧩 3. Chuleta de Bloques MakeCode (Pastillas de colores)

Para que el alumnado identifique al instante qué bloque o cajón debe buscar en pantalla, utiliza las siguientes etiquetas `<span>` (y añade `block-wrap` si el texto del bloque es largo):

| Categoría MakeCode | Código HTML para copiar y pegar | Aspecto / Color |
| :--- | :--- | :--- |
| **Básico** | `<span class="block block-basico">Básico</span>` | Azul (`#007acc`) |
| **Entrada** | `<span class="block block-entrada">Entrada</span>` | Magenta (`#d91b9c`) |
| **Música** | `<span class="block block-musica">Música</span>` | Rojo (`#e63b2e`) |
| **Led** | `<span class="block block-led">Led</span>` | Morado (`#5c2d91`) |
| **Radio** | `<span class="block block-radio">Radio</span>` | Rosa fuerte (`#d81b60`) |
| **Bucles** | `<span class="block block-bucles">Bucles</span>` | Verde (`#00a651`) |
| **Lógica** | `<span class="block block-logica">Lógica</span>` | Turquesa (`#00a896`) |
| **Variables** | `<span class="block block-variables">Variables</span>` | Granate (`#c02425`) |
| **Matemática** | `<span class="block block-matematica">Matemática</span>` | Púrpura (`#8e24aa`) |
| **Código / Valores** | `<span class="code-inline">ej: 255</span>` o `<code>.hex</code>` | Gris técnico |

---

## 📦 4. Tipos de Cajas y Figuras Disponibles

### A. Cajas de Fase (Desarrollo paso a paso)
Encapsulan las fases de trabajo del alumnado (Fase A, Fase B, Fase C...):
```html
<div class="phase-box">
  <h4>Fase A: Conexión y primeros bloques</h4>
  <ol>
    <li>Paso 1...</li>
    <li>Paso 2...</li>
  </ol>
</div>
```
*Si la práctica es de nivel intermedio o avanzado, añade la clase `<div class="phase-box intermedio">` o `<div class="phase-box avanzado">`.*

### B. Cajas de Consejo o Anatomía de Bloques (`.consejo-box`)
Útiles para trucos oportunos en el paso correspondiente o para desglosar bloques con varios huecos/parámetros (como `trazar gráfico de barras de ... hasta ...`):
```html
<div class="consejo-box">
  <div class="consejo-titulo">🧩 Anatomía del bloque</div>
  <p style="margin:0;">Explicación breve de los parámetros:</p>
  <div class="bloque-huecos">
    <div class="bloque-hueco-item">
      <strong>1.º hueco</strong>
      <span style="font-size:0.88rem; color:var(--text-muted);">Qué representa el primer valor.</span>
    </div>
    <div class="bloque-hueco-item">
      <strong>2.º hueco</strong>
      <span style="font-size:0.88rem; color:var(--text-muted);">Qué representa el segundo valor.</span>
    </div>
  </div>
</div>
```
*Puedes usar `.consejo-box.teal` en prácticas iniciales o `.consejo-box.intermedio` cuando convenga dar color temático, evitando incluir consejos que aún no correspondan al paso actual.*

### C. Cajas de Aviso o Destacado (`.callout` y `.callout-info`)
Ideales para precauciones de programación o hardware (`.callout`) y comprobaciones físicas o de placa (`.callout-info`):
```html
<div class="callout">
  ⚠️ <strong>Precaución:</strong> Revisa este detalle antes de continuar.
</div>
```

### D. Figuras e Imágenes (`.figura-practica` y `.figuras-par`)
- Usa `<figure class="figura-practica compacta">` cuando una captura de pantalla completa o de placa ocupe demasiado ancho al 100 % en escritorio.
- Usa `<div class="figuras-par">` cuando quieras mostrar dos capturas o imágenes en paralelo a la misma altura.

### E. Cajas de Conclusiones y Ampliación
Vienen ya preconfiguradas al final de la plantilla:
- `<section class="caja-conclusiones">`: Fondo gris azulado con franja verde azulada.
- `<section class="caja-mejora">`: Fondo cálido con franja ámbar para los retos adicionales.