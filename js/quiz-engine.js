/**
 * Движок тестирования:
 * - Воспроизводимый PRNG (Mulberry32) с seed для 5 вариантов и перемешивания
 * - Режимы: по теме (15), общий (40 с таймером), 5 вариантов (30 каждый), работа над ошибками
 * - Поддержка 5 типов вопросов с детальным разбором правильного и выбранного неправильного ответа
 */
window.QuizEngine = (function () {
  function getAllQuestions() {
    return [].concat(
      window.QUESTIONS_T1 || [],
      window.QUESTIONS_T2 || [],
      window.QUESTIONS_T3 || [],
      window.QUESTIONS_T4 || []
    );
  }

  function getQuestionsByTopic(topicId) {
    return getAllQuestions().filter((q) => q.topicId === Number(topicId));
  }

  // Воспроизводимый генератор псевдослучайных чисел (Mulberry32)
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, seed) {
    const copy = arr.slice();
    const rand = mulberry32(seed);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Подготовка вопроса к показу (перемешивание вариантов с сохранением обратного индекса)
  function prepareQuestion(q, seed) {
    if (q.type === 'single' || q.type === 'odd_one_out') {
      const indexed = q.options.map((text, idx) => ({ text, origIdx: idx }));
      const shuffled = seededShuffle(indexed, seed);
      return {
        question: q,
        displayOptions: shuffled.map((o) => o.text),
        origIndices: shuffled.map((o) => o.origIdx)
      };
    }
    if (q.type === 'true_false') {
      return {
        question: q,
        displayOptions: q.options.slice(),
        origIndices: [0, 1]
      };
    }
    if (q.type === 'match') {
      const rightPool = seededShuffle(q.pairs.map((p) => p.right), seed + 17);
      return {
        question: q,
        leftItems: q.pairs.map((p) => p.left),
        rightPool
      };
    }
    if (q.type === 'order') {
      let shuffled = seededShuffle(q.items, seed + 31);
      // Гарантируем, что исходный порядок в задании не совпадает с правильным
      if (shuffled.every((v, idx) => v === q.items[idx]) && shuffled.length > 1) {
        shuffled = [shuffled[1], shuffled[0]].concat(shuffled.slice(2));
      }
      return {
        question: q,
        initialOrder: shuffled
      };
    }
    return { question: q };
  }

  function buildPreparedList(questions, baseSeed) {
    const shuffledQs = seededShuffle(questions, baseSeed);
    return shuffledQs.map((q, idx) => prepareQuestion(q, baseSeed + (idx + 1) * 97));
  }

  // 1. Тест по теме (15 вопросов)
  function buildTopicTest(topicId, seed) {
    const pool = getQuestionsByTopic(topicId);
    const chosen = seededShuffle(pool, seed).slice(0, 15);
    const topic = window.TOPICS_DATA.find((t) => t.id === Number(topicId));
    return {
      mode: 'topic',
      topicId: Number(topicId),
      label: `Тест по теме ${topicId}: ${topic ? topic.shortTitle : ''}`,
      timed: false,
      items: buildPreparedList(chosen, seed + 13)
    };
  }

  // 2. Общий тест (40 вопросов пропорционально: по 10 из каждой темы)
  function buildGeneralTest(seed) {
    const chosen = [];
    [1, 2, 3, 4].forEach((tid, idx) => {
      const pool = getQuestionsByTopic(tid);
      chosen.push(...seededShuffle(pool, seed + tid * 53).slice(0, 10));
    });
    return {
      mode: 'general',
      label: 'Общий экзаменационный тест (40 вопросов)',
      timed: true,
      durationSec: 40 * 60,
      items: buildPreparedList(chosen, seed + 101)
    };
  }

  // 3. 5 вариантов по 30 вопросов с минимальным пересечением и полным охватом 4 тем
  function buildVariantTest(variantNum, seedOffset) {
    const v = Math.max(1, Math.min(5, Number(variantNum)));
    const s = Number(seedOffset) || 1;
    // Для 30 вопросов на вариант распределение по темам: 8, 8, 7, 7 (ротация чтобы у всех тем была равная нагрузка)
    const quotasByVariant = {
      1: [8, 8, 7, 7],
      2: [8, 7, 8, 7],
      3: [7, 8, 7, 8],
      4: [7, 7, 8, 8],
      5: [8, 7, 8, 7]
    };

    const chosen = [];
    [1, 2, 3, 4].forEach((tid, tIdx) => {
      const pool = seededShuffle(getQuestionsByTopic(tid), s * 1009 + tid * 37);
      // Вычисляем непересекающееся окно для варианта v
      let start = 0;
      for (let prev = 1; prev < v; prev++) {
        start += quotasByVariant[prev][tIdx];
      }
      const need = quotasByVariant[v][tIdx];
      for (let k = 0; k < need; k++) {
        chosen.push(pool[(start + k) % pool.length]);
      }
    });

    return {
      mode: 'variant',
      variantNum: v,
      seed: s,
      label: `Вариант №${v} (30 вопросов, seed ${s})`,
      timed: false,
      items: buildPreparedList(chosen, s * 313 + v * 71)
    };
  }

  // 4. Работа над ошибками (приоритет недавним и повторным ошибкам)
  function buildMistakesTest(mistakesMap, seed) {
    const all = getAllQuestions();
    const entries = Object.keys(mistakesMap || {});
    const ranked = all
      .filter((q) => entries.includes(q.id))
      .sort((a, b) => {
        const ma = mistakesMap[a.id];
        const mb = mistakesMap[b.id];
        if (mb.count !== ma.count) return mb.count - ma.count;
        return (mb.lastWrongIso || '').localeCompare(ma.lastWrongIso || '');
      });

    return {
      mode: 'mistakes',
      label: `Работа над ошибками (${ranked.length} вопр.)`,
      timed: false,
      items: ranked.map((q, idx) => prepareQuestion(q, seed + idx * 41))
    };
  }

  // Проверка одного ответа пользователя
  function evaluateAnswer(prepared, userAnswer) {
    const q = prepared.question;

    if (q.type === 'single' || q.type === 'odd_one_out' || q.type === 'true_false') {
      const pickedDisplayIdx = typeof userAnswer === 'number' ? userAnswer : null;
      const origPicked = pickedDisplayIdx !== null ? prepared.origIndices[pickedDisplayIdx] : null;
      const isCorrect = origPicked === q.correct;
      const correctDisplayIdx = prepared.origIndices.indexOf(q.correct);
      const userLabel = pickedDisplayIdx !== null ? prepared.displayOptions[pickedDisplayIdx] : 'Нет ответа';
      const correctLabel = prepared.displayOptions[correctDisplayIdx];
      let whyWrong = '';
      if (!isCorrect) {
        whyWrong =
          origPicked !== null && q.wrongExplanations && q.wrongExplanations[origPicked]
            ? q.wrongExplanations[origPicked]
            : 'Выбранный вариант не соответствует данным конспекта (или ответ не был дан).';
      }
      return {
        question: q,
        isCorrect,
        userLabel,
        correctLabel,
        whyWrong,
        whyRight: q.explanation
      };
    }

    if (q.type === 'match') {
      const map = userAnswer && typeof userAnswer === 'object' ? userAnswer : {};
      let allMatch = true;
      const wrongDetails = [];
      const userParts = [];
      const rightParts = [];
      q.pairs.forEach((p) => {
        const picked = map[p.left] || '— не выбрано —';
        userParts.push(`${p.left} → ${picked}`);
        rightParts.push(`${p.left} → ${p.right}`);
        if (picked !== p.right) {
          allMatch = false;
          const hint = (q.wrongExplanations && q.wrongExplanations[p.left]) || `Для «${p.left}» правильное соответствие: «${p.right}».`;
          wrongDetails.push(`«${p.left}»: вы выбрали «${picked}». ${hint}`);
        }
      });
      return {
        question: q,
        isCorrect: allMatch,
        userLabel: userParts.join('; '),
        correctLabel: rightParts.join('; '),
        whyWrong: wrongDetails.join(' '),
        whyRight: q.explanation
      };
    }

    if (q.type === 'order') {
      const arr = Array.isArray(userAnswer) ? userAnswer : prepared.initialOrder;
      const isCorrect = q.items.every((item, idx) => arr[idx] === item);
      const misplaced = [];
      arr.forEach((item, idx) => {
        if (item !== q.items[idx]) {
          misplaced.push(`позиция ${idx + 1}: «${item}» (должно быть на позиции ${q.items.indexOf(item) + 1})`);
        }
      });
      return {
        question: q,
        isCorrect,
        userLabel: arr.map((x, i) => `${i + 1}. ${x}`).join(' → '),
        correctLabel: q.items.map((x, i) => `${i + 1}. ${x}`).join(' → '),
        whyWrong: isCorrect
          ? ''
          : `${(q.wrongExplanations && q.wrongExplanations.general) || 'Нарушена хронологическая последовательность.'} Сбились пункты: ${misplaced.join('; ')}.`,
        whyRight: q.explanation
      };
    }

    return {
      question: q,
      isCorrect: false,
      userLabel: '—',
      correctLabel: '—',
      whyWrong: '',
      whyRight: q.explanation
    };
  }

  // Полный расчёт итогов теста
  function gradeTest(testSession, answersByIndex) {
    const details = testSession.items.map((prep, idx) => evaluateAnswer(prep, answersByIndex[idx]));
    const total = details.length;
    const correct = details.filter((d) => d.isCorrect).length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    const topicStats = { 1: { total: 0, correct: 0 }, 2: { total: 0, correct: 0 }, 3: { total: 0, correct: 0 }, 4: { total: 0, correct: 0 } };
    const subtopicStats = {};
    const sectionErrors = {};

    details.forEach((d, idx) => {
      const tid = d.question.topicId;
      topicStats[tid].total += 1;
      if (d.isCorrect) topicStats[tid].correct += 1;

      const sub = d.question.subtopic;
      if (!subtopicStats[sub]) {
        subtopicStats[sub] = { total: 0, wrong: 0, topicId: tid, sectionId: d.question.sectionId };
      }
      subtopicStats[sub].total += 1;
      if (!d.isCorrect) {
        subtopicStats[sub].wrong += 1;
        const secKey = `${tid}:${d.question.sectionId}`;
        if (!sectionErrors[secKey]) {
          sectionErrors[secKey] = { topicId: tid, sectionId: d.question.sectionId, errors: 0 };
        }
        sectionErrors[secKey].errors += 1;
      }
    });

    const repeatSections = Object.values(sectionErrors).sort((a, b) => b.errors - a.errors);

    return {
      id: 'att_' + Date.now(),
      mode: testSession.mode,
      label: testSession.label,
      total,
      correct,
      percent,
      topicStats,
      subtopicStats,
      repeatSections,
      details
    };
  }

  return {
    getAllQuestions,
    getQuestionsByTopic,
    buildTopicTest,
    buildGeneralTest,
    buildVariantTest,
    buildMistakesTest,
    evaluateAnswer,
    gradeTest
  };
})();
