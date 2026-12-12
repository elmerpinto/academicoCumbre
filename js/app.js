'use strict';

/**
 * Portal Académico - Centro Educativo Horizonte
 * Aplicación dinámica 100% cliente (sin base de datos), respaldada en localStorage.
 */
(() => {
  const STORAGE_KEY = 'centroEducativo_app_v1';

  const NOTICES = [
    {
      "id": "av-1797027923186",
      "level": "General",
      "date": "11 Dic 2026",
      "title": "Feria de Ciencias 2026: Cronograma y Premiación",
      "summary": "Conoce el orden de exposición de proyectos científicos y los horarios de evaluación del jurado en el patio central.",
      "detail": "La apertura de stands será a las 08:30, las presentaciones ante el jurado evaluador se realizarán de 09:30 a 12:00 y la ceremonia de premiación tendrá lugar a las 12:30. Se invita a toda la comunidad educativa a participar."
    },
    {
      id: 'av-1',
      level: 'General',
      date: '14 Dic 2026',
      title: 'Feria Anual de Ciencias y Tecnología',
      summary: 'Exposición de proyectos estudiantiles en el patio central de 09:00 a 13:00. Asistencia abierta a familias.',
      detail: 'Los equipos inscritos deben presentarse 30 minutos antes en su stand asignado con su ficha técnica impresa.'
    },
    {
      id: 'av-2',
      level: 'Secundaria',
      date: '16 Dic 2026',
      title: 'Cierre de Evaluaciones del Tercer Trimestre',
      summary: 'Verifica tus promedios preliminares en el simulador de notas antes de la entrega oficial de boletines.',
      detail: 'Cualquier solicitud de revisión se atiende directamente en Coordinación Académica de 08:00 a 12:30.'
    },
    {
      id: 'av-3',
      level: 'Primaria',
      date: '18 Dic 2026',
      title: 'Jornada de Lectura Creativa',
      summary: 'Actividad interdisciplinaria en biblioteca escolar para estudiantes de 1° a 6° de Primaria.',
      detail: 'Cada estudiante puede traer su libro favorito para compartir una reseña breve en aula.'
    },
    {
      id: 'av-4',
      level: 'General',
      date: '21 Dic 2026',
      title: 'Reunión Informativa de Padres y Tutores',
      summary: 'Presentación del calendario académico 2027 y orientaciones sobre inscripción temprana.',
      detail: 'Se realizará en el auditorio principal en dos turnos: Primaria (08:30) y Secundaria (10:30).'
    }
  ];

  const COURSES = [
    {
      id: 'mat-sec',
      name: 'Matemáticas Aplicadas',
      level: 'Secundaria',
      teacher: 'Prof. Carlos Mendoza',
      schedule: 'Lun y Mié · 08:00 - 09:30',
      room: 'Aula 204',
      summary: 'Álgebra, funciones lineales y resolución de problemas aplicados.'
    },
    {
      id: 'fis-sec',
      name: 'Física Experimental',
      level: 'Secundaria',
      teacher: 'Lic. Andrea Rojas',
      schedule: 'Mar y Jue · 09:45 - 11:15',
      room: 'Lab. Ciencias',
      summary: 'Cinemática, leyes de Newton y prácticas demostrativas.'
    },
    {
      id: 'inf-sec',
      name: 'Programación y Lógica',
      level: 'Secundaria',
      teacher: 'Ing. Diego Paredes',
      schedule: 'Vie · 10:00 - 12:00',
      room: 'Sala Cómputo 1',
      summary: 'Algoritmos básicos, diseño web y pensamiento computacional.'
    },
    {
      id: 'len-pri',
      name: 'Lenguaje y Redacción',
      level: 'Primaria',
      teacher: 'Prof. Valeria Quispe',
      schedule: 'Lun y Jue · 08:00 - 09:30',
      room: 'Aula 102',
      summary: 'Comprensión lectora, ortografía y producción de textos.'
    },
    {
      id: 'cs-pri',
      name: 'Ciencias Naturales',
      level: 'Primaria',
      teacher: 'Prof. Marcos Salazar',
      schedule: 'Mar y Vie · 08:30 - 10:00',
      room: 'Aula 105',
      summary: 'Ecosistemas, cuidado ambiental y método científico inicial.'
    },
    {
      id: 'ing-gen',
      name: 'Inglés Comunicativo',
      level: 'Secundaria',
      teacher: 'Lic. Sofía Vargas',
      schedule: 'Mié y Vie · 11:30 - 13:00',
      room: 'Aula Idiomas',
      summary: 'Expresión oral, vocabulario académico y comprensión auditiva.'
    },
    {
      id: 'bd1-sec',
      name: 'Base de Datos I',
      level: 'Secundaria',
      teacher: 'Ing. Laura Morales',
      schedule: 'Mar y Jue · 11:30 - 13:00',
      room: 'Sala Cómputo 2',
      summary: 'Modelado entidad-relación, diseño de tablas, normalización y consultas SQL.'
    },
    {
      id: 'bd2-sec',
      name: 'BASE DE DATOS II',
      level: 'Secundaria',
      teacher: 'Ing. Juan Perez',
      schedule: 'Mar y Jue · 11:30 - 13:00',
      room: 'Sala Cómputo 1',
      summary: 'Modelado entidad-relación, diseño de tablas, normalización y consultas SQL.'
    }
  ];

  const DEFAULT_STATE = {
    theme: 'light',
    enrolledIds: ['mat-sec', 'inf-sec'],
    grades: [
      { id: 'g-1', subject: 'Matemáticas Aplicadas', score: 88, type: 'Parcial' },
      { id: 'g-2', subject: 'Programación y Lógica', score: 94, type: 'Proyecto' }
    ],
    tasks: [
      { id: 't-1', title: 'Resolver guía de ecuaciones lineales', subject: 'Matemáticas', date: '2026-12-15', done: false },
      { id: 't-2', title: 'Entregar maqueta de energía limpia', subject: 'Física', date: '2026-12-17', done: true }
    ]
  };

  let appState = loadState();
  const expandedNotices = new Set();

  const dom = {
    liveDate: document.getElementById('live-date'),
    btnTheme: document.getElementById('btn-theme'),
    navTabs: document.querySelectorAll('.nav-tab'),
    viewPanels: document.querySelectorAll('.view-panel'),

    kpiCursos: document.getElementById('kpi-cursos'),
    kpiPromedio: document.getElementById('kpi-promedio'),
    kpiTareas: document.getElementById('kpi-tareas'),
    kpiAvisos: document.getElementById('kpi-avisos'),

    noticeSearch: document.getElementById('notice-search'),
    noticeLevel: document.getElementById('notice-level'),
    noticesList: document.getElementById('notices-list'),

    courseSearch: document.getElementById('course-search'),
    courseLevel: document.getElementById('course-level'),
    coursesGrid: document.getElementById('courses-grid'),
    scheduleCount: document.getElementById('schedule-count'),
    scheduleBody: document.getElementById('schedule-body'),
    btnClearSchedule: document.getElementById('btn-clear-schedule'),

    gradeForm: document.getElementById('grade-form'),
    gradeSubject: document.getElementById('grade-subject'),
    gradeScore: document.getElementById('grade-score'),
    gradeType: document.getElementById('grade-type'),
    gradesSummary: document.getElementById('grades-summary'),
    gradesList: document.getElementById('grades-list'),
    btnResetGrades: document.getElementById('btn-reset-grades'),

    taskForm: document.getElementById('task-form'),
    taskTitle: document.getElementById('task-title'),
    taskSubject: document.getElementById('task-subject'),
    taskDate: document.getElementById('task-date'),
    taskFilter: document.getElementById('task-filter'),
    tasksList: document.getElementById('tasks-list'),
    tasksEmpty: document.getElementById('tasks-empty'),

    btnResetAll: document.getElementById('btn-reset-all')
  };

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        enrolledIds: Array.isArray(parsed.enrolledIds) ? parsed.enrolledIds : [],
        grades: Array.isArray(parsed.grades) ? parsed.grades : [],
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : []
      };
    } catch {
      return cloneDefaults();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch {
      // Silencioso si el navegador bloquea almacenamiento local
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyTheme() {
    const isDark = appState.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    dom.btnTheme.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
    dom.btnTheme.setAttribute('aria-pressed', String(isDark));
  }

  function switchView(viewName) {
    dom.navTabs.forEach((tab) => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    dom.viewPanels.forEach((panel) => {
      const match = panel.id === `view-${viewName}`;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });
  }

  function renderKpis() {
    const enrolledValid = appState.enrolledIds.filter((id) => COURSES.some((c) => c.id === id));
    const grades = appState.grades;
    const avg = grades.length
      ? (grades.reduce((acc, g) => acc + Number(g.score), 0) / grades.length).toFixed(1)
      : '0.0';
    const pendingTasks = appState.tasks.filter((t) => !t.done).length;

    dom.kpiCursos.textContent = String(enrolledValid.length);
    dom.kpiPromedio.textContent = avg;
    dom.kpiTareas.textContent = String(pendingTasks);
    dom.kpiAvisos.textContent = String(NOTICES.length);
  }

  function renderNotices() {
    const query = dom.noticeSearch.value.trim().toLowerCase();
    const level = dom.noticeLevel.value;

    const filtered = NOTICES.filter((n) => {
      if (level !== 'Todos' && n.level !== level) return false;
      if (!query) return true;
      return `${n.title} ${n.summary} ${n.detail} ${n.level}`.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      dom.noticesList.innerHTML = '<p class="empty-note">No hay avisos que coincidan con tu búsqueda.</p>';
      return;
    }

    dom.noticesList.innerHTML = filtered
      .map((n) => {
        const isOpen = expandedNotices.has(n.id);
        return `
          <article class="notice-item">
            <div class="notice-top">
              <span class="badge">${escapeHtml(n.level)}</span>
              <span class="notice-date">${escapeHtml(n.date)}</span>
            </div>
            <h4>${escapeHtml(n.title)}</h4>
            <p>${escapeHtml(n.summary)}</p>
            ${isOpen ? `<p><strong>Detalle:</strong> ${escapeHtml(n.detail)}</p>` : ''}
            <button type="button" class="btn btn-secondary btn-sm" data-notice-id="${n.id}">
              ${isOpen ? 'Ocultar detalle' : 'Leer circular completa'}
            </button>
          </article>
        `;
      })
      .join('');
  }

  function renderCoursesAndSchedule() {
    const query = dom.courseSearch.value.trim().toLowerCase();
    const level = dom.courseLevel.value;
    const enrolledSet = new Set(appState.enrolledIds);

    const filtered = COURSES.filter((c) => {
      if (level !== 'Todos' && c.level !== level) return false;
      if (!query) return true;
      return `${c.name} ${c.teacher} ${c.room} ${c.summary}`.toLowerCase().includes(query);
    });

    dom.coursesGrid.innerHTML = filtered.length
      ? filtered
          .map((c) => {
            const enrolled = enrolledSet.has(c.id);
            return `
              <article class="course-card">
                <div class="course-top">
                  <span class="badge">${escapeHtml(c.level)}</span>
                  <span class="course-room">${escapeHtml(c.room)}</span>
                </div>
                <h4>${escapeHtml(c.name)}</h4>
                <p>${escapeHtml(c.summary)}</p>
                <div class="course-meta">
                  <div><strong>Docente:</strong> ${escapeHtml(c.teacher)}</div>
                  <div><strong>Horario:</strong> ${escapeHtml(c.schedule)}</div>
                </div>
                <button
                  type="button"
                  class="btn btn-sm ${enrolled ? 'btn-danger-outline' : 'btn-primary'}"
                  data-enroll-id="${c.id}"
                >
                  ${enrolled ? 'Retirar del horario' : 'Inscribir materia'}
                </button>
              </article>
            `;
          })
          .join('')
      : '<p class="empty-note">No se encontraron materias con ese criterio.</p>';

    const enrolledCourses = COURSES.filter((c) => enrolledSet.has(c.id));
    dom.scheduleCount.textContent = String(enrolledCourses.length);

    dom.scheduleBody.innerHTML = enrolledCourses.length
      ? enrolledCourses
          .map(
            (c) => `
              <tr>
                <td><strong>${escapeHtml(c.name)}</strong></td>
                <td>${escapeHtml(c.level)}</td>
                <td>${escapeHtml(c.teacher)}</td>
                <td>${escapeHtml(c.schedule)}</td>
                <td>${escapeHtml(c.room)}</td>
                <td>
                  <button type="button" class="btn btn-danger-outline btn-sm" data-enroll-id="${c.id}">
                    Quitar
                  </button>
                </td>
              </tr>
            `
          )
          .join('')
      : '<tr><td colspan="6">Aún no tienes materias inscritas en tu horario.</td></tr>';
  }

  function renderGrades() {
    const grades = appState.grades;
    if (grades.length === 0) {
      dom.gradesSummary.textContent = 'Sin calificaciones registradas.';
      dom.gradesList.innerHTML = '<p class="empty-note">Agrega una calificación en el formulario para calcular tu promedio.</p>';
      return;
    }

    const avg = grades.reduce((sum, item) => sum + Number(item.score), 0) / grades.length;
    const statusLabel = avg >= 70 ? 'Rendimiento Aprobatorio' : avg >= 51 ? 'En Proceso (Reforzamiento)' : 'Requiere Apoyo';
    dom.gradesSummary.textContent = `Promedio actual: ${avg.toFixed(1)} / 100 · ${statusLabel}`;

    dom.gradesList.innerHTML = grades
      .map((item) => {
        const score = Math.max(0, Math.min(100, Number(item.score)));
        const badgeClass = score >= 70 ? 'badge-success' : score >= 51 ? 'badge-warning' : 'badge-danger';
        return `
          <div class="grade-row">
            <div class="grade-row-head">
              <div>
                <strong>${escapeHtml(item.subject)}</strong>
                <span class="badge">${escapeHtml(item.type)}</span>
              </div>
              <div>
                <span class="badge ${badgeClass}">${score.toFixed(1)} pts</span>
                <button type="button" class="btn btn-danger-outline btn-sm" data-delete-grade="${item.id}">
                  Eliminar
                </button>
              </div>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${score}%;"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderTasks() {
    const filter = dom.taskFilter.value;
    const filtered = appState.tasks.filter((task) => {
      if (filter === 'pending') return !task.done;
      if (filter === 'done') return task.done;
      return true;
    });

    dom.tasksEmpty.hidden = filtered.length > 0;

    dom.tasksList.innerHTML = filtered
      .map(
        (task) => `
          <div class="task-row ${task.done ? 'is-done' : ''}">
            <div class="task-row-main">
              <label class="task-check">
                <input type="checkbox" data-toggle-task="${task.id}" ${task.done ? 'checked' : ''}>
                <span class="task-title">${escapeHtml(task.title)}</span>
              </label>
              <button type="button" class="btn btn-danger-outline btn-sm" data-delete-task="${task.id}">
                Eliminar
              </button>
            </div>
            <div class="task-meta">
              Materia: <strong>${escapeHtml(task.subject)}</strong> &middot; Entrega: ${escapeHtml(task.date)}
            </div>
          </div>
        `
      )
      .join('');
  }

  function renderAll() {
    applyTheme();
    renderKpis();
    renderNotices();
    renderCoursesAndSchedule();
    renderGrades();
    renderTasks();
  }

  function bindEvents() {
    dom.navTabs.forEach((tab) => {
      tab.addEventListener('click', () => switchView(tab.dataset.view));
    });

    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.goto));
    });

    dom.btnTheme.addEventListener('click', () => {
      appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    dom.noticeSearch.addEventListener('input', renderNotices);
    dom.noticeLevel.addEventListener('change', renderNotices);
    dom.noticesList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-notice-id]');
      if (!btn) return;
      const id = btn.dataset.noticeId;
      if (expandedNotices.has(id)) expandedNotices.delete(id);
      else expandedNotices.add(id);
      renderNotices();
    });

    dom.courseSearch.addEventListener('input', renderCoursesAndSchedule);
    dom.courseLevel.addEventListener('change', renderCoursesAndSchedule);

    document.getElementById('view-materias').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-enroll-id]');
      if (!btn) return;
      const id = btn.dataset.enrollId;
      const idx = appState.enrolledIds.indexOf(id);
      if (idx === -1) appState.enrolledIds.push(id);
      else appState.enrolledIds.splice(idx, 1);
      saveState();
      renderKpis();
      renderCoursesAndSchedule();
    });

    dom.btnClearSchedule.addEventListener('click', () => {
      appState.enrolledIds = [];
      saveState();
      renderKpis();
      renderCoursesAndSchedule();
    });

    dom.gradeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const subject = dom.gradeSubject.value.trim();
      const score = Number(dom.gradeScore.value);
      const type = dom.gradeType.value;
      if (!subject || Number.isNaN(score) || score < 0 || score > 100) return;

      appState.grades.unshift({
        id: `g-${Date.now()}`,
        subject,
        score,
        type
      });
      saveState();
      dom.gradeForm.reset();
      renderKpis();
      renderGrades();
    });

    dom.gradesList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-delete-grade]');
      if (!btn) return;
      appState.grades = appState.grades.filter((g) => g.id !== btn.dataset.deleteGrade);
      saveState();
      renderKpis();
      renderGrades();
    });

    dom.btnResetGrades.addEventListener('click', () => {
      appState.grades = [];
      saveState();
      renderKpis();
      renderGrades();
    });

    dom.taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = dom.taskTitle.value.trim();
      const subject = dom.taskSubject.value.trim();
      const date = dom.taskDate.value;
      if (!title || !subject || !date) return;

      appState.tasks.unshift({
        id: `t-${Date.now()}`,
        title,
        subject,
        date,
        done: false
      });
      saveState();
      dom.taskForm.reset();
      renderKpis();
      renderTasks();
    });

    dom.taskFilter.addEventListener('change', renderTasks);

    dom.tasksList.addEventListener('change', (e) => {
      const checkbox = e.target.closest('[data-toggle-task]');
      if (!checkbox) return;
      const target = appState.tasks.find((t) => t.id === checkbox.dataset.toggleTask);
      if (!target) return;
      target.done = checkbox.checked;
      saveState();
      renderKpis();
      renderTasks();
    });

    dom.tasksList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-delete-task]');
      if (!btn) return;
      appState.tasks = appState.tasks.filter((t) => t.id !== btn.dataset.deleteTask);
      saveState();
      renderKpis();
      renderTasks();
    });

    dom.btnResetAll.addEventListener('click', () => {
      appState = cloneDefaults();
      saveState();
      renderAll();
    });
  }

  function init() {
    dom.liveDate.textContent = new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date());

    bindEvents();
    renderAll();
  }

  init();
})();
