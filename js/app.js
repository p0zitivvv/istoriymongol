/**
 * Главный модуль интерфейса и маршрутизации.
 * Управляет всеми экранами: Главная, Тема, Хронология, Словарь/Флэшкарты, Тесты, Моя статистика.
 */
(function () {
  const appRoot = document.getElementById('app-root');
  const breadcrumbsBar = document.getElementById('breadcrumbs-bar');
  const breadcrumbsEl = document.getElementById('breadcrumbs');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const popover = document.getElementById('term-popover');
  const popoverTitle = document.getElementById('term-popover-title');
  const popoverBody = document.getElementById('term-popover-body');
  const popoverMeta = document.getElementById('term-popover-meta');
  const popoverClose = document.getElementById('term-popover-close');

  const appState = {
    view: 'home', // home | topic | timeline | glossary | tests | quiz | results | stats
    topicId: 1,
    highlightSectionId: null,
    timelineTopicFilter: 'all',
    glossarySearch: '',
    glossaryCatFilter: 'all',
    glossaryTopicFilter: 'all',
    flashcardMode: false,
    flashcardIndex: 0,
    flashcardFlipped: false,
    quizSession: null,
    quizIndex: 0,
    quizAnswers: {},
    quizChecked: {}, // для режима "Сразу показывать ответ"
    quizFlags: {},   // метки "сомневаюсь"
    quizImmediate: true,
    quizTimerEnabled: true,
    quizSecondsLeft: 0,
    quizTimerHandle: null,
    lastResult: null,
    resultsOnlyErrors: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function stopQuizTimer() {
    if (appState.quizTimerHandle) {
      clearInterval(appState.quizTimerHandle);
      appState.quizTimerHandle = null;
    }
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function navigate(view, opts = {}) {
    if (view !== 'quiz') stopQuizTimer();
    closePopover();
    appState.view = view;
    if (opts.topicId) appState.topicId = Number(opts.topicId);
    appState.highlightSectionId = opts.sectionId || null;
    render();
    if (opts.sectionId) {
      setTimeout(() => {
        const el = document.getElementById(`sec-${opts.sectionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function updateNavHighlight() {
    const mapView = appState.view === 'quiz' || appState.view === 'results' ? 'tests' : appState.view;
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      btn.classList.toggle('active', target === mapView);
    });
  }

  function renderBreadcrumbs() {
    const crumbs = [{ label: 'Главная', action: () => navigate('home') }];
    if (appState.view === 'topic') {
      const t = window.TOPICS_DATA.find((x) => x.id === appState.topicId);
      crumbs.push({ label: `Тема ${appState.topicId}: ${t ? t.shortTitle : ''}` });
    } else if (appState.view === 'timeline') {
      crumbs.push({ label: 'Хронология (1155–1500)' });
    } else if (appState.view === 'glossary') {
      crumbs.push({ label: 'Словарь и флэшкарты' });
    } else if (appState.view === 'tests') {
      crumbs.push({ label: 'Тесты и варианты' });
    } else if (appState.view === 'quiz') {
      crumbs.push({ label: 'Тесты', action: () => navigate('tests') });
      crumbs.push({ label: appState.quizSession ? appState.quizSession.label : 'Тестирование' });
    } else if (appState.view === 'results') {
      crumbs.push({ label: 'Тесты', action: () => navigate('tests') });
      crumbs.push({ label: 'Итоги теста' });
    } else if (appState.view === 'stats') {
      crumbs.push({ label: 'Моя статистика' });
    }

    if (appState.view === 'home') {
      breadcrumbsBar.hidden = true;
      return;
    }
    breadcrumbsBar.hidden = false;
    breadcrumbsEl.innerHTML = '';
    crumbs.forEach((c, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.textContent = '›';
        breadcrumbsEl.appendChild(sep);
      }
      if (c.action) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'crumb-btn';
        b.textContent = c.label;
        b.addEventListener('click', c.action);
        breadcrumbsEl.appendChild(b);
      } else {
        const s = document.createElement('span');
        s.textContent = c.label;
        breadcrumbsEl.appendChild(s);
      }
    });
  }

  // === ГЛАВНАЯ СТРАНИЦА ===
  function renderHome() {
    const st = window.StorageService.load();
    const mistakesCount = Object.keys(st.mistakes || {}).length;
    const totalQ = window.QuizEngine.getAllQuestions().length;

    const cardsHtml = window.TOPICS_DATA.map((topic) => {
      const studied = st.studiedTopics.includes(topic.id);
      const passed = window.StorageService.hasTopicTestPassed(topic.id);
      const pct = window.StorageService.getLatestTopicPercent(topic.id);
      const pctVal = pct === null ? 0 : pct;
      const pctBadge =
        pct === null
          ? '<span class="badge">Тест не сдан</span>'
          : pct >= 80
          ? `<span class="badge badge-good">Тест: ${pct}%</span>`
          : pct >= 60
          ? `<span class="badge badge-warn">Тест: ${pct}%</span>`
          : `<span class="badge badge-bad">Тест: ${pct}%</span>`;

      return `
        <article class="card topic-card ${topic.colorVar}">
          <div>
            <div class="topic-card-header">
              <span class="badge topic-badge">Тема ${topic.id} · ${escapeHtml(topic.period)}</span>
              ${studied ? '<span class="badge badge-good">✓ Изучено</span>' : '<span class="badge">Не изучено</span>'}
            </div>
            <h2 style="margin-top:10px;">${escapeHtml(topic.title)}</h2>
            <p style="color:var(--text-muted);font-size:0.93rem;">${escapeHtml(topic.summary.slice(0, 155))}…</p>
          </div>
          <div>
            <div class="topic-card-meta" style="margin-bottom:8px;">
              ${pctBadge}
              <span class="badge">${passed ? 'Тест пройден' : 'Попыток: 0'}</span>
            </div>
            <div class="progress-bar-wrap" aria-label="Процент по теме">
              <div class="progress-bar-fill" style="width:${pctVal}%"></div>
            </div>
            <div class="btn-group" style="margin-top:14px;">
              <button type="button" class="btn btn-primary" data-action="learn-topic" data-topic="${topic.id}">Учить</button>
              <button type="button" class="btn btn-secondary" data-action="quiz-topic" data-topic="${topic.id}">Тест по теме</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    appRoot.innerHTML = `
      <section class="hero-card">
        <h1>Подготовка к экзамену по истории Казахстана</h1>
        <p class="hero-subtitle">
          Семь ключевых тем XIII–XV вв.: от Монгольского нашествия до образования Казахского ханства.
          Материал строго по конспекту, наглядные векторные схемы, интерактивная хронология, словарь терминов и банк из <strong>${totalQ} вопросов</strong> с разбором каждой ошибки.
        </p>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" id="home-general-btn">📝 Общий тест (40 вопр.)</button>
          <button type="button" class="btn btn-secondary" id="home-mistakes-btn">🎯 Мои ошибки (${mistakesCount})</button>
          <button type="button" class="btn btn-outline" id="home-variants-btn">🎲 5 вариантов теста</button>
          <button type="button" class="btn btn-outline" id="home-timeline-btn">⏳ Хронология</button>
        </div>
      </section>

      <section aria-label="Темы курса">
        <div class="grid-2">${cardsHtml}</div>
      </section>

      <section aria-label="Сводные схемы">
        ${window.DIAGRAMS.d_four_links()}
        ${window.DIAGRAMS.d_compare_table()}
      </section>
    `;

    appRoot.querySelectorAll('[data-action="learn-topic"]').forEach((btn) => {
      btn.addEventListener('click', () => navigate('topic', { topicId: Number(btn.dataset.topic) }));
    });
    appRoot.querySelectorAll('[data-action="quiz-topic"]').forEach((btn) => {
      btn.addEventListener('click', () => startTopicQuiz(Number(btn.dataset.topic)));
    });
    document.getElementById('home-general-btn').addEventListener('click', startGeneralQuiz);
    document.getElementById('home-mistakes-btn').addEventListener('click', startMistakesQuiz);
    document.getElementById('home-variants-btn').addEventListener('click', () => navigate('tests'));
    document.getElementById('home-timeline-btn').addEventListener('click', () => navigate('timeline'));
  }

  // === СТРАНИЦА ТЕМЫ (УЧЕБНЫЙ РЕЖИМ) ===
  function renderTopic() {
    const topic = window.TOPICS_DATA.find((t) => t.id === appState.topicId) || window.TOPICS_DATA[0];
    const studied = window.StorageService.isTopicStudied(topic.id);

    const sectionsHtml = topic.sections.map((sec, idx) => {
      const isHighlighted = appState.highlightSectionId === sec.id;
      const expanded = isHighlighted || idx === 0;
      const diagramsHtml = (sec.diagramIds || []).map((did) => (window.DIAGRAMS[did] ? window.DIAGRAMS[did]() : '')).join('');
      return `
        <article id="sec-${sec.id}" class="section-accordion ${isHighlighted ? 'highlighted' : ''}">
          <button type="button" class="accordion-trigger" aria-expanded="${expanded ? 'true' : 'false'}" aria-controls="body-${sec.id}">
            <span>${escapeHtml(sec.title)}</span>
            <span class="accordion-chevron" aria-hidden="true">▼</span>
          </button>
          <div id="body-${sec.id}" class="accordion-body" ${expanded ? '' : 'hidden'}>
            ${sec.blocks.join('\n')}
            ${diagramsHtml}
          </div>
        </article>
      `;
    }).join('');

    const imagesHtml = (topic.images || []).map((img) => `
      <figure class="media-figure">
        <div class="media-img-box">
          <img src="${escapeHtml(img.url)}" alt="${escapeHtml(img.alt)}" loading="lazy"
               data-fallback-title="${escapeHtml(img.title)}"
               data-fallback-source="${escapeHtml(img.sourceLabel)}"
               data-fallback-note="${escapeHtml(img.note)}">
        </div>
        <figcaption class="media-caption">
          <strong>${escapeHtml(img.title)}</strong>
          <div>${escapeHtml(img.note)}</div>
          <small>Источник: <a href="${escapeHtml(img.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(img.sourceLabel)}</a></small>
        </figcaption>
      </figure>
    `).join('');

    appRoot.innerHTML = `
      <div class="${topic.colorVar}">
        <section class="card topic-hero">
          <div class="topic-card-header" style="flex-wrap:wrap;">
            <span class="badge topic-badge">Тема ${topic.id} · ${escapeHtml(topic.period)}</span>
            <div class="btn-group">
              <button type="button" class="btn btn-sm ${studied ? 'btn-success' : 'btn-outline'}" id="toggle-studied-btn">
                ${studied ? '✓ Тема изучена' : 'Отметить тему как изученную'}
              </button>
              <button type="button" class="btn btn-sm btn-primary" id="topic-start-quiz-btn">Тест по теме (15 вопр.)</button>
            </div>
          </div>
          <h1 style="margin-top:10px;">${escapeHtml(topic.title)}</h1>

          <div class="summary-box">
            <h3>⚡ Главное за 30 секунд</h3>
            <p style="margin:0;">${escapeHtml(topic.summary)}</p>
          </div>

          <div class="btn-group">
            <button type="button" class="btn btn-sm btn-secondary" id="expand-all-btn">Раскрыть все разделы</button>
            <button type="button" class="btn btn-sm btn-secondary" id="collapse-all-btn">Свернуть все разделы</button>
            ${window.TOPICS_DATA.map((t) => `
              <button type="button" class="btn btn-sm ${t.id === topic.id ? 'btn-primary' : 'btn-outline'}" data-switch-topic="${t.id}">Тема ${t.id}</button>
            `).join('')}
          </div>
        </section>

        <section aria-label="Разделы конспекта">
          ${sectionsHtml}
        </section>

        <section class="remember-box">
          <h3>📌 Запомни: главные даты и имена</h3>
          <div class="remember-grid">
            <div>
              <strong>Ключевые даты:</strong>
              <ul>${topic.remember.dates.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
            </div>
            <div>
              <strong>Ключевые имена и понятия:</strong>
              <ul>${topic.remember.names.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
            </div>
          </div>
        </section>

        ${imagesHtml ? `
          <section class="card">
            <h3>🖼️ Исторические изображения и памятники</h3>
            <p style="color:var(--text-muted);font-size:0.9rem;">
              Все изображения взяты с открытой лицензией (Wikimedia Commons). Если интернет отключён, вместо фото отобразится информационная карточка с подписью и источником.
            </p>
            <div class="media-grid">${imagesHtml}</div>
          </section>
        ` : ''}

        <section class="card">
          <div class="btn-group" style="justify-content:space-between;">
            <button type="button" class="btn ${studied ? 'btn-success' : 'btn-outline'}" id="bottom-studied-btn">
              ${studied ? '✓ Отмечено как изученное' : 'Отметить тему как изученную'}
            </button>
            <button type="button" class="btn btn-primary" id="bottom-quiz-btn">Проверить знания: тест по теме ${topic.id} →</button>
          </div>
        </section>
      </div>
    `;

    // Аккордеон
    appRoot.querySelectorAll('.accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exp = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!exp));
        const body = document.getElementById(btn.getAttribute('aria-controls'));
        if (body) body.hidden = exp;
      });
    });

    document.getElementById('expand-all-btn').addEventListener('click', () => {
      appRoot.querySelectorAll('.accordion-trigger').forEach((b) => {
        b.setAttribute('aria-expanded', 'true');
        const body = document.getElementById(b.getAttribute('aria-controls'));
        if (body) body.hidden = false;
      });
    });

    document.getElementById('collapse-all-btn').addEventListener('click', () => {
      appRoot.querySelectorAll('.accordion-trigger').forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        const body = document.getElementById(b.getAttribute('aria-controls'));
        if (body) body.hidden = true;
      });
    });

    const toggleStudied = () => {
      window.StorageService.toggleTopicStudied(topic.id);
      renderTopic();
    };
    document.getElementById('toggle-studied-btn').addEventListener('click', toggleStudied);
    document.getElementById('bottom-studied-btn').addEventListener('click', toggleStudied);

    document.getElementById('topic-start-quiz-btn').addEventListener('click', () => startTopicQuiz(topic.id));
    document.getElementById('bottom-quiz-btn').addEventListener('click', () => startTopicQuiz(topic.id));

    appRoot.querySelectorAll('[data-switch-topic]').forEach((b) => {
      b.addEventListener('click', () => navigate('topic', { topicId: Number(b.dataset.switchTopic) }));
    });

    // Обработка заглушек для изображений при отсутствии интернета
    appRoot.querySelectorAll('.media-img-box img').forEach((imgEl) => {
      imgEl.addEventListener('error', () => {
        const box = imgEl.parentElement;
        if (!box) return;
        box.innerHTML = `
          <div class="media-fallback">
            <div style="font-size:2rem;margin-bottom:6px;">🖼️</div>
            <strong>Изображение (требуется сеть или локальный файл)</strong>
            <div style="margin-top:4px;">${escapeHtml(imgEl.dataset.fallbackTitle || '')}</div>
            <div style="margin-top:4px;font-size:0.78rem;">Вставьте файл: ${escapeHtml(imgEl.dataset.fallbackSource || '')}</div>
          </div>
        `;
      });
    });
  }

  // === ХРОНОЛОГИЯ (1155–1500) ===
  function renderTimeline() {
    const f = appState.timelineTopicFilter;
    const events = window.TIMELINE_DATA.filter((e) => f === 'all' || e.topicId === Number(f));

    appRoot.innerHTML = `
      <section class="card">
        <h1>⏳ Общая хронология (1155–1500 гг.)</h1>
        <p style="color:var(--text-muted);">Все даты из конспекта с цветовой кодировкой по 7 темам. Нажмите на кнопку раздела, чтобы перейти прямо к нужному месту в конспекте.</p>
        <div class="filter-pills">
          <button type="button" class="pill-btn ${f === 'all' ? 'active' : ''}" data-tl-filter="all">Все темы (${window.TIMELINE_DATA.length})</button>
          ${window.TOPICS_DATA.map((t) => `
            <button type="button" class="pill-btn ${String(f) === String(t.id) ? 'active' : ''}" data-tl-filter="${t.id}">
              Тема ${t.id}: ${escapeHtml(t.shortTitle)}
            </button>
          `).join('')}
        </div>
      </section>

      <section class="timeline-list">
        ${events.map((ev) => {
          const t = window.TOPICS_DATA.find((x) => x.id === ev.topicId);
          return `
            <article class="timeline-item topic-${ev.topicId}">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
                <span class="timeline-year">${escapeHtml(ev.label)}</span>
                <span class="badge topic-badge">Тема ${ev.topicId}: ${escapeHtml(t ? t.shortTitle : '')}</span>
              </div>
              <p style="margin:6px 0 8px;">${escapeHtml(ev.text)}</p>
              <button type="button" class="btn btn-sm btn-outline" data-goto-sec="${ev.topicId}:${ev.sectionId}">Открыть в конспекте →</button>
            </article>
          `;
        }).join('')}
      </section>
    `;

    appRoot.querySelectorAll('[data-tl-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        appState.timelineTopicFilter = b.dataset.tlFilter;
        renderTimeline();
      });
    });

    appRoot.querySelectorAll('[data-goto-sec]').forEach((b) => {
      b.addEventListener('click', () => {
        const [tid, sid] = b.dataset.gotoSec.split(':');
        navigate('topic', { topicId: Number(tid), sectionId: sid });
      });
    });
  }

  // === СЛОВАРЬ И ФЛЭШКАРТЫ ===
  function getFilteredGlossary() {
    const q = appState.glossarySearch.trim().toLowerCase();
    return window.GLOSSARY_DATA.filter((g) => {
      if (appState.glossaryCatFilter !== 'all' && g.category !== appState.glossaryCatFilter) return false;
      if (appState.glossaryTopicFilter !== 'all' && g.topicId !== Number(appState.glossaryTopicFilter)) return false;
      if (q && !g.term.toLowerCase().includes(q) && !g.definition.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderGlossary() {
    const items = getFilteredGlossary();
    if (appState.flashcardIndex >= items.length) appState.flashcardIndex = 0;

    let bodyHtml = '';
    if (appState.flashcardMode) {
      if (items.length === 0) {
        bodyHtml = `<div class="card"><p>По текущему фильтру карточек не найдено.</p></div>`;
      } else {
        const cur = items[appState.flashcardIndex];
        bodyHtml = `
          <div class="flashcard-stage topic-${cur.topicId}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="badge topic-badge">Тема ${cur.topicId}</span>
              <span class="badge">Карточка ${appState.flashcardIndex + 1} из ${items.length}</span>
            </div>
            <button type="button" class="flashcard" id="flashcard-box" aria-live="polite">
              <div class="flashcard-face-label">${appState.flashcardFlipped ? 'Определение (нажмите, чтобы скрыть)' : 'Термин / персона (нажмите, чтобы перевернуть)'}</div>
              ${appState.flashcardFlipped
                ? `<div class="flashcard-def">${escapeHtml(cur.definition)}</div>`
                : `<div class="flashcard-term">${escapeHtml(cur.term)}</div>`
              }
            </button>
            <div class="btn-group" style="justify-content:center;margin-top:14px;">
              <button type="button" class="btn btn-secondary" id="fc-prev">← Предыдущая</button>
              <button type="button" class="btn btn-primary" id="fc-flip">Перевернуть</button>
              <button type="button" class="btn btn-secondary" id="fc-next">Следующая →</button>
            </div>
          </div>
        `;
      }
    } else {
      bodyHtml = items.length === 0
        ? `<div class="card"><p>Ничего не найдено по запросу «${escapeHtml(appState.glossarySearch)}».</p></div>`
        : `<div class="grid-2">${items.map((g) => `
            <article class="card topic-${g.topicId}" style="border-left:5px solid var(--tc);margin-bottom:0;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
                <h3 style="margin:0;">${escapeHtml(g.term)}</h3>
                <span class="badge topic-badge">Тема ${g.topicId}</span>
              </div>
              <p style="margin:0;font-size:0.94rem;">${escapeHtml(g.definition)}</p>
            </article>
          `).join('')}</div>`;
    }

    appRoot.innerHTML = `
      <section class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <h1 style="margin:0;">📖 Словарь и флэшкарты</h1>
          <div class="btn-group">
            <button type="button" class="btn btn-sm ${!appState.flashcardMode ? 'btn-primary' : 'btn-outline'}" id="mode-list-btn">Список (${items.length})</button>
            <button type="button" class="btn btn-sm ${appState.flashcardMode ? 'btn-primary' : 'btn-outline'}" id="mode-fc-btn">Флэшкарты</button>
          </div>
        </div>

        <input type="search" id="glossary-search" class="search-input" placeholder="Поиск по термину, имени или описанию..." value="${escapeHtml(appState.glossarySearch)}" aria-label="Поиск по словарю">

        <div class="filter-pills">
          <button type="button" class="pill-btn ${appState.glossaryCatFilter === 'all' ? 'active' : ''}" data-g-cat="all">Всё</button>
          <button type="button" class="pill-btn ${appState.glossaryCatFilter === 'term' ? 'active' : ''}" data-g-cat="term">Термины</button>
          <button type="button" class="pill-btn ${appState.glossaryCatFilter === 'person' ? 'active' : ''}" data-g-cat="person">Персоналии</button>
          <button type="button" class="pill-btn ${appState.glossaryCatFilter === 'source' ? 'active' : ''}" data-g-cat="source">Источники</button>
        </div>

        <div class="filter-pills" style="margin-bottom:0;">
          <button type="button" class="pill-btn ${appState.glossaryTopicFilter === 'all' ? 'active' : ''}" data-g-top="all">Все темы</button>
          ${window.TOPICS_DATA.map((t) => `
            <button type="button" class="pill-btn ${String(appState.glossaryTopicFilter) === String(t.id) ? 'active' : ''}" data-g-top="${t.id}">Тема ${t.id}</button>
          `).join('')}
        </div>
      </section>

      ${bodyHtml}
    `;

    const searchInput = document.getElementById('glossary-search');
    searchInput.addEventListener('input', (e) => {
      appState.glossarySearch = e.target.value;
      appState.flashcardIndex = 0;
      renderGlossary();
      const el = document.getElementById('glossary-search');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    document.getElementById('mode-list-btn').addEventListener('click', () => {
      appState.flashcardMode = false;
      renderGlossary();
    });
    document.getElementById('mode-fc-btn').addEventListener('click', () => {
      appState.flashcardMode = true;
      appState.flashcardFlipped = false;
      renderGlossary();
    });

    appRoot.querySelectorAll('[data-g-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        appState.glossaryCatFilter = b.dataset.gCat;
        appState.flashcardIndex = 0;
        renderGlossary();
      });
    });
    appRoot.querySelectorAll('[data-g-top]').forEach((b) => {
      b.addEventListener('click', () => {
        appState.glossaryTopicFilter = b.dataset.gTop;
        appState.flashcardIndex = 0;
        renderGlossary();
      });
    });

    if (appState.flashcardMode && items.length > 0) {
      const flip = () => {
        appState.flashcardFlipped = !appState.flashcardFlipped;
        renderGlossary();
      };
      document.getElementById('flashcard-box').addEventListener('click', flip);
      document.getElementById('fc-flip').addEventListener('click', flip);
      document.getElementById('fc-prev').addEventListener('click', () => {
        appState.flashcardIndex = (appState.flashcardIndex - 1 + items.length) % items.length;
        appState.flashcardFlipped = false;
        renderGlossary();
      });
      document.getElementById('fc-next').addEventListener('click', () => {
        appState.flashcardIndex = (appState.flashcardIndex + 1) % items.length;
        appState.flashcardFlipped = false;
        renderGlossary();
      });
    }
  }

  // === ХАБ ТЕСТОВ ===
  function renderTestsHub() {
    const st = window.StorageService.load();
    const mistakesCount = Object.keys(st.mistakes || {}).length;
    const seed = st.variantSeed || 1;

    appRoot.innerHTML = `
      <section class="card">
        <h1>✅ Тесты и проверка знаний</h1>
        <p style="color:var(--text-muted);">
          Банк содержит <strong>${window.QuizEngine.getAllQuestions().length} вопросов</strong> (по 35 вопросов на каждую тему), охватывающих все даты, имена, термины и причинно-следственные связи конспекта.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:12px;">
          <label class="switch-label">
            <input type="checkbox" id="opt-immediate" ${appState.quizImmediate ? 'checked' : ''}>
            Сразу показывать ответ после вопроса
          </label>
          <label class="switch-label">
            <input type="checkbox" id="opt-timer" ${appState.quizTimerEnabled ? 'checked' : ''}>
            Таймер для общего теста (40 минут)
          </label>
        </div>
      </section>

      <section class="grid-2">
        <article class="card">
          <h2>📚 Тест по теме (15 вопросов)</h2>
          <p style="color:var(--text-muted);font-size:0.93rem;">Случайная выборка из 35 вопросов выбранной темы с перемешиванием вариантов ответа.</p>
          <div class="btn-group">
            ${window.TOPICS_DATA.map((t) => `
              <button type="button" class="btn btn-secondary topic-${t.id}" style="border-left:4px solid var(--tc);" data-start-topic="${t.id}">
                Тема ${t.id}: ${escapeHtml(t.shortTitle)}
              </button>
            `).join('')}
          </div>
        </article>

        <article class="card">
          <h2>🎓 Общий экзаменационный тест и ошибки</h2>
          <p style="color:var(--text-muted);font-size:0.93rem;">40 вопросов пропорционально по всем 4 темам (по 10 из каждой), либо повторная отработка ваших ошибок.</p>
          <div class="btn-group">
            <button type="button" class="btn btn-primary" id="start-general-btn">Общий тест (40 вопр.)</button>
            <button type="button" class="btn ${mistakesCount > 0 ? 'btn-danger' : 'btn-outline'}" id="start-mistakes-btn">
              Работа над ошибками (${mistakesCount})
            </button>
          </div>
        </article>
      </section>

      <section class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;">🎲 5 вариантов теста (по 30 вопросов)</h2>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.9rem;">
              Варианты 1–5 охватывают все 4 темы и имеют минимальное пересечение. Текущий набор перемешивания: <strong>seed #${seed}</strong>.
            </p>
          </div>
          <button type="button" class="btn btn-outline" id="new-seed-btn">🔄 Новый вариант (перемешать)</button>
        </div>
        <div class="btn-group">
          ${[1, 2, 3, 4, 5].map((n) => `
            <button type="button" class="btn btn-secondary" data-start-variant="${n}">Вариант №${n}</button>
          `).join('')}
        </div>
      </section>
    `;

    document.getElementById('opt-immediate').addEventListener('change', (e) => {
      appState.quizImmediate = e.target.checked;
    });
    document.getElementById('opt-timer').addEventListener('change', (e) => {
      appState.quizTimerEnabled = e.target.checked;
    });
    appRoot.querySelectorAll('[data-start-topic]').forEach((b) => {
      b.addEventListener('click', () => startTopicQuiz(Number(b.dataset.startTopic)));
    });
    document.getElementById('start-general-btn').addEventListener('click', startGeneralQuiz);
    document.getElementById('start-mistakes-btn').addEventListener('click', startMistakesQuiz);
    appRoot.querySelectorAll('[data-start-variant]').forEach((b) => {
      b.addEventListener('click', () => startVariantQuiz(Number(b.dataset.startVariant)));
    });
    document.getElementById('new-seed-btn').addEventListener('click', () => {
      window.StorageService.bumpVariantSeed();
      renderTestsHub();
    });
  }

  function launchSession(session) {
    stopQuizTimer();
    appState.quizSession = session;
    appState.quizIndex = 0;
    appState.quizAnswers = {};
    appState.quizChecked = {};
    appState.quizFlags = {};
    appState.lastResult = null;

    if (session.timed && appState.quizTimerEnabled) {
      appState.quizSecondsLeft = session.durationSec || 40 * 60;
      appState.quizTimerHandle = setInterval(() => {
        appState.quizSecondsLeft -= 1;
        const timerBadge = document.getElementById('quiz-timer-badge');
        if (timerBadge) timerBadge.textContent = `⏱ ${formatDuration(Math.max(0, appState.quizSecondsLeft))}`;
        if (appState.quizSecondsLeft <= 0) {
          finishQuiz();
        }
      }, 1000);
    }

    // Инициализируем ответы для order вопросов начальным порядком
    session.items.forEach((prep, idx) => {
      if (prep.question.type === 'order') {
        appState.quizAnswers[idx] = prep.initialOrder.slice();
      }
    });

    navigate('quiz');
  }

  function startTopicQuiz(topicId) {
    const seed = Date.now() & 0xfffffff;
    launchSession(window.QuizEngine.buildTopicTest(topicId, seed));
  }

  function startGeneralQuiz() {
    const seed = Date.now() & 0xfffffff;
    launchSession(window.QuizEngine.buildGeneralTest(seed));
  }

  function startVariantQuiz(variantNum) {
    const seedOffset = window.StorageService.load().variantSeed || 1;
    launchSession(window.QuizEngine.buildVariantTest(variantNum, seedOffset));
  }

  function startMistakesQuiz() {
    const st = window.StorageService.load();
    const mistakes = st.mistakes || {};
    if (Object.keys(mistakes).length === 0) {
      alert('У вас пока нет активных ошибок! Пройдите тест по теме или общий тест, чтобы сформировать список для работы над ошибками.');
      return;
    }
    launchSession(window.QuizEngine.buildMistakesTest(mistakes, Date.now() & 0xfffffff));
  }

  // === ЭКРАН ПРОХОЖДЕНИЯ ТЕСТА ===
  function renderQuiz() {
    const session = appState.quizSession;
    if (!session || session.items.length === 0) {
      navigate('tests');
      return;
    }

    const idx = appState.quizIndex;
    const prep = session.items[idx];
    const q = prep.question;
    const total = session.items.length;
    const isChecked = Boolean(appState.quizChecked[idx]);
    const isFlagged = Boolean(appState.quizFlags[idx]);
    const evalResult = isChecked ? window.QuizEngine.evaluateAnswer(prep, appState.quizAnswers[idx]) : null;
    const pctDone = Math.round(((idx + 1) / total) * 100);

    const dotsHtml = session.items.map((_, i) => {
      const cls = ['q-dot'];
      if (i === idx) cls.push('current');
      if (appState.quizFlags[i]) cls.push('flagged');
      if (appState.quizChecked[i]) {
        const res = window.QuizEngine.evaluateAnswer(session.items[i], appState.quizAnswers[i]);
        cls.push(res.isCorrect ? 'correct' : 'wrong');
      } else if (appState.quizAnswers[i] !== undefined) {
        cls.push('answered');
      }
      return `<button type="button" class="${cls.join(' ')}" data-jump-q="${i}" aria-label="Вопрос ${i + 1}">${i + 1}</button>`;
    }).join('');

    let questionBodyHtml = '';
    if (q.type === 'single' || q.type === 'odd_one_out' || q.type === 'true_false') {
      const picked = appState.quizAnswers[idx];
      const correctDisplayIdx = prep.origIndices.indexOf(q.correct);
      questionBodyHtml = prep.displayOptions.map((optText, dIdx) => {
        const cls = ['option-btn'];
        if (isChecked) {
          if (dIdx === correctDisplayIdx) cls.push('is-correct');
          else if (dIdx === picked) cls.push('is-wrong');
        } else if (dIdx === picked) {
          cls.push('selected');
        }
        return `
          <button type="button" class="${cls.join(' ')}" data-pick-opt="${dIdx}" ${isChecked ? 'disabled' : ''}>
            <strong>${String.fromCharCode(65 + dIdx)}.</strong>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      }).join('');
    } else if (q.type === 'match') {
      const currentMap = appState.quizAnswers[idx] || {};
      questionBodyHtml = prep.leftItems.map((leftText, rowIdx) => `
        <div class="match-row">
          <div><strong>${escapeHtml(leftText)}</strong></div>
          <div>
            <select class="match-select" data-match-left="${escapeHtml(leftText)}" ${isChecked ? 'disabled' : ''} aria-label="Соответствие для ${escapeHtml(leftText)}">
              <option value="">— Выберите соответствие —</option>
              ${prep.rightPool.map((rText) => `
                <option value="${escapeHtml(rText)}" ${currentMap[leftText] === rText ? 'selected' : ''}>${escapeHtml(rText)}</option>
              `).join('')}
            </select>
          </div>
        </div>
      `).join('');
    } else if (q.type === 'order') {
      const arr = appState.quizAnswers[idx] || prep.initialOrder;
      questionBodyHtml = arr.map((itemText, pos) => `
        <div class="order-item">
          <div><strong>${pos + 1}.</strong> ${escapeHtml(itemText)}</div>
          <div class="order-controls">
            <button type="button" class="btn btn-sm btn-outline" data-move-up="${pos}" ${isChecked || pos === 0 ? 'disabled' : ''} aria-label="Переместить вверх">↑</button>
            <button type="button" class="btn btn-sm btn-outline" data-move-down="${pos}" ${isChecked || pos === arr.length - 1 ? 'disabled' : ''} aria-label="Переместить вниз">↓</button>
          </div>
        </div>
      `).join('');
    }

    const feedbackHtml = isChecked && evalResult ? `
      <div class="feedback-box ${evalResult.isCorrect ? 'ok' : 'err'}" role="status">
        <strong>${evalResult.isCorrect ? '✓ Верно!' : '✕ Есть ошибка'}</strong>
        <p style="margin:6px 0 0;"><strong>Ваш ответ:</strong> ${escapeHtml(evalResult.userLabel)}</p>
        ${!evalResult.isCorrect ? `<p style="margin:4px 0 0;"><strong>Правильный ответ:</strong> ${escapeHtml(evalResult.correctLabel)}</p>` : ''}
        ${!evalResult.isCorrect ? `
          <div class="feedback-why-wrong">
            <strong>Почему твой ответ не подходит:</strong><br>${escapeHtml(evalResult.whyWrong)}
          </div>
        ` : ''}
        <div class="feedback-why-right">
          <strong>Почему правильный ответ верен:</strong><br>${escapeHtml(evalResult.whyRight)}
        </div>
        <div class="btn-group" style="margin-top:10px;">
          <button type="button" class="btn btn-sm btn-outline" id="open-q-section-btn">📖 Открыть этот раздел в конспекте</button>
        </div>
      </div>
    ` : '';

    const typeLabels = {
      single: 'Выбор ответа',
      true_false: 'Верно / Неверно',
      match: 'На соответствие',
      order: 'Хронологический порядок',
      odd_one_out: 'Найди лишнее'
    };

    appRoot.innerHTML = `
      <section class="card topic-${q.topicId}">
        <div class="quiz-topbar">
          <div>
            <strong>${escapeHtml(session.label)}</strong>
            <div style="font-size:0.85rem;color:var(--text-muted);">Вопрос ${idx + 1} из ${total}</div>
          </div>
          <div class="btn-group">
            ${session.timed && appState.quizTimerEnabled ? `<span id="quiz-timer-badge" class="badge badge-warn">⏱ ${formatDuration(Math.max(0, appState.quizSecondsLeft))}</span>` : ''}
            <label class="switch-label" style="font-size:0.85rem;">
              <input type="checkbox" id="quiz-live-mode" ${appState.quizImmediate ? 'checked' : ''}>
              Сразу ответ
            </label>
          </div>
        </div>

        <div class="progress-bar-wrap" aria-label="Прогресс теста">
          <div class="progress-bar-fill" style="width:${pctDone}%"></div>
        </div>

        <div class="q-nav-grid" aria-label="Навигация по вопросам">${dotsHtml}</div>

        <div style="margin-top:14px;">
          <div class="btn-group" style="margin-bottom:8px;">
            <span class="badge topic-badge">${escapeHtml(q.subtopic)}</span>
            <span class="badge">${typeLabels[q.type] || q.type}</span>
            <span class="badge">Сложность: ${'★'.repeat(q.difficulty || 1)}</span>
          </div>
          <h2>${escapeHtml(q.text)}</h2>
          <div style="margin-top:12px;">${questionBodyHtml}</div>
          ${feedbackHtml}
        </div>

        <div class="btn-group" style="justify-content:space-between;margin-top:18px;border-top:1px solid var(--border);padding-top:14px;">
          <div class="btn-group">
            <button type="button" class="btn btn-secondary" id="q-prev" ${idx === 0 ? 'disabled' : ''}>← Назад</button>
            <button type="button" class="btn ${isFlagged ? 'btn-secondary' : 'btn-outline'}" id="q-flag">${isFlagged ? '⚑ Сомневаюсь' : '⚐ Пометить'}</button>
          </div>
          <div class="btn-group">
            ${appState.quizImmediate && !isChecked ? `<button type="button" class="btn btn-primary" id="q-check">Проверить ответ</button>` : ''}
            ${idx < total - 1
              ? `<button type="button" class="btn btn-primary" id="q-next">Следующий →</button>`
              : `<button type="button" class="btn btn-success" id="q-finish">Завершить тест ✓</button>`
            }
          </div>
        </div>
      </section>
    `;

    document.getElementById('quiz-live-mode').addEventListener('change', (e) => {
      appState.quizImmediate = e.target.checked;
      renderQuiz();
    });

    appRoot.querySelectorAll('[data-jump-q]').forEach((b) => {
      b.addEventListener('click', () => {
        appState.quizIndex = Number(b.dataset.jumpQ);
        renderQuiz();
      });
    });

    appRoot.querySelectorAll('[data-pick-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        appState.quizAnswers[idx] = Number(b.dataset.pickOpt);
        renderQuiz();
      });
    });

    appRoot.querySelectorAll('[data-match-left]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const map = Object.assign({}, appState.quizAnswers[idx] || {});
        map[sel.dataset.matchLeft] = sel.value;
        appState.quizAnswers[idx] = map;
      });
    });

    appRoot.querySelectorAll('[data-move-up]').forEach((b) => {
      b.addEventListener('click', () => {
        const pos = Number(b.dataset.moveUp);
        const arr = (appState.quizAnswers[idx] || prep.initialOrder).slice();
        const tmp = arr[pos - 1];
        arr[pos - 1] = arr[pos];
        arr[pos] = tmp;
        appState.quizAnswers[idx] = arr;
        renderQuiz();
      });
    });

    appRoot.querySelectorAll('[data-move-down]').forEach((b) => {
      b.addEventListener('click', () => {
        const pos = Number(b.dataset.moveDown);
        const arr = (appState.quizAnswers[idx] || prep.initialOrder).slice();
        const tmp = arr[pos + 1];
        arr[pos + 1] = arr[pos];
        arr[pos] = tmp;
        appState.quizAnswers[idx] = arr;
        renderQuiz();
      });
    });

    const openSecBtn = document.getElementById('open-q-section-btn');
    if (openSecBtn) {
      openSecBtn.addEventListener('click', () => navigate('topic', { topicId: q.topicId, sectionId: q.sectionId }));
    }

    document.getElementById('q-prev').addEventListener('click', () => {
      if (idx > 0) {
        appState.quizIndex -= 1;
        renderQuiz();
      }
    });
    document.getElementById('q-flag').addEventListener('click', () => {
      appState.quizFlags[idx] = !appState.quizFlags[idx];
      renderQuiz();
    });

    const checkBtn = document.getElementById('q-check');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        appState.quizChecked[idx] = true;
        renderQuiz();
      });
    }

    const nextBtn = document.getElementById('q-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        appState.quizIndex += 1;
        renderQuiz();
      });
    }

    const finishBtn = document.getElementById('q-finish');
    if (finishBtn) {
      finishBtn.addEventListener('click', finishQuiz);
    }
  }

  function finishQuiz() {
    stopQuizTimer();
    const res = window.QuizEngine.gradeTest(appState.quizSession, appState.quizAnswers);
    window.StorageService.recordAttempt(res);
    appState.lastResult = res;
    appState.resultsOnlyErrors = false;
    navigate('results');
  }

  // === ЭКРАН ИТОГОВ ТЕСТА ===
  function renderResults() {
    const res = appState.lastResult;
    if (!res) {
      navigate('tests');
      return;
    }

    const statusBadge =
      res.percent >= 80
        ? '<span class="badge badge-good">Отличный результат (≥80%)</span>'
        : res.percent >= 60
        ? '<span class="badge badge-warn">Средний уровень (60–79%)</span>'
        : '<span class="badge badge-bad">Слабый результат (&lt;60%) — нужно повторить</span>';

    // Диаграмма по 4 темам
    const topicBars = window.TOPICS_DATA.map((t) => {
      const ts = res.topicStats[t.id];
      if (!ts || ts.total === 0) return '';
      const pct = Math.round((ts.correct / ts.total) * 100);
      const cls = pct >= 80 ? 'badge-good' : pct >= 60 ? 'badge-warn' : 'badge-bad';
      const barColor = pct >= 80 ? 'var(--good)' : pct >= 60 ? 'var(--warn)' : 'var(--bad)';
      return `
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <strong>Тема ${t.id}: ${escapeHtml(t.shortTitle)} (${ts.correct}/${ts.total})</strong>
            <span class="badge ${cls}">${pct}%</span>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar-fill" style="width:${pct}%;background:${barColor};"></div>
          </div>
        </div>
      `;
    }).join('');

    // Подтемы с ошибками
    const errorSubtopics = Object.entries(res.subtopicStats)
      .filter(([, v]) => v.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong);

    // Что повторить (разделы)
    const repeatHtml = res.repeatSections.length === 0
      ? '<p style="color:var(--good);font-weight:700;">Ошибок нет — все разделы усвоены отлично!</p>'
      : `<ul>${res.repeatSections.map((r) => {
          const top = window.TOPICS_DATA.find((x) => x.id === r.topicId);
          const sec = top ? top.sections.find((s) => s.id === r.sectionId) : null;
          return `
            <li style="margin-bottom:8px;">
              <strong>Тема ${r.topicId}</strong> · ${escapeHtml(sec ? sec.title : r.sectionId)}
              <span class="badge badge-bad">ошибок: ${r.errors}</span>
              <button type="button" class="btn btn-sm btn-outline" style="margin-left:6px;" data-open-sec="${r.topicId}:${r.sectionId}">Открыть раздел →</button>
            </li>
          `;
        }).join('')}</ul>`;

    // Самая слабая тема
    let weakestTopicId = null;
    let weakestPct = 101;
    window.TOPICS_DATA.forEach((t) => {
      const ts = res.topicStats[t.id];
      if (ts && ts.total > 0) {
        const p = Math.round((ts.correct / ts.total) * 100);
        if (p < weakestPct) {
          weakestPct = p;
          weakestTopicId = t.id;
        }
      }
    });

    const listDetails = appState.resultsOnlyErrors ? res.details.filter((d) => !d.isCorrect) : res.details;

    appRoot.innerHTML = `
      <section class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <h1 style="margin-bottom:4px;">Итоги: ${res.correct} из ${res.total} (${res.percent}%)</h1>
            <div style="color:var(--text-muted);">${escapeHtml(res.label)}</div>
          </div>
          ${statusBadge}
        </div>

        <div class="btn-group" style="margin-top:16px;">
          <button type="button" class="btn btn-primary" id="res-retry-btn">🔄 Пройти заново</button>
          <button type="button" class="btn btn-secondary" id="res-mistakes-btn">🎯 Работа над ошибками</button>
          ${weakestTopicId ? `<button type="button" class="btn btn-outline" id="res-weak-btn">📖 Учить слабую тему (Тема ${weakestTopicId})</button>` : ''}
        </div>
      </section>

      <section class="grid-2">
        <article class="card">
          <h2>📊 Результаты по темам</h2>
          <p style="font-size:0.85rem;color:var(--text-muted);">Красный &lt;60%, жёлтый 60–79%, зелёный ≥80%</p>
          ${topicBars}
        </article>

        <article class="card">
          <h2>📌 Что повторить</h2>
          ${repeatHtml}
          ${errorSubtopics.length > 0 ? `
            <h3 style="margin-top:12px;">Подтемы с наибольшим числом ошибок:</h3>
            <ul>
              ${errorSubtopics.slice(0, 5).map(([name, st]) => `<li>${escapeHtml(name)} — <strong>${st.wrong}</strong> ош. из ${st.total}</li>`).join('')}
            </ul>
          ` : ''}
        </article>
      </section>

      <section class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;">🔍 Подробный разбор вопросов</h2>
          <div class="btn-group">
            <button type="button" class="btn btn-sm ${!appState.resultsOnlyErrors ? 'btn-primary' : 'btn-outline'}" id="show-all-ans">Все (${res.details.length})</button>
            <button type="button" class="btn btn-sm ${appState.resultsOnlyErrors ? 'btn-primary' : 'btn-outline'}" id="show-err-ans">Только ошибки (${res.details.filter((d) => !d.isCorrect).length})</button>
          </div>
        </div>

        ${listDetails.length === 0 ? '<p>Ошибок нет!</p>' : listDetails.map((d, idx) => `
          <article class="feedback-box ${d.isCorrect ? 'ok' : 'err'}" style="margin-bottom:14px;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
              <strong>${d.isCorrect ? '✓ Верно' : '✕ Ошибка'} · ${escapeHtml(d.question.subtopic)}</strong>
              <button type="button" class="btn btn-sm btn-outline" data-open-sec="${d.question.topicId}:${d.question.sectionId}">Открыть в конспекте</button>
            </div>
            <p style="margin:8px 0;"><strong>${escapeHtml(d.question.text)}</strong></p>
            <p style="margin:4px 0;"><strong>Ваш ответ:</strong> ${escapeHtml(d.userLabel)}</p>
            ${!d.isCorrect ? `<p style="margin:4px 0;"><strong>Правильный ответ:</strong> ${escapeHtml(d.correctLabel)}</p>` : ''}
            ${!d.isCorrect ? `
              <div class="feedback-why-wrong"><strong>Почему ваш ответ не подходит:</strong> ${escapeHtml(d.whyWrong)}</div>
            ` : ''}
            <div class="feedback-why-right"><strong>Почему правильный ответ верен:</strong> ${escapeHtml(d.whyRight)}</div>
          </article>
        `).join('')}
      </section>
    `;

    appRoot.querySelectorAll('[data-open-sec]').forEach((b) => {
      b.addEventListener('click', () => {
        const [tid, sid] = b.dataset.openSec.split(':');
        navigate('topic', { topicId: Number(tid), sectionId: sid });
      });
    });

    document.getElementById('res-retry-btn').addEventListener('click', () => {
      const s = appState.quizSession;
      if (s.mode === 'topic') startTopicQuiz(s.topicId);
      else if (s.mode === 'general') startGeneralQuiz();
      else if (s.mode === 'variant') startVariantQuiz(s.variantNum);
      else startMistakesQuiz();
    });

    document.getElementById('res-mistakes-btn').addEventListener('click', startMistakesQuiz);
    const weakBtn = document.getElementById('res-weak-btn');
    if (weakBtn) {
      weakBtn.addEventListener('click', () => navigate('topic', { topicId: weakestTopicId }));
    }
    document.getElementById('show-all-ans').addEventListener('click', () => {
      appState.resultsOnlyErrors = false;
      renderResults();
    });
    document.getElementById('show-err-ans').addEventListener('click', () => {
      appState.resultsOnlyErrors = true;
      renderResults();
    });
  }

  // === МОЯ СТАТИСТИКА ===
  function renderStats() {
    const st = window.StorageService.load();
    const attempts = st.attempts || [];
    const mistakesCount = Object.keys(st.mistakes || {}).length;

    // SVG график динамики по попыткам
    const recent = attempts.slice(-12);
    let chartSvg = '<p style="color:var(--text-muted);">Пока нет завершённых тестов. Пройдите любой тест, чтобы увидеть динамику результатов.</p>';
    if (recent.length > 0) {
      const w = 720;
      const h = 190;
      const pad = 35;
      const step = recent.length > 1 ? (w - pad * 2) / (recent.length - 1) : 0;
      const pts = recent.map((a, i) => {
        const x = recent.length === 1 ? w / 2 : pad + i * step;
        const y = h - pad - (a.percent / 100) * (h - pad * 2);
        return { x, y, a };
      });
      const polyline = pts.map((p) => `${p.x},${p.y}`).join(' ');
      chartSvg = `
        <div class="diagram-scroll">
          <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="График динамики результатов тестов">
            <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="var(--border)" stroke-width="2"/>
            <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="var(--border)" stroke-width="2"/>
            <text x="6" y="${pad + 4}" font-size="11" fill="var(--text-muted)">100%</text>
            <text x="10" y="${h - pad + 4}" font-size="11" fill="var(--text-muted)">0%</text>
            ${recent.length > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="3" points="${polyline}"/>` : ''}
            ${pts.map((p, i) => `
              <circle cx="${p.x}" cy="${p.y}" r="6" fill="${p.a.percent >= 80 ? 'var(--good)' : p.a.percent >= 60 ? 'var(--warn)' : 'var(--bad)'}" stroke="var(--surface)" stroke-width="2"/>
              <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">${p.a.percent}%</text>
              <text x="${p.x}" y="${h - 12}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">#${i + 1}</text>
            `).join('')}
          </svg>
        </div>
      `;
    }

    // Тепловая карта подтем
    const subEntries = Object.entries(st.subtopicTotals || {});
    const heatmapHtml = subEntries.length === 0
      ? '<p style="color:var(--text-muted);">Тепловая карта заполнится после первого пройденного теста.</p>'
      : `<div class="heatmap-grid">${subEntries
          .sort((a, b) => (b[1].wrong / b[1].total) - (a[1].wrong / a[1].total))
          .map(([sub, val]) => {
            const errRate = Math.round((val.wrong / val.total) * 100);
            const cls = errRate >= 40 ? 'heat-bad' : errRate >= 20 ? 'heat-warn' : 'heat-good';
            return `
              <div class="heat-cell ${cls}">
                <strong style="font-size:0.9rem;">${escapeHtml(sub)}</strong>
                <div style="font-size:0.84rem;margin-top:4px;">Ошибок: <strong>${val.wrong}</strong> из ${val.total} (${errRate}%)</div>
                <button type="button" class="btn btn-sm btn-outline" style="margin-top:8px;" data-stat-sec="${val.topicId}:${val.sectionId}">Повторить</button>
              </div>
            `;
          }).join('')}</div>`;

    // Рекомендации "Что учить сегодня"
    const recs = [];
    window.TOPICS_DATA.forEach((t) => {
      if (!st.studiedTopics.includes(t.id)) {
        recs.push(`Изучите конспект и схемы по <strong>Теме ${t.id}: ${escapeHtml(t.shortTitle)}</strong>.`);
      }
      const p = window.StorageService.getLatestTopicPercent(t.id);
      if (p !== null && p < 80) {
        recs.push(`Подтяните <strong>Тему ${t.id}</strong> (текущий результат: ${p}%).`);
      }
    });
    if (mistakesCount > 0) {
      recs.push(`Пройдите режим <strong>«Работа над ошибками»</strong> (${mistakesCount} вопр.).`);
    }
    if (recs.length === 0) {
      recs.push('Вы изучили все 4 темы и уверенно справляетесь с тестами! Рекомендуем пройти новый перемешанный вариант на 30 вопросов или общий тест на 40 вопросов.');
    }

    appRoot.innerHTML = `
      <section class="card">
        <h1>📊 Моя статистика и прогресс</h1>
        <div class="grid-3">
          <div class="infographic-tile">
            <strong>Изучено тем</strong>
            <div style="font-size:1.5rem;font-weight:800;">${st.studiedTopics.length} / 4</div>
          </div>
          <div class="infographic-tile">
            <strong>Пройдено тестов</strong>
            <div style="font-size:1.5rem;font-weight:800;">${attempts.length}</div>
          </div>
          <div class="infographic-tile">
            <strong>Активных ошибок</strong>
            <div style="font-size:1.5rem;font-weight:800;color:${mistakesCount > 0 ? 'var(--bad)' : 'var(--good)'};">${mistakesCount}</div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>📈 Динамика по попыткам</h2>
        ${chartSvg}
      </section>

      <section class="card">
        <h2>🔥 Тепловая карта подтем (где чаще ошибки)</h2>
        ${heatmapHtml}
      </section>

      <section class="card">
        <h2>🧭 Что учить сегодня</h2>
        <ul>${recs.map((r) => `<li>${r}</li>`).join('')}</ul>
      </section>

      <section class="card">
        <h2>💾 Управление данными (JSON / Сброс)</h2>
        <div class="btn-group">
          <button type="button" class="btn btn-secondary" id="export-btn">⬇ Экспорт прогресса (JSON)</button>
          <label class="btn btn-secondary" style="cursor:pointer;">
            ⬆ Импорт прогресса (JSON)
            <input type="file" id="import-input" accept="application/json" hidden>
          </label>
          <button type="button" class="btn btn-danger" id="reset-btn">🗑 Сбросить прогресс</button>
        </div>
      </section>
    `;

    appRoot.querySelectorAll('[data-stat-sec]').forEach((b) => {
      b.addEventListener('click', () => {
        const [tid, sid] = b.dataset.statSec.split(':');
        navigate('topic', { topicId: Number(tid), sectionId: sid });
      });
    });

    document.getElementById('export-btn').addEventListener('click', () => {
      const blob = new Blob([window.StorageService.exportJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kz-history-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('import-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.StorageService.importJson(String(reader.result));
          alert('Прогресс успешно импортирован!');
          renderStats();
        } catch (err) {
          alert('Ошибка импорта: ' + err.message);
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
      if (confirm('Вы уверены, что хотите полностью сбросить весь прогресс, изученные темы и историю тестов?')) {
        window.StorageService.resetAll();
        renderStats();
      }
    });
  }

  // === ПОПОВЕР ТЕРМИНОВ ===
  let popoverHideTimer = null;
  let activeChipEl = null;

  function cancelPopoverHide() {
    if (popoverHideTimer) {
      clearTimeout(popoverHideTimer);
      popoverHideTimer = null;
    }
  }

  function schedulePopoverHide() {
    cancelPopoverHide();
    popoverHideTimer = setTimeout(() => {
      closePopover();
    }, 150);
  }

  function openPopoverFor(chipEl) {
    cancelPopoverHide();
    const termKey = chipEl.getAttribute('data-term');
    const entry = window.GLOSSARY_DATA.find((g) => g.term === termKey || g.term.toLowerCase().includes((termKey || '').toLowerCase()));
    if (!entry) return;
    activeChipEl = chipEl;
    let themeScope = '';
    for (let node = chipEl; node && node !== document.body; node = node.parentElement) {
      const topicClass = Array.from(node.classList).find((c) => /^topic-\d+$/.test(c));
      if (topicClass) {
        themeScope = topicClass;
        break;
      }
    }
    popover.className = `term-popover ${themeScope || 'topic-' + entry.topicId}`;
    popoverTitle.textContent = entry.term;
    popoverBody.textContent = entry.definition;
    const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    popoverMeta.textContent = canHover
      ? `Тема ${entry.topicId} · Уберите курсор, чтобы скрыть`
      : `Тема ${entry.topicId} · Нажмите ✕ или вне окна, чтобы закрыть`;
    popover.hidden = false;

    const rect = chipEl.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
    let top = rect.bottom + 8;
    if (top + 170 > window.innerHeight) {
      top = Math.max(70, rect.top - 160);
    }
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  function closePopover() {
    cancelPopoverHide();
    activeChipEl = null;
    popover.hidden = true;
  }

  // === ОСНОВНОЙ РЕНДЕР И СОБЫТИЯ ===
  function render() {
    updateNavHighlight();
    renderBreadcrumbs();
    if (appState.view === 'home') renderHome();
    else if (appState.view === 'topic') renderTopic();
    else if (appState.view === 'timeline') renderTimeline();
    else if (appState.view === 'glossary') renderGlossary();
    else if (appState.view === 'tests') renderTestsHub();
    else if (appState.view === 'quiz') renderQuiz();
    else if (appState.view === 'results') renderResults();
    else if (appState.view === 'stats') renderStats();
  }

  // Навигация в шапке и нижней панели
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-nav')));
  });

  // Светлая / тёмная тема
  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    window.StorageService.setTheme(next);
  });

  // Кнопка "К началу"
  window.addEventListener('scroll', () => {
    scrollTopBtn.hidden = window.scrollY < 320;
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Делегирование кликов и наведения по терминам (показ при наведении, автоскрытие при уводе курсора)
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.term-chip');
    if (chip) {
      e.stopPropagation();
      if (!popover.hidden && activeChipEl === chip && !(window.matchMedia && window.matchMedia('(hover: hover)').matches)) {
        closePopover();
      } else {
        openPopoverFor(chip);
      }
      return;
    }
    if (!popover.hidden && !e.target.closest('#term-popover')) {
      closePopover();
    }
  });
  if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mouseover', (e) => {
      const chip = e.target.closest('.term-chip');
      if (chip) {
        openPopoverFor(chip);
      } else if (e.target.closest('#term-popover')) {
        cancelPopoverHide();
      }
    });
    document.addEventListener('mouseout', (e) => {
      const fromChip = e.target.closest('.term-chip');
      const fromPop = e.target.closest('#term-popover');
      if (!fromChip && !fromPop) return;
      const toEl = e.relatedTarget;
      if (toEl && (toEl.closest('.term-chip') || toEl.closest('#term-popover'))) {
        return;
      }
      schedulePopoverHide();
    });
  }
  popoverClose.addEventListener('click', closePopover);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !popover.hidden) closePopover();
  });

  // Инициализация
  applyTheme(window.StorageService.getTheme());
  render();
})();
