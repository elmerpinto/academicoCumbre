# Prompt Principal (Maestro)

Este archivo documenta de forma íntegra el prompt maestro utilizado como especificación general para construir la plataforma educativa dinámica, la documentación en `.IA/` y la configuración del repositorio Git en la rama MSP.

---

```text
Actúa como un desarrollador web full-stack y especialista en Git/DevOps. Necesito que ejecutes y generes de forma completa, ordenada y lista para entregar la siguiente tarea académica:

### OBJETIVO GENERAL
Crear una página web educativa dinámica, documentar los prompts utilizados dentro de una subcarpeta llamada `.IA` y dejar todo configurado y conectado en Git con la estructura/rama `MSP` lista para subir al repositorio remoto.

---

### REQUISITO 1: PÁGINA WEB EDUCATIVA DINÁMICA
Crea la aplicación web usando HTML5, CSS3 y JavaScript puro (Vanilla JS), con una estructura de archivos limpia, moderna, profesional y 100% responsiva (adaptable a móvil y escritorio):
- `index.html`
- `css/styles.css`
- `js/app.js`
- `README.md` (con instrucciones claras de uso, estructura del proyecto y comandos Git empleados)

**Temática y funcionalidades dinámicas de la web educativa:**
1. **Plataforma educativa interactiva** (por ejemplo: *Aprende Inglés / Ciencias / Programación Básica* con módulos estructurados, tarjetas de estudio y evaluación).
2. **Buscador en tiempo real y filtro por categorías** para explorar lecciones o conceptos.
3. **Tarjetas de aprendizaje interactivas** que permitan ver explicación, ejemplo práctico y marcar cada tema como "Completado".
4. **Cuestionario (Quiz) dinámico** con preguntas aleatorias, opciones múltiples, validación inmediata con explicación de la respuesta correcta, contador de puntaje, barra de progreso y botón para reiniciar el intento.
5. **Panel de progreso persistente** usando `localStorage` para que el estudiante conserve sus temas completados y su mejor puntaje al recargar la página.
6. **Diseño visual limpio y accesible**, con paleta de colores sobria y profesional, sin librerías externas pesadas y con código bien comentado.

---

### REQUISITO 2: CARPETA `.IA` CON DOCUMENTACIÓN DE PROMPTS
Dentro de la carpeta raíz del proyecto, crea obligatoriamente la subcarpeta oculta `.IA` y guarda dentro de ella los archivos que documenten exactamente los prompts usados para construir este trabajo:
1. `.IA/prompt-principal.md`: Debe contener este prompt maestro completo tal cual fue utilizado.
2. `.IA/prompt-pagina-web.md`: Debe contener el prompt específico y detallado utilizado para diseñar y programar la página web educativa dinámica (su estructura, lógica JS, estilos y funcionalidades).
3. `.IA/bitacora-ia.md`: Un breve registro de cómo se utilizó la IA en el desarrollo, los archivos generados y la verificación final.

---

### REQUISITO 3: CONEXIÓN MSP CON GIT Y CONTROL DE VERSIONES
Prepara el repositorio Git completo y entrega los comandos exactos (o ejecútalos directamente si tienes acceso a terminal) cumpliendo lo siguiente:
1. Inicializar el repositorio Git (`git init`) en la raíz del proyecto.
2. Configurar la rama principal (`main`) y crear la rama de trabajo MSP (`msp/pagina-educativa`).
3. Verificar que tanto los archivos de la página web (`index.html`, `css/`, `js/`, `README.md`) como la subcarpeta `.IA/` y todos sus archivos de prompts estén rastreados por Git (`git add .` y `git status`).
4. Realizar commits semánticos claros y ordenados:
   - Primer commit: estructura base y documentación de prompts en `.IA/`.
   - Segundo commit: implementación completa de la página web educativa dinámica.
5. Dejar listos los comandos para conectar el repositorio local con el repositorio remoto (`git remote add origin <URL_DEL_REPOSITORIO>`), subir la rama `msp/pagina-educativa` (`git push -u origin msp/pagina-educativa`) y, en caso de que "MSP" en la plataforma del docente corresponda a un *Merge Request / Pull Request* o módulo MSP, dejar explicados los pasos exactos para completar la vinculación y entrega sin errores.

---

### FORMATO DE ENTREGA ESPERADO
1. Muestra el árbol de carpetas completo del proyecto.
2. Entrega el contenido íntegro de cada archivo (`index.html`, `css/styles.css`, `js/app.js`, `README.md`, `.IA/prompt-principal.md`, `.IA/prompt-pagina-web.md` y `.IA/bitacora-ia.md`) sin omitir líneas ni resumir código.
3. Entrega al final la secuencia exacta de comandos de terminal para inicializar Git, crear la rama MSP, hacer los commits y vincular el repositorio remoto.
LA CARPETA CREALA EN EL ESCRITORIO 
MI GITUB ES https://github.com/elmerpinto/academicoCumbre.git
```
