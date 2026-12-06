/**
 * Модуль хранения прогресса в localStorage (без сервера и регистрации).
 */
window.StorageService = (function () {
  const KEY = 'kz_history_prep_v1';

  function defaultState() {
    return {
      theme: 'light',
      studiedTopics: [],
      attempts: [],
      mistakes: {}, // { [qId]: { count, lastWrongIso, userAnswerSummary } }
      subtopicTotals: {}, // { [subtopic]: { total, wrong, topicId, sectionId } }
      variantSeed: 1
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Не удалось сохранить прогресс в localStorage:', e);
    }
  }

  function getTheme() {
    return load().theme || 'light';
  }

  function setTheme(theme) {
    const st = load();
    st.theme = theme;
    save(st);
  }

  function toggleTopicStudied(topicId) {
    const st = load();
    const id = Number(topicId);
    const idx = st.studiedTopics.indexOf(id);
    if (idx === -1) {
      st.studiedTopics.push(id);
    } else {
      st.studiedTopics.splice(idx, 1);
    }
    save(st);
    return st.studiedTopics.includes(id);
  }

  function isTopicStudied(topicId) {
    return load().studiedTopics.includes(Number(topicId));
  }

  function recordAttempt(attemptResult) {
    const st = load();
    st.attempts.push({
      id: attemptResult.id,
      mode: attemptResult.mode,
      label: attemptResult.label,
      dateIso: new Date().toISOString(),
      total: attemptResult.total,
      correct: attemptResult.correct,
      percent: attemptResult.percent,
      topicStats: attemptResult.topicStats,
      subtopicStats: attemptResult.subtopicStats
    });

    // Обновляем ошибки и статистику подтем
    attemptResult.details.forEach((d) => {
      const sub = d.question.subtopic;
      if (!st.subtopicTotals[sub]) {
        st.subtopicTotals[sub] = {
          total: 0,
          wrong: 0,
          topicId: d.question.topicId,
          sectionId: d.question.sectionId
        };
      }
      st.subtopicTotals[sub].total += 1;
      if (!d.isCorrect) {
        st.subtopicTotals[sub].wrong += 1;
        const prev = st.mistakes[d.question.id] || { count: 0 };
        st.mistakes[d.question.id] = {
          count: prev.count + 1,
          lastWrongIso: new Date().toISOString(),
          userAnswerSummary: d.userLabel
        };
      } else if (attemptResult.mode === 'mistakes' && st.mistakes[d.question.id]) {
        // При успешном решении в "Работе над ошибками" снижаем счётчик; если стал 0 — убираем из активных ошибок
        const left = st.mistakes[d.question.id].count - 1;
        if (left <= 0) {
          delete st.mistakes[d.question.id];
        } else {
          st.mistakes[d.question.id].count = left;
        }
      }
    });

    save(st);
  }

  function getLatestTopicPercent(topicId) {
    const st = load();
    for (let i = st.attempts.length - 1; i >= 0; i--) {
      const a = st.attempts[i];
      const ts = a.topicStats && a.topicStats[topicId];
      if (ts && ts.total > 0) {
        return Math.round((ts.correct / ts.total) * 100);
      }
    }
    return null;
  }

  function hasTopicTestPassed(topicId) {
    const st = load();
    return st.attempts.some((a) => a.mode === 'topic' && a.topicStats && a.topicStats[topicId] && a.topicStats[topicId].total > 0);
  }

  function bumpVariantSeed() {
    const st = load();
    st.variantSeed = (st.variantSeed || 1) + 1;
    save(st);
    return st.variantSeed;
  }

  function exportJson() {
    return JSON.stringify(load(), null, 2);
  }

  function importJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.attempts)) {
      throw new Error('Неверный формат файла прогресса.');
    }
    const merged = Object.assign(defaultState(), parsed);
    save(merged);
    return merged;
  }

  function resetAll() {
    const theme = getTheme();
    const fresh = defaultState();
    fresh.theme = theme;
    save(fresh);
  }

  return {
    load,
    save,
    getTheme,
    setTheme,
    toggleTopicStudied,
    isTopicStudied,
    recordAttempt,
    getLatestTopicPercent,
    hasTopicTestPassed,
    bumpVariantSeed,
    exportJson,
    importJson,
    resetAll
  };
})();
