# Prompt Específico — Diseño y Programación de la Página Web Educativa Dinámica

Este archivo documenta el prompt técnico detallado utilizado para diseñar la arquitectura, interfaz, estilos CSS3 y lógica en JavaScript puro (Vanilla JS) de la plataforma educativa **Academia Cumbre**.

---

```text
Diseña y programa una aplicación web educativa dinámica llamada "Academia Cumbre — Fundamentos de Programación Web y Control de Versiones" usando exclusivamente HTML5 semántico, CSS3 moderno y JavaScript puro (Vanilla JS), sin frameworks ni librerías externas.

### 1. Estructura de archivos requerida
- `index.html`: Documento HTML5 semántico, accesible y en español (`lang="es"`).
- `css/styles.css`: Hoja de estilos responsiva (Mobile-First) con variables CSS, Grid, Flexbox, foco visible (`:focus-visible`) y soporte para `prefers-reduced-motion`.
- `js/app.js`: Lógica modular en Vanilla JS (`'use strict'`), bien comentada y sin dependencias externas.
- `README.md`: Guía de uso, estructura del proyecto y flujo Git/MSP.

### 2. Arquitectura visual y de interfaz (`index.html` + `css/styles.css`)
- **Paleta sobria y profesional**: Fondo claro neutro (`#f8fafc`), tarjetas blancas (`#ffffff`), texto principal pizarra oscuro (`#0f172a`), azul académico (`#1e3a8a` / `#2563eb`), verde esmeralda (`#047857`) para estados completados y aciertos, y rojo sobrio (`#b91c1c`) para errores.
- **Encabezado (`header`)**: Título de la plataforma, breve descripción y navegación interna hacia Módulos de Estudio, Cuestionario y Mi Progreso.
- **Panel de Progreso Persistente**:
  - Indicador de temas completados (`X / N`) con porcentaje y barra de progreso accesible (`role="progressbar"`).
  - Indicador de mejor puntaje obtenido en el cuestionario.
  - Indicador de intentos realizados y nivel de avance.
  - Botón para reiniciar el progreso guardado con confirmación previa.
- **Sección de Módulos de Estudio**:
  - Buscador en tiempo real por palabra clave (título, resumen, explicación, código y etiquetas) con botón para limpiar la búsqueda.
  - Botones de filtro por categoría (`Todas`, `HTML5`, `CSS3`, `JavaScript`, `Git & MSP`) y selector por estado (`Todos`, `Pendientes`, `Completados`).
  - Contador dinámico de resultados (`aria-live="polite"`) y estado vacío cuando no haya coincidencias.
  - Rejilla responsiva de **Tarjetas de Aprendizaje Interactivas** (8 lecciones estructuradas en las 4 categorías): cada tarjeta permite expandir/contraer el detalle (`aria-expanded`) para consultar la explicación conceptual, un ejemplo práctico de código (con botón de copiar al portapapeles) y un consejo clave, además de un botón para marcar/desmarcar el tema como "Completado" (`aria-pressed`).
- **Sección de Cuestionario (Quiz) Dinámico**:
  - Selección aleatoria de 6 preguntas por intento a partir de un banco de 12 preguntas mediante mezcla Fisher-Yates.
  - Barra de progreso del cuestionario, número de pregunta actual y contador de puntaje en tiempo real.
  - Validación inmediata al elegir una opción (A, B, C, D), resaltando respuesta correcta e incorrecta y mostrando una explicación detallada de la respuesta correcta.
  - Pantalla de resultados finales con porcentaje, retroalimentación según desempeño, actualización automática del mejor puntaje y botón para reiniciar el intento.

### 3. Persistencia y Seguridad en `js/app.js`
- Persistir temas completados, mejor puntaje y total de intentos en `localStorage` bajo la clave `academiaCumbre_progress_v1`, protegiendo las lecturas/escrituras con `try/catch`.
- Escapar correctamente los fragmentos de código HTML/JS antes de insertarlos en el DOM (`escapeHtml`) para evitar interpretación accidental de etiquetas en ejemplos de HTML5.
- Mantener funciones pequeñas, claras y con comentarios breves que expliquen las decisiones técnicas relevantes.
```
