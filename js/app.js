'use strict';

/**
 * Academia Cumbre - Lógica principal de la plataforma educativa
 * Vanilla JS sin dependencias externas:
 *  - Catálogo interactivo de lecciones con búsqueda en tiempo real y filtros
 *  - Tarjetas desplegables con explicación, ejemplo de código y estado "Completado"
 *  - Cuestionario dinámico aleatorio con validación inmediata y explicación
 *  - Persistencia del avance y mejor puntaje en localStorage
 */
(() => {
  const STORAGE_KEY = 'academiaCumbre_progress_v1';
  const QUIZ_QUESTIONS_PER_ATTEMPT = 6;
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  /**
   * Banco estructurado de lecciones educativas (4 módulos, 8 tarjetas).
   */
  const LESSONS = [
    {
      id: 'html-semantica',
      category: 'HTML5',
      duration: '5 min',
      title: 'Etiquetas Semánticas en HTML5',
      summary: 'Organiza el documento con significado estructural para mejorar la accesibilidad y el SEO.',
      explanation:
        'Las etiquetas semánticas como <header>, <nav>, <main>, <section>, <article> y <footer> describen el rol del contenido en lugar de usar únicamente <div> genéricos. Esto permite que lectores de pantalla y buscadores comprendan la jerarquía de la página.',
      example: `<header>
  <h1>Academia Cumbre</h1>
  <nav aria-label="Principal">
    <a href="#modulos">Módulos</a>
  </nav>
</header>
<main>
  <article>Contenido principal</article>
</main>`,
      tip: 'Utiliza una sola etiqueta <main> visible por página y respeta el orden lógico de encabezados (h1 -> h2 -> h3).',
      tags: ['html5', 'semantica', 'accesibilidad', 'seo', 'header', 'main']
    },
    {
      id: 'html-formularios',
      category: 'HTML5',
      duration: '6 min',
      title: 'Formularios Accesibles y Validación Nativa',
      summary: 'Vincula etiquetas con controles mediante for/id y aprovecha atributos nativos de validación.',
      explanation:
        'Todo campo de formulario debe contar con un <label> asociado explícitamente mediante el atributo for. Además, HTML5 ofrece tipos específicos (email, search, number) y atributos como required o minlength sin necesidad de librerías externas.',
      example: `<label for="correo">Correo institucional:</label>
<input
  id="correo"
  name="correo"
  type="email"
  required
  placeholder="estudiante@cumbre.edu"
>`,
      tip: 'Nunca reemplaces el <label> por un placeholder; el placeholder desaparece al escribir y dificulta la accesibilidad.',
      tags: ['html5', 'formularios', 'label', 'input', 'validacion', 'aria']
    },
    {
      id: 'css-flexbox-grid',
      category: 'CSS3',
      duration: '7 min',
      title: 'Diseño Responsivo con Flexbox y CSS Grid',
      summary: 'Combina Grid para maquetación bidimensional y Flexbox para alineación de componentes.',
      explanation:
        'CSS Grid destaca al distribuir tarjetas o paneles en filas y columnas simultáneamente, mientras que Flexbox es ideal para alinear elementos en un eje (barras de navegación, botones o metadatos dentro de una tarjeta).',
      example: `.lessons-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.1rem;
}

.lesson-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
      tip: 'Diseña primero para pantallas móviles (Mobile-First) y agrega @media (min-width: ...) para tablet y escritorio.',
      tags: ['css3', 'flexbox', 'grid', 'responsive', 'maquetacion', 'media query']
    },
    {
      id: 'css-variables',
      category: 'CSS3',
      duration: '5 min',
      title: 'Variables CSS y Consistencia Visual',
      summary: 'Centraliza colores, radios y tipografía en :root para mantener estilos escalables.',
      explanation:
        'Las propiedades personalizadas (--nombre) declaradas en :root permiten reutilizar valores en toda la hoja de estilos. Si necesitas ajustar un color primario o de éxito, basta con modificarlo en un único punto.',
      example: `:root {
  --color-primary: #1e3a8a;
  --color-success: #047857;
  --radius-md: 10px;
}

.btn-primary {
  background-color: var(--color-primary);
  border-radius: var(--radius-md);
}`,
      tip: 'Verifica siempre que el contraste entre texto y fondo cumpla al menos 4.5:1 para garantizar buena legibilidad.',
      tags: ['css3', 'variables', 'custom properties', 'root', 'contraste', 'diseño']
    },
    {
      id: 'js-dom-eventos',
      category: 'JavaScript',
      duration: '7 min',
      title: 'Manipulación del DOM y Delegación de Eventos',
      summary: 'Actualiza la interfaz dinámicamente y gestiona eventos de forma eficiente.',
      explanation:
        'En lugar de adjuntar un listener a cada botón generado dinámicamente, la delegación de eventos coloca un único listener en el contenedor padre y detecta el elemento pulsado con event.target.closest().',
      example: `lessonsGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="toggle-complete"]');
  if (!button) return;

  const lessonId = button.dataset.id;
  toggleLessonComplete(lessonId);
});`,
      tip: 'Escapa los textos dinámicos antes de insertarlos con innerHTML para evitar que etiquetas de ejemplo rompan el DOM.',
      tags: ['javascript', 'dom', 'eventos', 'delegacion', 'closest', 'dataset']
    },
    {
      id: 'js-localstorage',
      category: 'JavaScript',
      duration: '6 min',
      title: 'Persistencia Local con localStorage y JSON',
      summary: 'Conserva el progreso del estudiante entre recargas usando almacenamiento del navegador.',
      explanation:
        'localStorage almacena pares clave-valor de tipo texto de forma persistente. Al combinar JSON.stringify() y JSON.parse() dentro de bloques try/catch, puedes guardar objetos y arreglos de forma segura.',
      example: `function saveProgress(data) {
  try {
    localStorage.setItem('progreso_v1', JSON.stringify(data));
  } catch (error) {
    console.warn('No se pudo guardar:', error);
  }
}`,
      tip: 'Incluye un sufijo de versión en tu clave (ej. _v1) y valida la estructura leída por si el usuario limpia o altera los datos.',
      tags: ['javascript', 'localstorage', 'json', 'persistencia', 'storage', 'try catch']
    },
    {
      id: 'git-ramas-commits',
      category: 'Git & MSP',
      duration: '6 min',
      title: 'Commits Semánticos y Ramas de Trabajo',
      summary: 'Organiza el historial del proyecto con mensajes claros y ramas aisladas por funcionalidad.',
      explanation:
        'Trabajar en una rama dedicada como msp/pagina-educativa mantiene limpia la rama principal (main). Los commits semánticos (docs:, feat:, fix:) describen con precisión qué aporta cada cambio.',
      example: `git init -b main
git add .IA/
git commit -m "docs(ia): estructura base y documentacion de prompts en .IA"
git checkout -b msp/pagina-educativa`,
      tip: 'Ejecuta git status antes de cada commit para confirmar que archivos ocultos como .IA/ estén incluidos y rastreados.',
      tags: ['git', 'ramas', 'commits', 'msp', 'main', 'status']
    },
    {
      id: 'git-remoto-pr',
      category: 'Git & MSP',
      duration: '5 min',
      title: 'Conexión Remota y Pull Request (MSP)',
      summary: 'Vincula tu repositorio local con GitHub y prepara la rama para revisión e integración.',
      explanation:
        'Una vez realizados los commits locales, se enlaza el repositorio remoto con git remote add origin y se publica la rama con git push -u origin msp/pagina-educativa. Luego puedes abrir un Pull Request hacia main.',
      example: `git remote add origin https://github.com/usuario/repositorio.git
git push -u origin msp/pagina-educativa`,
      tip: 'Comprueba la URL configurada con git remote -v antes de hacer push para evitar errores de destino.',
      tags: ['git', 'github', 'remote', 'origin', 'push', 'pull request', 'msp']
    }
  ];

  /**
   * Banco de 12 preguntas para el cuestionario dinámico.
   * En cada intento se seleccionan 6 al azar mediante barajado Fisher-Yates.
   */
  const QUIZ_BANK = [
    {
      category: 'HTML5',
      question: '¿Qué etiqueta HTML5 debe envolver el contenido principal único de una página web?',
      options: ['<div class="main">', '<main>', '<section>', '<article>'],
      correctIndex: 1,
      explanation:
        '<main> identifica semánticamente el contenido central del documento y ayuda a los lectores de pantalla a saltar directamente a él.'
    },
    {
      category: 'HTML5',
      question: '¿Cuál es la forma accesible correcta de asociar un texto descriptivo a un campo <input>?',
      options: [
        'Usar únicamente el atributo placeholder dentro del input',
        'Vincular <label for="id_campo"> con el atributo id del input',
        'Colocar un <span> encima del campo sin atributos',
        'Agregar un comentario HTML antes del formulario'
      ],
      correctIndex: 1,
      explanation:
        'El atributo for en <label> emparejado con el id del <input> mejora la accesibilidad y amplía el área clicable del campo.'
    },
    {
      category: 'CSS3',
      question: '¿Qué técnica CSS resulta más adecuada para distribuir una rejilla de tarjetas en filas y columnas?',
      options: ['CSS Grid (display: grid)', 'float: left', 'position: absolute', 'table-layout: fixed'],
      correctIndex: 0,
      explanation:
        'CSS Grid está diseñado específicamente para maquetación bidimensional (filas y columnas) de manera limpia y responsiva.'
    },
    {
      category: 'CSS3',
      question: '¿Dónde se declaran habitualmente las variables CSS globales para reutilizarlas en toda la hoja?',
      options: ['Dentro de <body> en HTML', 'En el selector :root', 'Dentro de @import', 'En la etiqueta <meta>'],
      correctIndex: 1,
      explanation:
        'El selector :root apunta al elemento raíz del documento y permite acceder a las variables CSS desde cualquier regla posterior.'
    },
    {
      category: 'CSS3',
      question: '¿Qué consulta de medios respeta a usuarios que prefieren evitar animaciones intensas?',
      options: [
        '@media (color-scheme: light)',
        '@media (prefers-reduced-motion: reduce)',
        '@media (hover: none)',
        '@media (orientation: landscape)'
      ],
      correctIndex: 1,
      explanation:
        'prefers-reduced-motion: reduce permite desactivar o suavizar transiciones para usuarios con sensibilidad al movimiento.'
    },
    {
      category: 'JavaScript',
      question: '¿Qué métodos nativos permiten guardar y recuperar un objeto JavaScript en localStorage?',
      options: [
        'JSON.stringify() al guardar y JSON.parse() al leer',
        'Object.freeze() al guardar y Object.keys() al leer',
        'Array.map() al guardar y Array.filter() al leer',
        'document.write() al guardar y window.alert() al leer'
      ],
      correctIndex: 0,
      explanation:
        'localStorage solo guarda cadenas de texto; por ello se serializa con JSON.stringify() y se reconstruye con JSON.parse().'
    },
    {
      category: 'JavaScript',
      question: '¿Cuál es la principal ventaja de la delegación de eventos frente a asignar un listener por cada tarjeta?',
      options: [
        'Evita escribir código CSS',
        'Reduce la cantidad de listeners en memoria y funciona con elementos renderizados dinámicamente',
        'Impide que el usuario use el teclado',
        'Convierte JavaScript en código síncrono de servidor'
      ],
      correctIndex: 1,
      explanation:
        'Al escuchar en el contenedor padre, un solo manejador atiende todas las tarjetas presentes y futuras sin duplicar listeners.'
    },
    {
      category: 'JavaScript',
      question: '¿Por qué conviene envolver las lecturas y escrituras de localStorage en un bloque try/catch?',
      options: [
        'Para acelerar la velocidad de la CPU',
        'Para manejar errores si el almacenamiento está bloqueado, lleno o contiene JSON corrupto',
        'Porque JavaScript no permite llamar a localStorage sin try/catch',
        'Para encriptar automáticamente los datos en el servidor'
      ],
      correctIndex: 1,
      explanation:
        'En modos privados estrictos o ante datos dañados, JSON.parse o setItem pueden lanzar excepciones que try/catch controla sin romper la app.'
    },
    {
      category: 'Git & MSP',
      question: '¿Qué comando crea y cambia inmediatamente a la nueva rama msp/pagina-educativa?',
      options: [
        'git merge msp/pagina-educativa',
        'git checkout -b msp/pagina-educativa',
        'git remote add msp/pagina-educativa',
        'git status msp/pagina-educativa'
      ],
      correctIndex: 1,
      explanation:
        'git checkout -b <nombre> (o git switch -c <nombre>) crea la rama a partir del commit actual y se posiciona en ella.'
    },
    {
      category: 'Git & MSP',
      question: '¿Cómo se verifica que una carpeta oculta como .IA/ esté rastreada o lista para commit en Git?',
      options: [
        'Ejecutando git status después de git add .',
        'Borrando el archivo README.md',
        'Ejecutando git remote -v',
        'Cambiando el nombre de la carpeta a IA_publica'
      ],
      correctIndex: 0,
      explanation:
        'Git no ignora carpetas por empezar con punto salvo que estén en .gitignore; git status confirma su inclusión en el área de preparación.'
    },
    {
      category: 'Git & MSP',
      question: '¿Qué hace el modificador -u en el comando git push -u origin msp/pagina-educativa?',
      options: [
        'Elimina los commits anteriores del repositorio',
        'Configura la rama remota como seguimiento (upstream) de la rama local actual',
        'Fusiona automáticamente la rama con main sin revisión',
        'Desinstala Git del equipo local'
      ],
      correctIndex: 1,
      explanation:
        'El flag -u (--set-upstream) vincula la rama local con su equivalente en origin para futuros git push o git pull.'
    },
    {
      category: 'Git & MSP',
      question: '¿Cuál es un ejemplo correcto de commit semántico para la implementación de la web educativa?',
      options: [
        'cambios varios finales',
        'feat(web): implementa plataforma educativa dinámica con quiz y localStorage',
        'asdf123',
        'git commit final'
      ],
      correctIndex: 1,
      explanation:
        'Los commits semánticos usan un prefijo estándar (como feat, docs o fix) seguido de un mensaje breve y descriptivo.'
    }
  ];

  // Estado en memoria de la aplicación
  const state = {
    searchTerm: '',
    selectedCategory: 'Todas',
    statusFilter: 'all',
    expandedLessons: new Set(),
    progress: loadProgress(),
    quiz: {
      questions: [],
      currentIndex: 0,
      score: 0,
      answeredCurrent: false
    }
  };

  // Referencias al DOM
  const dom = {
    statCompletedCount: document.getElementById('stat-completed-count'),
    statCompletedPct: document.getElementById('stat-completed-pct'),
    overallProgressTrack: document.getElementById('overall-progress-track'),
    overallProgressFill: document.getElementById('overall-progress-fill'),
    statBestScore: document.getElementById('stat-best-score'),
    statBestDetail: document.getElementById('stat-best-detail'),
    statLevel: document.getElementById('stat-level'),
    statAttempts: document.getElementById('stat-attempts'),

    btnResetProgress: document.getElementById('btn-reset-progress'),
    resetConfirmBox: document.getElementById('reset-confirm-box'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),
    btnCancelReset: document.getElementById('btn-cancel-reset'),

    searchInput: document.getElementById('search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    categoryFilters: document.getElementById('category-filters'),
    statusFilter: document.getElementById('status-filter'),
    resultsCount: document.getElementById('results-count'),
    lessonsGrid: document.getElementById('lessons-grid'),
    emptyState: document.getElementById('empty-state'),
    btnResetFilters: document.getElementById('btn-reset-filters'),

    btnRestartQuiz: document.getElementById('btn-restart-quiz'),
    quizProgressText: document.getElementById('quiz-progress-text'),
    quizScoreBadge: document.getElementById('quiz-score-badge'),
    quizProgressTrack: document.getElementById('quiz-progress-track'),
    quizProgressFill: document.getElementById('quiz-progress-fill'),
    quizCard: document.getElementById('quiz-card'),
    quizQuestionCategory: document.getElementById('quiz-question-category'),
    quizQuestionText: document.getElementById('quiz-question-text'),
    quizOptions: document.getElementById('quiz-options'),
    quizFeedback: document.getElementById('quiz-feedback'),
    quizFeedbackTitle: document.getElementById('quiz-feedback-title'),
    quizFeedbackText: document.getElementById('quiz-feedback-text'),
    btnNextQuestion: document.getElementById('btn-next-question'),

    quizResults: document.getElementById('quiz-results'),
    quizRecordBadge: document.getElementById('quiz-record-badge'),
    quizFinalScore: document.getElementById('quiz-final-score'),
    quizFinalPct: document.getElementById('quiz-final-pct'),
    quizFinalMessage: document.getElementById('quiz-final-message'),
    btnRetryQuiz: document.getElementById('btn-retry-quiz')
  };

  /**
   * Estructura por defecto para el progreso persistido.
   */
  function getDefaultProgress() {
    return {
      completedLessons: [],
      bestScore: null,
      bestTotal: QUIZ_QUESTIONS_PER_ATTEMPT,
      bestPercentage: 0,
      quizzesTaken: 0
    };
  }

  /**
   * Lee y valida el progreso guardado en localStorage.
   */
  function loadProgress() {
    const fallback = getDefaultProgress();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;

      const parsed = JSON.parse(raw);
      const validIds = new Set(LESSONS.map((lesson) => lesson.id));
      const completedLessons = Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((id) => validIds.has(id))
        : [];

      return {
        completedLessons: Array.from(new Set(completedLessons)),
        bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : null,
        bestTotal: typeof parsed.bestTotal === 'number' ? parsed.bestTotal : QUIZ_QUESTIONS_PER_ATTEMPT,
        bestPercentage: typeof parsed.bestPercentage === 'number' ? parsed.bestPercentage : 0,
        quizzesTaken: typeof parsed.quizzesTaken === 'number' ? parsed.quizzesTaken : 0
      };
    } catch (error) {
      return fallback;
    }
  }

  /**
   * Persiste el progreso actual en localStorage de forma segura.
   */
  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (error) {
      // Silencioso en modos de navegación sin almacenamiento disponible
    }
  }

  /**
   * Escapa caracteres especiales HTML para mostrar fragmentos de código sin interpretarlos.
   */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Baraja una copia de un arreglo usando el algoritmo Fisher-Yates.
   */
  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Actualiza los indicadores visuales del panel de progreso.
   */
  function renderProgressDashboard() {
    const totalLessons = LESSONS.length;
    const completedCount = state.progress.completedLessons.length;
    const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    dom.statCompletedCount.textContent = `${completedCount} / ${totalLessons}`;
    dom.statCompletedPct.textContent = `${pct}%`;
    dom.overallProgressTrack.setAttribute('aria-valuenow', String(pct));
    dom.overallProgressFill.style.width = `${pct}%`;

    if (state.progress.bestScore === null) {
      dom.statBestScore.textContent = 'Sin intentos';
      dom.statBestDetail.textContent = 'Completa una evaluación para registrar tu récord.';
    } else {
      dom.statBestScore.textContent = `${state.progress.bestScore} / ${state.progress.bestTotal}`;
      dom.statBestDetail.textContent = `Efectividad máxima: ${state.progress.bestPercentage}%`;
    }

    let levelLabel = 'Inicial';
    if (pct === 100 && state.progress.bestPercentage >= 80) {
      levelLabel = 'Dominado';
    } else if (pct >= 50) {
      levelLabel = 'Avanzado';
    } else if (pct > 0 || state.progress.quizzesTaken > 0) {
      levelLabel = 'En progreso';
    }

    dom.statLevel.textContent = levelLabel;
    const attemptWord = state.progress.quizzesTaken === 1 ? 'cuestionario completado' : 'cuestionarios completados';
    dom.statAttempts.textContent = `${state.progress.quizzesTaken} ${attemptWord}`;
  }

  /**
   * Filtra las lecciones según texto de búsqueda, categoría y estado.
   */
  function getFilteredLessons() {
    const query = state.searchTerm.trim().toLowerCase();
    const completedSet = new Set(state.progress.completedLessons);

    return LESSONS.filter((lesson) => {
      const isCompleted = completedSet.has(lesson.id);

      if (state.selectedCategory !== 'Todas' && lesson.category !== state.selectedCategory) {
        return false;
      }

      if (state.statusFilter === 'completed' && !isCompleted) {
        return false;
      }
      if (state.statusFilter === 'pending' && isCompleted) {
        return false;
      }

      if (!query) return true;

      const searchableText = [
        lesson.title,
        lesson.summary,
        lesson.explanation,
        lesson.category,
        lesson.example,
        lesson.tags.join(' ')
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }

  /**
   * Renderiza las tarjetas de aprendizaje filtradas.
   */
  function renderLessons() {
    const filtered = getFilteredLessons();
    const completedSet = new Set(state.progress.completedLessons);

    dom.resultsCount.textContent = `Mostrando ${filtered.length} de ${LESSONS.length} temas`;

    if (filtered.length === 0) {
      dom.lessonsGrid.innerHTML = '';
      dom.emptyState.hidden = false;
      return;
    }

    dom.emptyState.hidden = true;

    const cardsMarkup = filtered
      .map((lesson) => {
        const isCompleted = completedSet.has(lesson.id);
        const isExpanded = state.expandedLessons.has(lesson.id);
        const detailId = `detail-${lesson.id}`;

        return `
          <article class="lesson-card ${isCompleted ? 'is-completed' : ''}">
            <div>
              <div class="lesson-meta">
                <span class="badge">${escapeHtml(lesson.category)}</span>
                <span class="lesson-duration">${escapeHtml(lesson.duration)}</span>
              </div>

              <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
              <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>

              <div id="${detailId}" class="lesson-details" ${isExpanded ? '' : 'hidden'}>
                <h4>Explicación conceptual</h4>
                <p>${escapeHtml(lesson.explanation)}</p>

                <div class="code-block-header">
                  <h4>Ejemplo práctico</h4>
                  <button
                    type="button"
                    class="btn-copy-code"
                    data-action="copy-code"
                    data-id="${lesson.id}"
                  >
                    Copiar código
                  </button>
                </div>
                <pre class="code-example"><code>${escapeHtml(lesson.example)}</code></pre>

                <div class="lesson-tip">
                  <strong>Consejo clave:</strong> ${escapeHtml(lesson.tip)}
                </div>
              </div>
            </div>

            <div class="lesson-actions">
              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="toggle-detail"
                data-id="${lesson.id}"
                aria-expanded="${isExpanded}"
                aria-controls="${detailId}"
              >
                ${isExpanded ? 'Ocultar detalle' : 'Ver explicación y ejemplo'}
              </button>

              <button
                type="button"
                class="btn btn-sm btn-complete ${isCompleted ? 'is-completed' : ''}"
                data-action="toggle-complete"
                data-id="${lesson.id}"
                aria-pressed="${isCompleted}"
              >
                ${isCompleted ? '✓ Completado' : 'Marcar completado'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    dom.lessonsGrid.innerHTML = cardsMarkup;
  }

  /**
   * Alterna el estado de completado de una lección y persiste el cambio.
   */
  function toggleLessonComplete(lessonId) {
    const index = state.progress.completedLessons.indexOf(lessonId);
    if (index === -1) {
      state.progress.completedLessons.push(lessonId);
    } else {
      state.progress.completedLessons.splice(index, 1);
    }
    saveProgress();
    renderProgressDashboard();
    renderLessons();
  }

  /**
   * Inicia o reinicia el cuestionario seleccionando preguntas aleatorias.
   */
  function startQuiz() {
    state.quiz.questions = shuffleArray(QUIZ_BANK).slice(0, QUIZ_QUESTIONS_PER_ATTEMPT);
    state.quiz.currentIndex = 0;
    state.quiz.score = 0;
    state.quiz.answeredCurrent = false;

    dom.quizResults.hidden = true;
    dom.quizCard.hidden = false;
    renderQuizQuestion();
  }

  /**
   * Renderiza la pregunta actual, sus opciones y la barra de progreso del Quiz.
   */
  function renderQuizQuestion() {
    const { questions, currentIndex, score } = state.quiz;
    const total = questions.length;
    const current = questions[currentIndex];
    const progressPct = Math.round((currentIndex / total) * 100);

    state.quiz.answeredCurrent = false;

    dom.quizProgressText.textContent = `Pregunta ${currentIndex + 1} de ${total}`;
    dom.quizScoreBadge.textContent = `Puntaje: ${score} / ${total}`;
    dom.quizProgressTrack.setAttribute('aria-valuenow', String(progressPct));
    dom.quizProgressFill.style.width = `${progressPct}%`;

    dom.quizQuestionCategory.textContent = current.category;
    dom.quizQuestionText.textContent = current.question;

    dom.quizFeedback.hidden = true;
    dom.quizFeedback.classList.remove('is-correct', 'is-incorrect');

    dom.btnNextQuestion.disabled = true;
    dom.btnNextQuestion.textContent =
      currentIndex + 1 === total ? 'Ver resultado final' : 'Siguiente pregunta';

    dom.quizOptions.innerHTML = current.options
      .map(
        (optionText, index) => `
          <button type="button" class="quiz-option" data-option-index="${index}">
            <span class="option-letter">${OPTION_LETTERS[index]}</span>
            <span>${escapeHtml(optionText)}</span>
          </button>
        `
      )
      .join('');
  }

  /**
   * Valida inmediatamente la opción seleccionada y muestra la explicación.
   */
  function handleQuizAnswer(selectedIndex) {
    if (state.quiz.answeredCurrent) return;
    state.quiz.answeredCurrent = true;

    const current = state.quiz.questions[state.quiz.currentIndex];
    const total = state.quiz.questions.length;
    const isCorrect = selectedIndex === current.correctIndex;

    if (isCorrect) {
      state.quiz.score += 1;
    }

    // Actualizar marcador y barra de progreso tras responder la pregunta actual
    const answeredPct = Math.round(((state.quiz.currentIndex + 1) / total) * 100);
    dom.quizScoreBadge.textContent = `Puntaje: ${state.quiz.score} / ${total}`;
    dom.quizProgressTrack.setAttribute('aria-valuenow', String(answeredPct));
    dom.quizProgressFill.style.width = `${answeredPct}%`;

    const optionButtons = dom.quizOptions.querySelectorAll('.quiz-option');
    optionButtons.forEach((btn) => {
      const idx = Number(btn.dataset.optionIndex);
      btn.disabled = true;

      if (idx === current.correctIndex) {
        btn.classList.add('is-correct');
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add('is-incorrect');
      }
    });

    dom.quizFeedback.hidden = false;
    dom.quizFeedback.classList.add(isCorrect ? 'is-correct' : 'is-incorrect');
    dom.quizFeedbackTitle.textContent = isCorrect
      ? '¡Respuesta correcta!'
      : `Respuesta incorrecta. La opción correcta es la ${OPTION_LETTERS[current.correctIndex]}.`;
    dom.quizFeedbackText.textContent = current.explanation;

    dom.btnNextQuestion.disabled = false;
  }

  /**
   * Muestra el resumen final del cuestionario y actualiza el récord en localStorage.
   */
  function finishQuiz() {
    const total = state.quiz.questions.length;
    const score = state.quiz.score;
    const pct = Math.round((score / total) * 100);

    const isNewRecord =
      state.progress.bestScore === null ||
      pct > state.progress.bestPercentage ||
      (pct === state.progress.bestPercentage && score > state.progress.bestScore);

    state.progress.quizzesTaken += 1;
    if (isNewRecord) {
      state.progress.bestScore = score;
      state.progress.bestTotal = total;
      state.progress.bestPercentage = pct;
    }

    saveProgress();
    renderProgressDashboard();

    dom.quizCard.hidden = true;
    dom.quizResults.hidden = false;
    dom.quizRecordBadge.hidden = !isNewRecord;
    dom.quizFinalScore.textContent = `${score} de ${total} respuestas correctas`;
    dom.quizFinalPct.textContent = `${pct}%`;

    if (pct === 100) {
      dom.quizFinalMessage.textContent =
        'Excelente dominio de todos los módulos. Estás listo para entregar tu proyecto.';
    } else if (pct >= 70) {
      dom.quizFinalMessage.textContent =
        'Muy buen desempeño. Puedes repasar los detalles de las tarjetas para alcanzar el 100%.';
    } else {
      dom.quizFinalMessage.textContent =
        'Buen punto de partida. Revisa las tarjetas de estudio y vuelve a intentar el cuestionario.';
    }
  }

  /**
   * Copia el ejemplo de código al portapapeles con feedback temporal en el botón.
   */
  function copyLessonCode(lessonId, buttonEl) {
    const lesson = LESSONS.find((item) => item.id === lessonId);
    if (!lesson) return;

    const showCopiedState = () => {
      const original = buttonEl.textContent;
      buttonEl.textContent = '¡Copiado!';
      window.setTimeout(() => {
        buttonEl.textContent = original;
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lesson.example).then(showCopiedState).catch(() => {});
    }
  }

  /**
   * Registra todos los manejadores de eventos de la interfaz.
   */
  function bindEvents() {
    // Búsqueda en tiempo real
    dom.searchInput.addEventListener('input', (event) => {
      state.searchTerm = event.target.value;
      dom.btnClearSearch.hidden = state.searchTerm.length === 0;
      renderLessons();
    });

    dom.btnClearSearch.addEventListener('click', () => {
      state.searchTerm = '';
      dom.searchInput.value = '';
      dom.btnClearSearch.hidden = true;
      dom.searchInput.focus();
      renderLessons();
    });

    // Filtro por categoría
    dom.categoryFilters.addEventListener('click', (event) => {
      const chip = event.target.closest('.filter-chip');
      if (!chip) return;

      state.selectedCategory = chip.dataset.category;
      dom.categoryFilters.querySelectorAll('.filter-chip').forEach((btn) => {
        btn.classList.toggle('is-active', btn === chip);
      });
      renderLessons();
    });

    // Filtro por estado (todos / pendientes / completados)
    dom.statusFilter.addEventListener('change', (event) => {
      state.statusFilter = event.target.value;
      renderLessons();
    });

    // Restablecer filtros desde el estado vacío
    dom.btnResetFilters.addEventListener('click', () => {
      state.searchTerm = '';
      state.selectedCategory = 'Todas';
      state.statusFilter = 'all';
      dom.searchInput.value = '';
      dom.btnClearSearch.hidden = true;
      dom.statusFilter.value = 'all';
      dom.categoryFilters.querySelectorAll('.filter-chip').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.category === 'Todas');
      });
      renderLessons();
    });

    // Delegación de eventos en tarjetas de aprendizaje
    dom.lessonsGrid.addEventListener('click', (event) => {
      const actionBtn = event.target.closest('[data-action]');
      if (!actionBtn) return;

      const { action, id } = actionBtn.dataset;

      if (action === 'toggle-detail') {
        if (state.expandedLessons.has(id)) {
          state.expandedLessons.delete(id);
        } else {
          state.expandedLessons.add(id);
        }
        renderLessons();
      } else if (action === 'toggle-complete') {
        toggleLessonComplete(id);
      } else if (action === 'copy-code') {
        copyLessonCode(id, actionBtn);
      }
    });

    // Confirmación y reinicio de progreso guardado
    dom.btnResetProgress.addEventListener('click', () => {
      dom.resetConfirmBox.hidden = false;
    });

    dom.btnCancelReset.addEventListener('click', () => {
      dom.resetConfirmBox.hidden = true;
    });

    dom.btnConfirmReset.addEventListener('click', () => {
      state.progress = getDefaultProgress();
      saveProgress();
      dom.resetConfirmBox.hidden = true;
      renderProgressDashboard();
      renderLessons();
    });

    // Eventos del cuestionario dinámico
    dom.quizOptions.addEventListener('click', (event) => {
      const optionBtn = event.target.closest('.quiz-option');
      if (!optionBtn) return;
      handleQuizAnswer(Number(optionBtn.dataset.optionIndex));
    });

    dom.btnNextQuestion.addEventListener('click', () => {
      if (state.quiz.currentIndex + 1 < state.quiz.questions.length) {
        state.quiz.currentIndex += 1;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });

    dom.btnRestartQuiz.addEventListener('click', startQuiz);
    dom.btnRetryQuiz.addEventListener('click', startQuiz);
  }

  /**
   * Inicializa la aplicación cuando el DOM está listo.
   */
  function init() {
    bindEvents();
    renderProgressDashboard();
    renderLessons();
    startQuiz();
  }

  init();
})();
