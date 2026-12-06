/**
 * Векторные SVG/CSS-схемы и таблицы для всех 4 тем и общего обзора.
 * Все диаграммы работают полностью офлайн и поддерживают светлую и тёмную тему.
 */
window.DIAGRAMS = {
  // === ТЕМА 1 ===
  d1_timeline: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">⏳ Лента событий Монгольской империи (1202–1269)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 860 130" width="860" height="130" role="img" aria-label="Лента событий 1202, 1206, 1219, 1221, 1223, 1227, 1269">
          <line x1="45" y1="55" x2="815" y2="55" stroke="var(--t1)" stroke-width="4" stroke-linecap="round"/>
          ${[
            { x: 55, y: '1202', t: 'Татары' },
            { x: 175, y: '1206', t: 'Курултай (Онон)' },
            { x: 300, y: '1219', t: 'Юж. Казахстан' },
            { x: 425, y: '1221', t: 'Ургенч (Хорезм)' },
            { x: 550, y: '1223', t: 'Р. Калка' },
            { x: 675, y: '1227', t: 'Смерть Чингисхана' },
            { x: 800, y: '1269', t: 'Смерть Мунке' }
          ].map((n, i) => `
            <circle cx="${n.x}" cy="55" r="10" fill="var(--t1)" stroke="var(--surface)" stroke-width="3"/>
            <text x="${n.x}" y="${i % 2 === 0 ? 28 : 90}" text-anchor="middle" fill="var(--t1)" font-weight="800" font-size="14">${n.y}</text>
            <text x="${n.x}" y="${i % 2 === 0 ? 102 : 112}" text-anchor="middle" fill="var(--text)" font-size="12">${n.t}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d1_army: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">🛡️ Десятичная система армии и населения (всего 95 туменов)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 780 120" width="780" height="120" role="img" aria-label="Схема армии: десяток, сотня, тысяча, тумен 10 000 воинов">
          ${[
            { x: 15, w: 145, t: 'Десяток', s: '10 воинов' },
            { x: 195, w: 145, t: 'Сотня', s: '100 воинов' },
            { x: 375, w: 145, t: 'Тысяча', s: '1 000 воинов' },
            { x: 555, w: 205, t: 'Тумен', s: '10 000 воинов (всего 95)' }
          ].map((b, i) => `
            <rect x="${b.x}" y="22" width="${b.w}" height="68" rx="10" fill="var(--t1-soft)" stroke="var(--t1)" stroke-width="2"/>
            <text x="${b.x + b.w / 2}" y="50" text-anchor="middle" fill="var(--text)" font-weight="800" font-size="15">${b.t}</text>
            <text x="${b.x + b.w / 2}" y="72" text-anchor="middle" fill="var(--text-muted)" font-size="12">${b.s}</text>
            ${i < 3 ? `<path d="M${b.x + b.w + 6} 56 L${b.x + b.w + 28} 56 M${b.x + b.w + 22} 50 L${b.x + b.w + 29} 56 L${b.x + b.w + 22} 62" stroke="var(--t1)" stroke-width="2.5" fill="none"/>` : ''}
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d1_aimaks: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">🦅 Три аймака (крыла) Монгольского государства</div>
      <div class="infographic-grid">
        <div class="infographic-tile" style="border-top: 4px solid var(--t1);">
          <strong>1. Левое крыло</strong>
          <div style="font-size:1.2rem;font-weight:800;color:var(--t1);margin-top:4px;">Жонгар</div>
        </div>
        <div class="infographic-tile" style="border-top: 4px solid var(--t1);">
          <strong>2. Центр</strong>
          <div style="font-size:1.2rem;font-weight:800;color:var(--t1);margin-top:4px;">Кул</div>
        </div>
        <div class="infographic-tile" style="border-top: 4px solid var(--t1);">
          <strong>3. Правое крыло</strong>
          <div style="font-size:1.2rem;font-weight:800;color:var(--t1);margin-top:4px;">Барунгар</div>
        </div>
      </div>
    </div>
  `,

  d1_tarkhan: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">🏅 Привилегии тарханов (4 права за особые заслуги)</div>
      <div class="grid-2">
        <div class="infographic-tile"><strong>a) Налоги:</strong> Освобождались от уплаты податей и налогов.</div>
        <div class="infographic-tile"><strong>b) Почёт:</strong> Занимали самые почётные места на собраниях и пирах.</div>
        <div class="infographic-tile"><strong>c) Суд:</strong> Привлекались к ответственности только за <strong>9 совершённых преступлений</strong>.</div>
        <div class="infographic-tile"><strong>d) Доступ:</strong> Имели право прямого доступа к хану в любое время.</div>
      </div>
    </div>
  `,

  d1_south_kz: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">⚔️ Завоевание Южного Казахстана (1219–1220 гг.): направления и оборона городов</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 265" width="800" height="265" role="img" aria-label="Схема направлений войск в 1219 году и длительности обороны городов">
          <rect x="240" y="10" width="320" height="44" rx="10" fill="var(--t1)" />
          <text x="400" y="37" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">Монгольское войско — 150 тыс. чел. (1219 г.)</text>

          ${[
            { x: 15, title: 'Угедей и Чагатай', dest: 'Осада Отрара', note: 'Оборона 6 месяцев; Караджа хаджиб открыл ворота' },
            { x: 210, title: 'Джучи', dest: 'Нижняя Сырдарья', note: 'Сыгнак (7 дней, 1220 г.), Ашнас (15 дней)' },
            { x: 405, title: 'Отдельные полководцы', dest: 'Верхняя Сырдарья', note: 'Захват городов верхнего течения' },
            { x: 600, title: 'Чингисхан и Тулуй', dest: 'Осада Бухары', note: 'Главный удар по государству Хорезмшаха' }
          ].map(c => `
            <line x1="400" y1="54" x2="${c.x + 92}" y2="85" stroke="var(--t1)" stroke-width="2"/>
            <rect x="${c.x}" y="85" width="185" height="96" rx="10" fill="var(--surface-alt)" stroke="var(--t1)" stroke-width="2"/>
            <text x="${c.x + 92}" y="108" text-anchor="middle" fill="var(--t1)" font-weight="800" font-size="13">${c.title}</text>
            <text x="${c.x + 92}" y="130" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12.5">→ ${c.dest}</text>
            <foreignObject x="${c.x + 8}" y="138" width="169" height="40">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:11px;line-height:1.25;text-align:center;color:var(--text-muted);">${c.note}</div>
            </foreignObject>
          `).join('')}

          <rect x="40" y="200" width="720" height="52" rx="10" fill="var(--t1-soft)" stroke="var(--t1-border)" stroke-width="1.5"/>
          <text x="400" y="222" text-anchor="middle" fill="var(--text)" font-weight="800" font-size="13">Срок обороны городов по р. Сырдарья:</text>
          <text x="400" y="242" text-anchor="middle" fill="var(--t1)" font-weight="700" font-size="13">Отрар — 6 месяцев   |   Ашнас — 15 дней   |   Сыгнак — 7 дней (разрушен в 1220 г.)</text>
        </svg>
      </div>
    </div>
  `,

  d1_uluses: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">🌳 Сыновья Чингисхана и раздел империи на улусы</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 230" width="820" height="230" role="img" aria-label="Генеалогическое дерево сыновей Чингисхана и улусов">
          <rect x="295" y="10" width="230" height="46" rx="10" fill="var(--t1)"/>
          <text x="410" y="38" text-anchor="middle" fill="#fff" font-weight="800" font-size="15">Чингисхан († 1227 г.)</text>
          ${[
            { x: 15, name: '1. Джучи († 1227)', sub: 'От Иртыша до Вост. Европы (Вост. Дешт-и-Кыпчак)', extra: 'Трон унаследовал 2-й сын Бату' },
            { x: 215, name: '2. Чагатай', sub: 'Юж. и Юго-Вост. Казахстан, Ср. Азия, Вост. Туркестан', extra: 'Столица — г. Алмалык' },
            { x: 415, name: '3. Угедей (Великий хан)', sub: 'Алтай, Тарбагатай, верх. Иртыш, Зап. Монголия', extra: 'Столица Каракорум · Ликвидирован в 1251 г.' },
            { x: 615, name: '4. Тулуй (младший)', sub: 'Только исконная Монголия', extra: 'Наследственный коренной удел' }
          ].map(u => `
            <line x1="410" y1="56" x2="${u.x + 95}" y2="88" stroke="var(--t1)" stroke-width="2"/>
            <rect x="${u.x}" y="88" width="190" height="126" rx="10" fill="var(--surface-alt)" stroke="var(--t1)" stroke-width="2"/>
            <text x="${u.x + 95}" y="110" text-anchor="middle" fill="var(--t1)" font-weight="800" font-size="12.5">${u.name}</text>
            <foreignObject x="${u.x + 8}" y="118" width="174" height="58">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:11.5px;line-height:1.3;text-align:center;color:var(--text);">${u.sub}</div>
            </foreignObject>
            <foreignObject x="${u.x + 8}" y="176" width="174" height="32">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:10.5px;line-height:1.25;text-align:center;color:var(--text-muted);font-weight:600;">${u.extra}</div>
            </foreignObject>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d1_map: () => `
    <div class="diagram-card topic-1">
      <div class="diagram-title">🗺️ Схематичная карта ключевых рек и городов (без претензии на масштаб — схема)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 320" width="820" height="320" role="img" aria-label="Схема расположения городов и рек: Калка, Амударья, Сырдарья, Иртыш, Онон, Ургенч, Бухара, Отрар, Сыгнак, Ашнас, Баласагун">
          <rect x="2" y="2" width="816" height="316" rx="12" fill="var(--surface-alt)" stroke="var(--border)"/>
          <text x="18" y="24" fill="var(--text-muted)" font-size="11" font-weight="700">СХЕМА (ориентировочное взаимное расположение, не в масштабе)</text>

          <!-- Реки -->
          <path d="M55 95 Q80 140 65 200" stroke="#0284c7" stroke-width="3.5" fill="none"/>
          <text x="58" y="84" fill="#0284c7" font-weight="800" font-size="12">р. Калка (1223)</text>

          <path d="M210 275 Q275 230 330 205" stroke="#0284c7" stroke-width="3.5" fill="none"/>
          <text x="200" y="294" fill="#0284c7" font-weight="800" font-size="12">р. Амударья</text>

          <path d="M265 135 Q360 155 470 185" stroke="#0284c7" stroke-width="3.5" fill="none"/>
          <text x="345" y="132" fill="#0284c7" font-weight="800" font-size="12">р. Сырдарья</text>

          <path d="M475 45 Q510 95 545 140" stroke="#0284c7" stroke-width="3.5" fill="none"/>
          <text x="520" y="65" fill="#0284c7" font-weight="800" font-size="12">р. Иртыш</text>

          <path d="M720 60 Q745 100 770 135" stroke="#0284c7" stroke-width="3.5" fill="none"/>
          <text x="720" y="48" fill="#0284c7" font-weight="800" font-size="12">р. Онон (1206)</text>

          <!-- Города -->
          ${[
            { x: 230, y: 235, n: 'Ургенч (1221)' },
            { x: 315, y: 245, n: 'Бухара (1219)' },
            { x: 285, y: 150, n: 'Ашнас (15 дн.)' },
            { x: 335, y: 162, n: 'Сыгнак (7 дн.)' },
            { x: 405, y: 185, n: 'Отрар (6 мес.)' },
            { x: 545, y: 185, n: 'Баласагун / Гобалык (1218)' }
          ].map(p => `
            <circle cx="${p.x}" cy="${p.y}" r="6.5" fill="var(--t1)" stroke="var(--surface)" stroke-width="2"/>
            <text x="${p.x + 10}" y="${p.y + 4}" fill="var(--text)" font-weight="700" font-size="12">${p.n}</text>
          `).join('')}

          <rect x="575" y="245" width="225" height="52" rx="8" fill="var(--surface)" stroke="var(--border)"/>
          <text x="588" y="266" fill="var(--text)" font-size="11.5" font-weight="700">Запад (Причерноморье) ← → Восток (Монголия)</text>
          <text x="588" y="284" fill="var(--text-muted)" font-size="11">Территория империи: от Амура до Амударьи</text>
        </svg>
      </div>
    </div>
  `,

  // === ТЕМА 2 ===
  d2_yurts: () => `
    <div class="diagram-card topic-2">
      <div class="diagram-title">⛺ Три юрты наследников Джучи (по «Шынгыснаме» Утемиса Хаджи)</div>
      <div class="infographic-grid">
        <div class="infographic-tile" style="border-top: 5px solid #94a3b8;">
          <strong>Серебряная юрта</strong>
          <div style="font-weight:800;font-size:1.1rem;margin:4px 0;">Орда-Ежен</div>
          <small>Старший сын Джучи</small>
        </div>
        <div class="infographic-tile" style="border-top: 5px solid #eab308;">
          <strong>Золотая юрта</strong>
          <div style="font-weight:800;font-size:1.1rem;margin:4px 0;">Бату (Саин)</div>
          <small>Второй сын (получил от деда)</small>
        </div>
        <div class="infographic-tile" style="border-top: 5px solid #b45309;">
          <strong>Медная юрта</strong>
          <div style="font-weight:800;font-size:1.1rem;margin:4px 0;">Шейбани</div>
          <small>Пятый сын Джучи</small>
        </div>
      </div>
    </div>
  `,

  d2_wings: () => `
    <div class="diagram-card topic-2">
      <div class="diagram-title">🧭 Административное деление Золотой Орды на 2 крыла (границы: от Алтая до Дуная)</div>
      <div class="grid-2">
        <div class="infographic-tile" style="border-left: 5px solid var(--t3);">
          <strong>Левое (восточное) крыло</strong>
          <div style="font-weight:800;font-size:1.1rem;margin:4px 0;">Орда-Ежен</div>
          <p style="margin:0;font-size:0.9rem;">Восточный Дешт-и-Кыпчак (будущая основа Ак Орды).</p>
        </div>
        <div class="infographic-tile" style="border-left: 5px solid var(--t2);">
          <strong>Правое (западное) крыло</strong>
          <div style="font-weight:800;font-size:1.1rem;margin:4px 0;">Бату хан</div>
          <p style="margin:0;font-size:0.9rem;">От Урала до Дуная (столицы Сарай-Бату и Сарай-Берке).</p>
        </div>
      </div>
    </div>
  `,

  d2_rulers_table: () => `
    <div class="diagram-card topic-2">
      <div class="diagram-title">👑 Таблица правителей Золотой Орды (с цветовой кодировкой периодов)</div>
      <div class="btn-group" style="margin-bottom:10px;font-size:0.8rem;">
        <span class="badge" style="border-left:4px solid #0284c7;">Становление</span>
        <span class="badge" style="border-left:4px solid #059669;">Самостоятельность</span>
        <span class="badge" style="border-left:4px solid #ca8a04;">Расцвет</span>
        <span class="badge" style="border-left:4px solid #ea580c;">Кризис</span>
        <span class="badge" style="border-left:4px solid #dc2626;">Распад</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Правитель</th><th>Годы</th><th>Период</th><th>Главное достижение / событие</th></tr>
          </thead>
          <tbody>
            <tr class="period-start"><td><strong>Бату (Саинхан)</strong></td><td>1227–1255</td><td>Становление</td><td>Основатель Золотой Орды; западные походы 1236–1242 гг.</td></tr>
            <tr class="period-indep"><td><strong>Берке</strong></td><td>1255–1266</td><td>Самостоятельность</td><td>Первый самостоятельный хан; принял ислам; договор с Бейбарсом (1262); Сарай-Берке.</td></tr>
            <tr class="period-indep"><td><strong>Менгу-Тимур</strong></td><td>1266–1280</td><td>Самостоятельность</td><td>Окончательное освобождение (1269); чеканка первой собственной монеты.</td></tr>
            <tr class="period-indep"><td><strong>Ногай (беклярбек)</strong></td><td>1280–1290</td><td>Самостоятельность</td><td>Определял политику и назначал ханов на трон.</td></tr>
            <tr class="period-indep"><td><strong>Тохты</strong></td><td>1290–1312</td><td>Самостоятельность</td><td>Первый хан, сваливший власть беклярбека Ногая.</td></tr>
            <tr class="period-peak"><td><strong>Узбек хан</strong></td><td>1312–1342</td><td>Расцвет</td><td>Ислам — государственная религия (1312); отменил курултаи; экономическое давление на Русь.</td></tr>
            <tr class="period-peak"><td><strong>Жанибек</strong></td><td>1342–1357</td><td>Расцвет</td><td>Продолжил политику укрепления государства.</td></tr>
            <tr class="period-crisis"><td><strong>Бердыбек</strong></td><td>1357–1359</td><td>Кризис</td><td>Уничтожил всех потомков Бату-хана и сам был убит.</td></tr>
            <tr class="period-crisis"><td><strong>Мамай (темник)</strong></td><td>1359–1380</td><td>Кризис</td><td>«Великая замятня» (>20 ханов); поражение от Дмитрия Донского (1380).</td></tr>
            <tr class="period-fall"><td><strong>Тохтамыш</strong></td><td>1380–1395</td><td>Распад</td><td>Захватил трон с помощью Тимура (1380), сжёг Москву (1382), разгромлен Тимуром (1391/93/95).</td></tr>
            <tr class="period-fall"><td><strong>Едыге (бекляр-беги)</strong></td><td>1395–1410</td><td>Распад</td><td>Не чингизид; поставлен Тимуром; правил 15 лет; после его смерти — окончательный распад.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `,

  d2_batu_west: () => `
    <div class="diagram-card topic-2">
      <div class="diagram-title">🏇 Поход Бату на запад (1236–1242 гг.)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 175" width="800" height="175" role="img" aria-label="Схема западного похода Бату 1236–1242">
          ${[
            { x: 15, w: 165, h: '1235 г.', t: 'Решение курултая о походе на запад' },
            { x: 205, w: 215, h: '1236–1242 гг.', t: 'Покорены: Волжская Булгария, Кавказ, Крым, русские княжества, Польша, Чехия, Венгрия (дань)' },
            { x: 445, w: 165, h: '1241 г.', t: 'Дошёл до Адриатического моря; весть о смерти Угедея' },
            { x: 635, w: 150, h: '1242 г.', t: 'Прекратил поход и поспешил в Каракорум на выборы хана' }
          ].map((s, i) => `
            <rect x="${s.x}" y="18" width="${s.w}" height="136" rx="10" fill="var(--t2-soft)" stroke="var(--t2)" stroke-width="2"/>
            <text x="${s.x + s.w / 2}" y="42" text-anchor="middle" fill="var(--t2)" font-weight="800" font-size="14">${s.h}</text>
            <foreignObject x="${s.x + 8}" y="52" width="${s.w - 16}" height="95">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:12px;line-height:1.35;text-align:center;color:var(--text);">${s.t}</div>
            </foreignObject>
            ${i < 3 ? `<path d="M${s.x + s.w + 4} 86 L${s.x + s.w + 20} 86" stroke="var(--t2)" stroke-width="3"/>` : ''}
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d2_collapse: () => `
    <div class="diagram-card topic-2">
      <div class="diagram-title">📉 Лента распада Золотой Орды (1357–1480 гг.)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 880 140" width="880" height="140" role="img" aria-label="Лента распада Золотой Орды от Бердыбека до стояния на Угре">
          <line x1="40" y1="62" x2="840" y2="62" stroke="var(--t2)" stroke-width="4"/>
          ${[
            { x: 50, y: '1357–59', t: 'Бердыбек' },
            { x: 160, y: '1359–80', t: 'Великая замятня' },
            { x: 275, y: 'Мамай', t: 'Темник' },
            { x: 385, y: '1380', t: 'Куликово поле' },
            { x: 495, y: '1380–95', t: 'Тохтамыш' },
            { x: 615, y: '1391/93/95', t: 'Походы Тимура' },
            { x: 730, y: '1395–1410', t: 'Едыге' },
            { x: 830, y: '1480', t: 'Р. Угра' }
          ].map((n, i) => `
            <circle cx="${n.x}" cy="62" r="8.5" fill="var(--t2)" stroke="var(--surface)" stroke-width="2.5"/>
            <text x="${n.x}" y="${i % 2 === 0 ? 30 : 102}" text-anchor="middle" fill="var(--t2)" font-weight="800" font-size="12">${n.y}</text>
            <text x="${n.x}" y="${i % 2 === 0 ? 45 : 118}" text-anchor="middle" fill="var(--text)" font-size="11.5">${n.t}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  // === ТЕМА 3 ===
  d3_origin: () => `
    <div class="diagram-card topic-3">
      <div class="diagram-title">🏛️ Происхождение и структура Ак Орды (XIII — нач. XV в., ~240 лет)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 760 210" width="760" height="210" role="img" aria-label="Происхождение Ак Орды из восточного крыла улуса Джучи">
          <rect x="230" y="10" width="300" height="44" rx="10" fill="var(--t3)"/>
          <text x="380" y="37" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">Восточное крыло улуса Джучи</text>
          <line x1="380" y1="54" x2="380" y2="78" stroke="var(--t3)" stroke-width="2.5"/>
          <rect x="190" y="78" width="380" height="44" rx="10" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="2"/>
          <text x="380" y="105" text-anchor="middle" fill="var(--text)" font-weight="800" font-size="14">Ак Орда («Узбекский Улус») · Столица: г. Сыгнак</text>
          <line x1="380" y1="122" x2="210" y2="148" stroke="var(--t3)" stroke-width="2"/>
          <line x1="380" y1="122" x2="550" y2="148" stroke="var(--t3)" stroke-width="2"/>
          <rect x="65" y="148" width="290" height="48" rx="10" fill="var(--surface-alt)" stroke="var(--t3)" stroke-width="2"/>
          <text x="210" y="177" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">Улус Орда-Ежена</text>
          <rect x="405" y="148" width="290" height="48" rx="10" fill="var(--surface-alt)" stroke="var(--t3)" stroke-width="2"/>
          <text x="550" y="177" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">Улус Шайбани</text>
        </svg>
      </div>
    </div>
  `,

  d3_rulers: () => `
    <div class="diagram-card topic-3">
      <div class="diagram-title">👑 Лента правителей Ак Орды и переход к Шейбанидам</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 135" width="820" height="135" role="img" aria-label="Орда-Ежен, Ерзен и Мубарак, Урус хан, Барак, 1428 Абулхаир">
          ${[
            { x: 10, t: 'Орда-Ежен', s: '1-й правитель' },
            { x: 172, t: 'Ерзен и Мубарак', s: 'Сер. XIV в. отделение' },
            { x: 334, t: 'Урус хан', s: '60–70-е гг. расцвет' },
            { x: 496, t: 'Барак хан', s: '1423–1428 последний' },
            { x: 658, t: '1428 Абулхаир', s: 'Улус Шайбанидов' }
          ].map((b, i) => `
            <rect x="${b.x}" y="25" width="144" height="78" rx="10" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="2"/>
            <text x="${b.x + 72}" y="57" text-anchor="middle" fill="var(--t3)" font-weight="800" font-size="13">${b.t}</text>
            <text x="${b.x + 72}" y="80" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">${b.s}</text>
            ${i < 4 ? `<path d="M${b.x + 146} 64 L${b.x + 161} 64" stroke="var(--t3)" stroke-width="2.5"/>` : ''}
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d3_conflict: () => `
    <div class="diagram-card topic-3">
      <div class="diagram-title">⚡ Схема конфликта: Урус хан — Туй-Ходжа — Тохтамыш — Тимур (1376–1377)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 220" width="800" height="220" role="img" aria-label="Схема конфликта Урус хана и Тохтамыша при поддержке Тимура">
          <rect x="20" y="20" width="210" height="65" rx="10" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="2"/>
          <text x="125" y="45" text-anchor="middle" fill="var(--t3)" font-weight="800" font-size="13">Урус хан (Ак Орда)</text>
          <text x="125" y="66" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Казнил Туй-Ходжу (Мангыстау)</text>

          <line x1="230" y1="52" x2="295" y2="52" stroke="var(--bad)" stroke-width="2.5"/>

          <rect x="295" y="20" width="210" height="65" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="2"/>
          <text x="400" y="45" text-anchor="middle" fill="var(--text)" font-weight="800" font-size="13">Тохтамыш (сын Туй-Ходжи)</text>
          <text x="400" y="66" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Бежал за помощью к Тимуру</text>

          <line x1="505" y1="52" x2="570" y2="52" stroke="var(--t4)" stroke-width="2.5"/>

          <rect x="570" y="20" width="210" height="65" rx="10" fill="var(--t4-soft)" stroke="var(--t4)" stroke-width="2"/>
          <text x="675" y="45" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="13">Эмир Тимур</text>
          <text x="675" y="66" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Поддержал Тохтамыша</text>

          <rect x="40" y="120" width="330" height="75" rx="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.8"/>
          <text x="205" y="146" text-anchor="middle" fill="var(--bad)" font-weight="800" font-size="13.5">1376 г. — Первый поход</text>
          <text x="205" y="170" text-anchor="middle" fill="var(--text)" font-size="12">Поражение Тохтамыша от Ак Орды</text>

          <rect x="430" y="120" width="330" height="75" rx="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>
          <text x="595" y="146" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="13.5">1377 г. — Второй поход (после смерти Урус хана)</text>
          <text x="595" y="170" text-anchor="middle" fill="var(--text)" font-size="12">Часть эмиров признала Тохтамыша → взятие Сыгнака</text>
        </svg>
      </div>
    </div>
  `,

  // === ТЕМА 4 ===
  d4_chagatai: () => `
    <div class="diagram-card topic-4">
      <div class="diagram-title">🔀 Схема распада Улуса Чагатая (середина XIV в.)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 760 185" width="760" height="185" role="img" aria-label="Распад Улуса Чагатая на Государство Тимура и Могулистан">
          <rect x="230" y="10" width="300" height="44" rx="10" fill="var(--t4)"/>
          <text x="380" y="37" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">Улус Чагатая (распад в сер. XIV в.)</text>
          <line x1="380" y1="54" x2="195" y2="90" stroke="var(--t4)" stroke-width="2.5"/>
          <line x1="380" y1="54" x2="565" y2="90" stroke="var(--t4)" stroke-width="2.5"/>
          <rect x="30" y="90" width="330" height="80" rx="10" fill="var(--t4-soft)" stroke="var(--t4)" stroke-width="2"/>
          <text x="195" y="116" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="13.5">Западная часть → Государство Эмира Тимура</text>
          <text x="195" y="142" text-anchor="middle" fill="var(--text)" font-size="12">Средняя Азия (Мавераннахр) · Самарканд</text>

          <rect x="400" y="90" width="330" height="80" rx="10" fill="var(--surface-alt)" stroke="var(--t4)" stroke-width="2"/>
          <text x="565" y="116" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="13.5">Восточная часть → Могулистан</text>
          <text x="565" y="142" text-anchor="middle" fill="var(--text)" font-size="12">Юго-Вост. Казахстан, Вост. Туркестан, Кыргызстан</text>
        </svg>
      </div>
    </div>
  `,

  d4_profile: () => `
    <div class="diagram-card topic-4">
      <div class="diagram-title">🪪 Карточка личности: Эмир Тимур</div>
      <div class="grid-3">
        <div class="infographic-tile"><strong>Имена:</strong><br>Темирлан (наст. имя), Темурленг, Аксак Тимур («Хромой Тимур»)</div>
        <div class="infographic-tile"><strong>Род и титул:</strong><br>Тюркизированный род <strong>Барлас</strong>; титул <strong>Эмир</strong> (глава рода), т.к. не был чингизидом</div>
        <div class="infographic-tile"><strong>Девиз, столица, годы:</strong><br>«Расти ва русти» («Справедливость и сила»); <strong>Самарканд</strong>; <strong>1370–1405</strong> (35 лет)</div>
      </div>
    </div>
  `,

  d4_tokhtamysh: () => `
    <div class="diagram-card topic-4">
      <div class="diagram-title">🤝⚔️ Эволюция отношений: Эмир Тимур ↔ Тохтамыш</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 135" width="800" height="135" role="img" aria-label="1377 Ак Орда, 1380 Золотая Орда, 1391 1393 1395 война">
          ${[
            { x: 15, c: 'var(--good)', bg: 'var(--good-soft)', h: '1377 г.', t: 'Тимур посадил Тохтамыша на трон Ак Орды' },
            { x: 280, c: 'var(--good)', bg: 'var(--good-soft)', h: '1380 г.', t: 'Тимур посадил Тохтамыша на трон Золотой Орды' },
            { x: 545, c: 'var(--bad)', bg: 'var(--bad-soft)', h: '1391, 1393, 1395 гг.', t: 'Борьба за власть → походы Тимура и разгром Тохтамыша' }
          ].map((b, i) => `
            <rect x="${b.x}" y="18" width="235" height="96" rx="10" fill="${b.bg}" stroke="${b.c}" stroke-width="2"/>
            <text x="${b.x + 117}" y="46" text-anchor="middle" fill="${b.c}" font-weight="800" font-size="14">${b.h}</text>
            <foreignObject x="${b.x + 12}" y="56" width="211" height="50">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:12px;line-height:1.35;text-align:center;color:var(--text);">${b.t}</div>
            </foreignObject>
            ${i < 2 ? `<path d="M${b.x + 237} 66 L${b.x + 263} 66" stroke="var(--text-muted)" stroke-width="2.5"/>` : ''}
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d4_timeline: () => `
    <div class="diagram-card topic-4">
      <div class="diagram-title">⏳ Лента событий Государства Эмира Тимура (1370–1500)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 840 130" width="840" height="130" role="img" aria-label="1370, 1371-1372, 1380, 1390-е, 1405, до 1500">
          <line x1="40" y1="56" x2="800" y2="56" stroke="var(--t4)" stroke-width="4"/>
          ${[
            { x: 55, y: '1370', t: 'Власть в Мавераннахре' },
            { x: 200, y: '1371–1372', t: 'Разведка Могулистана' },
            { x: 350, y: '1380', t: 'Трон Орды; провал союза' },
            { x: 500, y: '1390-е', t: 'Покорение Могулистана' },
            { x: 645, y: '1405', t: 'Смерть в Отраре' },
            { x: 785, y: 'до 1500', t: 'Тимуриды' }
          ].map((n, i) => `
            <circle cx="${n.x}" cy="56" r="9.5" fill="var(--t4)" stroke="var(--surface)" stroke-width="2.5"/>
            <text x="${n.x}" y="${i % 2 === 0 ? 28 : 92}" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="13">${n.y}</text>
            <text x="${n.x}" y="${i % 2 === 0 ? 105 : 114}" text-anchor="middle" fill="var(--text)" font-size="11.5">${n.t}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  // === ОБЩИЕ СХЕМЫ НА ГЛАВНОЙ ===
  d_compare_table: () => `
    <div class="card">
      <h2>📊 Сравнительная таблица «4 государства»</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Государство</th>
              <th>Период</th>
              <th>Территория</th>
              <th>Столица</th>
              <th>Правитель(и)</th>
              <th>Главное событие</th>
              <th>Отличительная черта</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style="color:var(--t1);">1. Монгольская империя</strong></td>
              <td>1206–1269 гг. (завоевание Казахстана 1219–1224 гг.)</td>
              <td>От Амура до Амударьи (разделена на улусы Джучи, Чагатая, Угедея, Тулуя)</td>
              <td>Каракорум (при Угедее); Алмалык (в улусе Чагатая)</td>
              <td>Чингисхан (Тэмучин), Угедей, Мунке</td>
              <td>Курултай 1206 г.; «Отрарская катастрофа» (1218) и завоевание Казахстана</td>
              <td>Закон «Яса», 3 крыла, 95 туменов, институт тарханов, система ямов</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t2);">2. Золотая Орда</strong></td>
              <td>Нач. XIII — сер. XV вв. (до 1480 г.)</td>
              <td>Улус Джучи: от Алтая до Дуная</td>
              <td>Сарай-Бату (Волга), Сарай-Берке (возле Астрахани)</td>
              <td>Бату, Берке, Менгу-Тимур, Ногай, Тохты, Узбек, Жанибек, Бердыбек, Тохтамыш, Едыге</td>
              <td>Западные походы Бату (1236–1242); расцвет при Узбеке (ислам 1312); разгром Тимуром (1395)</td>
              <td>Деление на 2 крыла (Орда-Ежен и Бату); «Великая замятня» (1359–1380)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t3);">3. Ак Орда</strong></td>
              <td>XIII — нач. XV вв. (~240 лет)</td>
              <td>Восточное крыло улуса Джучи (Вост. Дешт-и-Кыпчак)</td>
              <td>Сыгнак</td>
              <td>Орда-Ежен, Ерзен, Мубарак, Урус хан, Барак хан</td>
              <td>Отделение в сер. XIV в.; расцвет при Урус хане; гибель Барака в 1428 г.</td>
              <td>Население «узбеки» (гл. племя — кыпчаки); роль в формировании казахской народности</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t4);">4. Государство Эмира Тимура</strong></td>
              <td>1370–1500 гг. (Тимур: 1370–1405)</td>
              <td>Западная часть улуса Чагатая: Мавераннахр (Ср. Азия)</td>
              <td>Самарканд</td>
              <td>Эмир Тимур (Темирлан), затем Тимуриды (внук Улугбек)</td>
              <td>Разгром Тохтамыша (1391, 1393, 1395); покорение Могулистана (1390-е); смерть в Отраре (1405)</td>
              <td>Титул Эмир (не чингизид, род Барлас); девиз «Расти ва русти»</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,

  d_four_links: () => `
    <div class="card">
      <h2>🔗 Как связаны все 4 темы (единая схема преемственности)</h2>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 240" width="820" height="240" role="img" aria-label="Связь 4 тем: Монгольская империя распадается на улусы Джучи и Чагатая, из них вырастают Золотая Орда, Ак Орда и Государство Эмира Тимура">
          <rect x="260" y="10" width="300" height="46" rx="10" fill="var(--t1)"/>
          <text x="410" y="38" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">1. Монгольская империя Чингисхана</text>

          <line x1="330" y1="56" x2="210" y2="88" stroke="var(--t1)" stroke-width="2.5"/>
          <line x1="490" y1="56" x2="610" y2="88" stroke="var(--t1)" stroke-width="2.5"/>

          <rect x="70" y="88" width="280" height="40" rx="8" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="2"/>
          <text x="210" y="113" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">Улус Джучи (Вост. Дешт-и-Кыпчак → Дунай)</text>

          <rect x="470" y="88" width="280" height="40" rx="8" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="2"/>
          <text x="610" y="113" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">Улус Чагатая (Юг и Юго-Вост. Казахстана, Ср. Азия)</text>

          <line x1="160" y1="128" x2="115" y2="165" stroke="var(--t2)" stroke-width="2.5"/>
          <line x1="260" y1="128" x2="315" y2="165" stroke="var(--t3)" stroke-width="2.5"/>
          <line x1="610" y1="128" x2="610" y2="165" stroke="var(--t4)" stroke-width="2.5"/>

          <rect x="15" y="165" width="200" height="62" rx="10" fill="var(--t2-soft)" stroke="var(--t2)" stroke-width="2"/>
          <text x="115" y="191" text-anchor="middle" fill="var(--t2)" font-weight="800" font-size="13.5">2. Золотая Орда</text>
          <text x="115" y="211" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Правое крыло (Бату)</text>

          <rect x="230" y="165" width="190" height="62" rx="10" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="2"/>
          <text x="325" y="191" text-anchor="middle" fill="var(--t3)" font-weight="800" font-size="13.5">3. Ак Орда</text>
          <text x="325" y="211" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Левое крыло (Орда-Ежен)</text>

          <rect x="465" y="165" width="335" height="62" rx="10" fill="var(--t4-soft)" stroke="var(--t4)" stroke-width="2"/>
          <text x="632" y="191" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="13.5">4. Государство Эмира Тимура</text>
          <text x="632" y="211" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Запад улуса Чагатая (восток → Могулистан)</text>

          <!-- Взаимосвязь Тимура с Ак Ордой и Золотой Ордой -->
          <path d="M465 196 L422 196" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4,3"/>
          <text x="443" y="158" text-anchor="middle" fill="var(--bad)" font-size="10.5" font-weight="700">Походы Тимура</text>
        </svg>
      </div>
    </div>
  `
};
