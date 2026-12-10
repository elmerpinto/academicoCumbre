# Academia Cumbre — Plataforma Educativa Interactiva

Aplicación web educativa dinámica construida con **HTML5 semántico**, **CSS3 puro** y **JavaScript Vanilla**, acompañada de su documentación de prompts en `.IA/` y configurada bajo el flujo de trabajo Git con rama MSP (`msp/pagina-educativa`).

---

## Características principales

- **Módulos de estudio estructurados**: 8 lecciones organizadas en 4 categorías (*HTML5*, *CSS3*, *JavaScript* y *Git & MSP*).
- **Buscador en tiempo real y filtros combinables**: Búsqueda instantánea por palabra clave, filtro por categoría y filtro por estado (*Todos*, *Pendientes*, *Completados*).
- **Tarjetas de aprendizaje interactivas**: Despliegue de explicación conceptual, ejemplo práctico de código con botón para copiar y marcado de tema como **Completado**.
- **Cuestionario (Quiz) dinámico**: Selección aleatoria de 6 preguntas de un banco de 12 (mezcla Fisher-Yates), validación inmediata con explicación de la respuesta correcta, contador de puntaje, barra de progreso y botón de reinicio.
- **Panel de progreso persistente**: Almacenamiento local con `localStorage` (`academiaCumbre_progress_v1`) para conservar temas completados, mejor puntaje y total de cuestionarios realizados al recargar la página.
- **Diseño limpio, responsivo y accesible**: Sin dependencias externas, adaptable a móvil y escritorio, con atributos ARIA y contraste accesible.

---

## Estructura del proyecto

```text
academicoCumbre/
├── .IA/
│   ├── bitacora-ia.md
│   ├── prompt-pagina-web.md
│   └── prompt-principal.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── index.html
└── README.md
```

---

## Cómo usar la aplicación

1. Clona o descarga el repositorio en tu equipo.
2. Abre el archivo `index.html` directamente en cualquier navegador moderno (Chrome, Edge, Firefox) o sírvelo con una extensión como *Live Server*.
3. Explora los módulos de estudio, marca los temas que completes y pon a prueba tus conocimientos en la sección **Evaluación Dinámica (Quiz)**.

---

## Comandos Git y flujo MSP empleados

```bash
# 1. Inicializar repositorio en la rama principal
git init -b main

# 2. Primer commit: documentación de prompts en .IA/
git add .IA
git status
git commit -m "docs(ia): estructura base y documentacion de prompts en .IA"

# 3. Crear la rama de trabajo MSP
git checkout -b msp/pagina-educativa

# 4. Segundo commit: implementación completa de la web educativa
git add .
git status
git commit -m "feat(web): implementa plataforma educativa dinamica con quiz y localStorage"

# 5. Vincular repositorio remoto y subir la rama MSP
git remote add origin https://github.com/elmerpinto/academicoCumbre.git
git push -u origin msp/pagina-educativa
```

---

## Entrega en GitHub (Pull Request / Módulo MSP)

1. Ingresa al repositorio en GitHub: `https://github.com/elmerpinto/academicoCumbre`.
2. Selecciona **Compare & pull request** para la rama `msp/pagina-educativa` hacia `main` (o haz clic en **Pull requests -> New pull request**).
3. Verifica que tanto los archivos de la página web como la carpeta `.IA/` aparezcan en la pestaña **Files changed**.
4. Crea el Pull Request y copia su enlace (o el enlace de la rama `msp/pagina-educativa`) para entregarlo en la plataforma académica.
