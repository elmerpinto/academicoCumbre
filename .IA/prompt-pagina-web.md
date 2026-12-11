<!--
================================================================================
DOCUMENTACIÓN DEL PROMPT UTILIZADO - CENTRO EDUCATIVO HORIZONTE
================================================================================

1. CONTEXTO E ITERACIONES EN ESTA SESIÓN:
   - Versión inicial (Academia Cumbre): generada a partir del prompt maestro
     guardado en .IA/prompt-principal.md y .IA/prompt-pagina-web.md.
   - Versión actual (Centro Educativo Horizonte): generada a partir de las
     indicaciones posteriores para crear un portal académico dinámico orientado
     a un centro educativo, sin base de datos y con los archivos separados
     (index.html enlazado a css/styles.css y js/app.js).

2. PROMPT ESTRUCTURADO DE LA PÁGINA ACTUAL:
   Diseña y programa un portal académico dinámico orientado a un centro educativo
   ("Centro Educativo Horizonte") usando exclusivamente HTML5 semántico, CSS3 y
   JavaScript puro (Vanilla JS), sin base de datos ni backend, persistiendo la
   información del estudiante en localStorage.

   Requisitos técnicos y de estructura:
   - Separar estrictamente el código en index.html, css/styles.css y js/app.js
     (sin CSS ni JS incrustados dentro de index.html, únicamente enlazados).
   - Diseño responsivo (Mobile-First) con soporte de modo claro y modo oscuro
     persistente.
   - Panel superior de indicadores dinámicos en tiempo real (materias inscritas,
     promedio general, tareas pendientes y avisos).
   - Navegación SPA por pestañas sin recargar la página con 4 módulos:
     1) Inicio y Avisos: tablón institucional con buscador en tiempo real, filtro
        por nivel educativo (General, Primaria, Secundaria) y lectura desplegable
        de circulares.
     2) Materias y Horario: catálogo buscable y filtrable para inscribir o
        retirar materias y construir automáticamente la tabla del horario semanal.
     3) Simulador de Notas: formulario para registrar calificaciones (0-100),
        cálculo automático del promedio, estado académico y barras visuales.
     4) Agenda Académica: registro de tareas con fecha límite, filtro por estado
        (todas, pendientes, completadas), marcado y eliminación.
   - Persistir horario inscrito, calificaciones, tareas y tema visual en
     localStorage, escapando los datos dinámicos antes de renderizar en el DOM.
================================================================================
-->