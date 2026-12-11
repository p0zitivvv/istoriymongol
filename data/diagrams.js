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
      <h2>📊 Сравнительная таблица: 7 государств (XIII–XVI вв.)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Государство</th>
              <th>Период</th>
              <th>Территория</th>
              <th>Столица / ставка</th>
              <th>Правитель(и)</th>
              <th>Титул правителей</th>
              <th>Главное событие</th>
              <th>Отличительная черта / итог</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style="color:var(--t1);">1. Монгольская империя</strong></td>
              <td>1206–1269 гг. (завоевание Казахстана 1219–1224 гг.)</td>
              <td>От Амура до Амударьи (разделена на улусы Джучи, Чагатая, Угедея, Тулуя)</td>
              <td>Каракорум (при Угедее); Алмалык (в улусе Чагатая)</td>
              <td>Чингисхан (Тэмучин), Угедей, Мунке</td>
              <td>Хан / Великий хан</td>
              <td>Курултай 1206 г.; «Отрарская катастрофа» (1218) и завоевание Казахстана</td>
              <td>Закон «Яса», 3 крыла, 95 туменов, институт тарханов, система ямов</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t2);">2. Золотая Орда</strong></td>
              <td>Нач. XIII — сер. XV вв. (до 1480 г.)</td>
              <td>Улус Джучи: от Алтая до Дуная</td>
              <td>Сарай-Бату (Волга), Сарай-Берке (возле Астрахани)</td>
              <td>Бату, Берке, Менгу-Тимур, Ногай, Тохты, Узбек, Жанибек, Бердыбек, Тохтамыш, Едыге</td>
              <td>Хан (чингизиды); фактически правили беклярбеки / темники (Ногай, Мамай, Едыге)</td>
              <td>Западные походы Бату (1236–1242); расцвет при Узбеке (ислам 1312); разгром Тимуром (1395)</td>
              <td>Деление на 2 крыла (Орда-Ежен и Бату); «Великая замятня» (1359–1380)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t3);">3. Ак Орда</strong></td>
              <td>XIII — нач. XV вв. (~240 лет)</td>
              <td>Восточное крыло улуса Джучи (Вост. Дешт-и-Кыпчак)</td>
              <td>Сыгнак</td>
              <td>Орда-Ежен, Ерзен, Мубарак, Урус хан, Барак хан</td>
              <td>Хан (чингизиды)</td>
              <td>Отделение в сер. XIV в.; расцвет при Урус хане; гибель Барака в 1428 г.</td>
              <td>Население «узбеки» (гл. племя — кыпчаки); роль в формировании казахской народности</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t4);">4. Государство Эмира Тимура</strong></td>
              <td>1370–1500 гг. (Тимур: 1370–1405)</td>
              <td>Западная часть улуса Чагатая: Мавераннахр (Ср. Азия)</td>
              <td>Самарканд</td>
              <td>Эмир Тимур (Темирлан), затем Тимуриды (внук Улугбек)</td>
              <td>Эмир (не чингизид, род Барлас)</td>
              <td>Разгром Тохтамыша (1391, 1393, 1395); покорение Могулистана (1390-е); смерть в Отраре (1405)</td>
              <td>Титул Эмир; девиз «Расти ва русти» («Справедливость и сила»)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t5);">5. Могулистан</strong></td>
              <td>Сер. XIV — нач. XVI вв.</td>
              <td>Восточная часть улуса Чагатая: Юго-Вост. Казахстан, Кыргызстан, Вост. Туркестан</td>
              <td>Алмалык (в Илийской долине)</td>
              <td>Эмир Пуладчи (основатель), Тоглук-Тимур, Ильяс-Ходжа, Хизр-Ходжа, Мухаммед-хан, Уаис-хан, Есен-Буга, Жунус</td>
              <td>Хан (потомки Чагатая); второе лицо — улусбек (только из рода дулат)</td>
              <td>1348 г. — ислам гос. религия; Батпактинская битва (1365); приём Жанибека и Керея при Есен-Буге</td>
              <td>Племена Могулистана составили основу <strong>Старшего жуза</strong>; протяжённость 7–8 мес. пути</td>
            </tr>
            <tr>
              <td><strong style="color:var(--t6);">6. Ногайская Орда (Мангытский юрт)</strong></td>
              <td>Кон. XIV — XVI вв.</td>
              <td>Между реками Волга и Урал (Яик)</td>
              <td>Сарайчик (на р. Яик, основан в X в., разрушен в 1580 г.)</td>
              <td>Едыге (основатель, 1395–1410), Нур ад-Дин (1426–1440, первый самост.)</td>
              <td>Мурза (не чингизиды); Едыге в Золотой Орде — бекляр-беги</td>
              <td>Обособление при Нур ад-Дине; упадок в 1550-е (Казань 1552, Астрахань 1556) и распад на Большой и Малый Ногай</td>
              <td>Главный орган — Большой совет; Малый Ногай стал основой <strong>Младшего жуза</strong></td>
            </tr>
            <tr>
              <td><strong style="color:var(--t7);">7. Ханство Абулхаира</strong></td>
              <td>1428–1468 гг. (40 лет)</td>
              <td>От р. Яик (Урал) на западе до оз. Балхаш на северо-востоке</td>
              <td>Тура → Орда-Базар (1431) → Сыгнак (1446)</td>
              <td>Абулхаир хан; внук Мухаммед Шайбани (после 1468)</td>
              <td>Хан (династия Шайбани, чингизиды)</td>
              <td>Разгром от ойратов Уз-Темира (1456–1457) → откочёвка Жанибека и Керея (1458); смерть в походе (1468)</td>
              <td>Названия: Улус Шайбана, Узбекский улус, Кыпчакское ханство; основа <strong>Среднего жуза</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,

  d_four_links: () => window.DIAGRAMS.d_genealogy(),

  // === ТЕМА 5: МОГУЛИСТАН ===
  d5_chagatai_split: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">🔀 Распад Улуса Чагатая и реформы Кебек хана</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 270" width="820" height="270" role="img" aria-label="Распад Улуса Чагатая и реформы Кебек хана">
          <rect x="20" y="12" width="320" height="106" rx="10" fill="var(--surface-alt)" stroke="var(--t5)" stroke-width="2"/>
          <text x="180" y="34" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13.5">Реформы Кебек хана (в улусе Чагатая)</text>
          <text x="34" y="58" fill="var(--text)" font-size="12">• Введены серебряные монеты — кебеки</text>
          <text x="34" y="80" fill="var(--text)" font-size="12">• Внедрялась мусульманская культура</text>
          <text x="34" y="102" fill="var(--text)" font-size="12">• Проведена админ. реформа (отличная от монгольской)</text>

          <rect x="375" y="16" width="420" height="72" rx="10" fill="var(--t5)" />
          <text x="585" y="44" text-anchor="middle" fill="var(--on-primary)" font-weight="800" font-size="14">Улус Чагатая (Государство Чагатаидов)</text>
          <text x="585" y="66" text-anchor="middle" fill="var(--on-primary)" opacity="0.8" font-size="12">Ср. Азия, Юж. и Юго-Вост. Казахстан, Вост. Туркестан</text>

          <line x1="490" y1="88" x2="290" y2="152" stroke="var(--t4)" stroke-width="2.5"/>
          <line x1="680" y1="88" x2="640" y2="152" stroke="var(--t5)" stroke-width="2.5"/>
          <text x="585" y="132" text-anchor="middle" fill="var(--text-muted)" font-weight="700" font-size="12">Распад в середине XIV века</text>

          <rect x="60" y="152" width="340" height="96" rx="10" fill="var(--t4-soft)" stroke="var(--t4)" stroke-width="2"/>
          <text x="230" y="178" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="14">Западная часть: Мавераннахр (Ср. Азия)</text>
          <text x="230" y="202" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">→ Государство Эмира Тимура</text>
          <text x="230" y="224" text-anchor="middle" fill="var(--text-muted)" font-size="12">Столица — г. Самарканд</text>

          <rect x="430" y="152" width="370" height="96" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="615" y="178" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="14">Восточная часть</text>
          <text x="615" y="200" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">→ Могулистан (столица — Алмалык, Илийская долина)</text>
          <text x="615" y="222" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Юго-Вост. Казахстан, Кыргызстан, Вост. Туркестан · 7–8 мес. пути</text>
        </svg>
      </div>
    </div>
  `,

  d5_founding: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">👑 Основание Могулистана и привилегия рода дулат (1348 г.)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 205" width="820" height="205" role="img" aria-label="Эмир Пуладчи посадил на трон Тоглук-Тимура в 1348 г., привилегия улусбека для дулатов">
          <defs>
            <marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--t5)"/>
            </marker>
          </defs>
          <rect x="18" y="24" width="225" height="90" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="130" y="52" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="14">Эмир Пуладчи</text>
          <text x="130" y="74" text-anchor="middle" fill="var(--text)" font-size="12">Глава рода дулат</text>
          <text x="130" y="94" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Объединил племена</text>

          <path d="M243 69 L302 69" stroke="var(--t5)" stroke-width="3" marker-end="url(#arr5)"/>
          <text x="272" y="58" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="12">1348 г.</text>

          <rect x="305" y="24" width="245" height="90" rx="10" fill="var(--t5)"/>
          <text x="427" y="52" text-anchor="middle" fill="var(--on-primary)" font-weight="800" font-size="14">Хан Тоглук-Тимур</text>
          <text x="427" y="74" text-anchor="middle" fill="var(--on-primary)" opacity="0.8" font-size="12">Потомок Чагатая</text>
          <text x="427" y="94" text-anchor="middle" fill="var(--on-primary)" opacity="0.8" font-size="11.5">Первый хан Могулистана</text>

          <path d="M550 69 L602 69" stroke="var(--t5)" stroke-width="3" marker-end="url(#arr5)"/>
          <rect x="605" y="18" width="198" height="102" rx="10" fill="var(--surface-alt)" stroke="var(--t5)" stroke-width="2"/>
          <text x="704" y="42" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13">Привилегия дулатов</text>
          <text x="704" y="64" text-anchor="middle" fill="var(--text)" font-size="12">Улусбеками назначались</text>
          <text x="704" y="83" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12">ТОЛЬКО эмиры</text>
          <text x="704" y="102" text-anchor="middle" fill="var(--text)" font-size="12">из рода дулат</text>

          <rect x="18" y="135" width="785" height="54" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
          <text x="34" y="159" fill="var(--t5)" font-weight="800" font-size="12.5">Кто такой улусбек?</text>
          <text x="168" y="159" fill="var(--text)" font-size="12.5">Главный советник хана, второе лицо в государстве Могулистан.</text>
          <text x="34" y="179" fill="var(--text-muted)" font-size="11.5">Население «могулы», главное племя — дулаты (в источниках иногда «уйсуны», по власти — второе племя).</text>
        </svg>
      </div>
    </div>
  `,

  d5_rulers: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">📜 Правители Могулистана</div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Правитель / должность</th><th>Годы / возраст</th><th>Главные события по конспекту</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Тоглук-Тимур</strong></td><td>1348–1362/63 гг.</td><td>Первый хан; 1348 г. — ислам гос. религия (160 тыс. за 1 день); победа над Тимуром в 1360–1361 гг.; похоронен в Илийской долине (описал Бартольд).</td></tr>
            <tr><td><strong>Ильяс-Ходжа</strong></td><td>сын Тоглук-Тимура</td><td>1365 г. — Батпактинская («Грязевая») битва у Ташкента (10 тыс. погибших, поражение Тимура); осада Самарканда (снята из-за конской чумы); погиб в борьбе за власть.</td></tr>
            <tr><td><strong>Хизр-Ходжа</strong> (при улусбеках Шамс ад-Дине и Камар ад-Дине)</td><td>в 14 лет</td><td>Вместо него правили улусбеки; после их поражения от Тимура стал вассалом Эмира Тимура.</td></tr>
            <tr><td><strong>Мухаммед-хан</strong></td><td>—</td><td>Избавил Могулистан от власти тимуридов.</td></tr>
            <tr><td><strong>Уаис-хан</strong></td><td>ум. в 1428 г.</td><td>После смерти в 1428 г. началась междоусобица между его сыновьями.</td></tr>
            <tr><td><strong>Есен-Буга</strong> (сын Уаис-хана)</td><td>1433–1460 гг.</td><td>Принял откочевавшие из Ханства Абулхаира племена во главе с султанами Жанибеком и Кереем.</td></tr>
            <tr><td><strong>Жунус</strong></td><td>после 1460 г.</td><td>Последний хан единого Могулистана.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `,

  d5_timur_war: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">⚔️ Борьба Могулистана с Эмиром Тимуром</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 860 155" width="860" height="155" role="img" aria-label="Этапы борьбы Могулистана с Эмиром Тимуром">
          ${[
            { x: 12, title: '1360–1361 гг.', sub: 'Тоглук-Тимур побеждает Тимура → Тимур признаёт себя вассалом', c: 'var(--t5)' },
            { x: 184, title: '1365 г.', sub: 'Батпактинская битва: Ильяс-Ходжа победил у Ташкента (10 тыс.)', c: 'var(--t5)' },
            { x: 356, title: 'Самарканд', sub: 'Осада Самарканда Ильяс-Ходжой → снята из-за конской чумы', c: 'var(--warn)' },
            { x: 528, title: 'Хизр-Ходжа', sub: 'Поражение улусбеков Шамс и Камар ад-Динов → вассал Тимура', c: 'var(--bad)' },
            { x: 700, title: 'Мухаммед-хан', sub: 'Избавил Могулистан от власти тимуридов', c: 'var(--good)' }
          ].map((b, i) => `
            <rect x="${b.x}" y="18" width="152" height="118" rx="10" fill="var(--surface-alt)" stroke="${b.c}" stroke-width="2"/>
            <text x="${b.x + 76}" y="42" text-anchor="middle" fill="${b.c}" font-weight="800" font-size="12.5">${b.title}</text>
            <foreignObject x="${b.x + 8}" y="50" width="136" height="80">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:11.5px;line-height:1.35;color:var(--text);text-align:center;">${b.sub}</div>
            </foreignObject>
            ${i < 4 ? `<line x1="${b.x + 152}" y1="77" x2="${b.x + 172}" y2="77" stroke="var(--text-muted)" stroke-width="2"/>` : ''}
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d5_after_1428: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">🤝 Могулистан после 1428 г. (Уаис-хан → Есен-Буга → Жунус)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 155" width="800" height="155" role="img" aria-label="Наследники Уаис-хана после 1428 года">
          <rect x="20" y="34" width="180" height="82" rx="10" fill="var(--surface-alt)" stroke="var(--t5)" stroke-width="2"/>
          <text x="110" y="64" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13.5">Уаис-хан</text>
          <text x="110" y="86" text-anchor="middle" fill="var(--text-muted)" font-size="12">Умер в 1428 г. →</text>
          <text x="110" y="102" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">борьба сыновей</text>

          <line x1="200" y1="75" x2="255" y2="75" stroke="var(--t5)" stroke-width="2.5"/>

          <rect x="255" y="20" width="280" height="110" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="395" y="46" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="14">Есен-Буга (1433–1460 гг.)</text>
          <text x="395" y="72" text-anchor="middle" fill="var(--text)" font-size="12.5">Принял откочевавшие племена</text>
          <text x="395" y="92" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12.5">во главе с султанами</text>
          <text x="395" y="112" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="12.5">Жанибеком и Кереем (1458 г.)</text>

          <line x1="535" y1="75" x2="585" y2="75" stroke="var(--t5)" stroke-width="2.5"/>

          <rect x="585" y="34" width="195" height="82" rx="10" fill="var(--surface-alt)" stroke="var(--t5)" stroke-width="2"/>
          <text x="682" y="64" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="14">Жунус</text>
          <text x="682" y="86" text-anchor="middle" fill="var(--text)" font-size="12">Последний хан единого</text>
          <text x="682" y="104" text-anchor="middle" fill="var(--text)" font-size="12">Могулистана</text>
        </svg>
      </div>
    </div>
  `,

  d5_collapse: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">🧩 Распад Могулистана в начале XVI в. и образование Кашгарии</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 220" width="820" height="220" role="img" aria-label="Распад Могулистана на Жетысу, Иссык-Куль и Восточный Туркестан">
          <rect x="275" y="10" width="270" height="44" rx="10" fill="var(--t5)"/>
          <text x="410" y="37" text-anchor="middle" fill="var(--on-primary)" font-weight="800" font-size="13.5">Распад Могулистана (нач. XVI в.)</text>

          <line x1="330" y1="54" x2="135" y2="88" stroke="var(--t5)" stroke-width="2"/>
          <line x1="410" y1="54" x2="410" y2="88" stroke="var(--t5)" stroke-width="2"/>
          <line x1="490" y1="54" x2="685" y2="88" stroke="var(--t5)" stroke-width="2"/>

          <rect x="20" y="88" width="230" height="72" rx="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
          <text x="135" y="114" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="13">1. Жетысу</text>
          <text x="135" y="138" text-anchor="middle" fill="var(--text)" font-size="12">→ Казахское ханство</text>

          <rect x="285" y="88" width="250" height="72" rx="10" fill="var(--surface-alt)" stroke="var(--t5)" stroke-width="2"/>
          <text x="410" y="114" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13">2. Иссык-Кульский регион</text>
          <text x="410" y="138" text-anchor="middle" fill="var(--text)" font-size="12">→ енисейские кыргызы</text>

          <rect x="565" y="88" width="240" height="72" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>
          <text x="685" y="112" text-anchor="middle" fill="var(--warn)" font-weight="800" font-size="13">3. Восточный Туркестан</text>
          <text x="685" y="132" text-anchor="middle" fill="var(--text)" font-size="11.5">Кашгария (чагатиды, нач. XVI в.)</text>
          <text x="685" y="149" text-anchor="middle" fill="var(--text-muted)" font-size="11">→ в XVII в. захватили джунгары</text>

          <rect x="110" y="175" width="600" height="36" rx="8" fill="var(--t5-soft)" stroke="var(--t5)"/>
          <text x="410" y="198" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13">Итог: племена Могулистана составили основу Старшего жуза</text>
        </svg>
      </div>
    </div>
  `,

  d5_timeline: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">⏳ Мини-лента дат Могулистана</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 920 130" width="920" height="130" role="img" aria-label="Даты Могулистана от середины XIV в. до XVII в.">
          <line x1="40" y1="58" x2="880" y2="58" stroke="var(--t5)" stroke-width="4" stroke-linecap="round"/>
          ${[
            { x: 52, y: 'Сер. XIV в.', t: 'Распад улуса' },
            { x: 162, y: '1348', t: 'Тоглук-Тимур / ислам' },
            { x: 280, y: '1360–1361', t: 'Тимур — вассал' },
            { x: 398, y: '1365', t: 'Батпактинская' },
            { x: 512, y: '1428', t: 'Смерть Уаис-хана' },
            { x: 632, y: '1433–1460', t: 'Есен-Буга' },
            { x: 752, y: 'Нач. XVI в.', t: 'Распад / Кашгария' },
            { x: 865, y: 'XVII в.', t: 'Джунгары' }
          ].map((n, i) => `
            <circle cx="${n.x}" cy="58" r="9" fill="var(--t5)" stroke="var(--surface)" stroke-width="2.5"/>
            <text x="${n.x}" y="${i % 2 === 0 ? 30 : 92}" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="12">${n.y}</text>
            <text x="${n.x}" y="${i % 2 === 0 ? 105 : 116}" text-anchor="middle" fill="var(--text)" font-size="11">${n.t}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d5_map: () => `
    <div class="diagram-card topic-5">
      <div class="diagram-title">🗺️ Схематичная карта Могулистана (схема, без масштаба)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 280" width="820" height="280" role="img" aria-label="Схематичная карта Могулистана: Мавераннахр, Ташкент, Самарканд, Жетысу, Алмалык, Иссык-Куль, Восточный Туркестан">
          <rect x="10" y="10" width="800" height="260" rx="12" fill="var(--surface-alt)"/>
          <ellipse cx="185" cy="175" rx="150" ry="78" fill="var(--t4-soft)" stroke="var(--t4)" stroke-dasharray="5,4" stroke-width="2"/>
          <text x="185" y="128" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="12.5">Мавераннахр (Зап. часть)</text>
          <text x="185" y="146" text-anchor="middle" fill="var(--text-muted)" font-size="11">Государство Эмира Тимура</text>

          <ellipse cx="560" cy="135" rx="225" ry="102" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2.5"/>
          <text x="560" y="54" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="14">МОГУЛИСТАН (7–8 месяцев пути)</text>

          <circle cx="150" cy="205" r="7" fill="var(--t4)"/><text x="150" y="224" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12">Самарканд (осада Ильяс-Ходжи)</text>
          <circle cx="270" cy="168" r="7" fill="var(--bad)"/><text x="270" y="187" text-anchor="middle" fill="var(--bad)" font-weight="700" font-size="11.5">Ташкент (Батпактинская битва, 1365)</text>

          <circle cx="485" cy="96" r="8" fill="var(--t5)"/><text x="485" y="82" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13">★ Алмалык (столица, Илийская долина)</text>
          <text x="430" y="126" fill="var(--good)" font-weight="700" font-size="12">Жетысу → в Казахское ханство (нач. XVI в.)</text>
          <ellipse cx="485" cy="158" rx="44" ry="13" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="1.5"/>
          <text x="485" y="185" text-anchor="middle" fill="var(--text)" font-size="11.5">Иссык-Кульский регион → кыргызы</text>

          <rect x="595" y="150" width="168" height="58" rx="8" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.5"/>
          <text x="679" y="172" text-anchor="middle" fill="var(--warn)" font-weight="800" font-size="12">Восточный Туркестан</text>
          <text x="679" y="190" text-anchor="middle" fill="var(--text)" font-size="11">Кашгария (XVI в.) · джунгары (XVII в.)</text>
          <text x="795" y="258" text-anchor="end" fill="var(--text-muted)" font-size="11">схема</text>
        </svg>
      </div>
    </div>
  `,

  // === ТЕМА 6: НОГАЙСКАЯ ОРДА ===
  d6_names: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">🏷️ Два названия Ногайской Орды (между Волгой и Уралом/Яиком)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 185" width="800" height="185" role="img" aria-label="Происхождение названий Ногайская Орда и Мангытский юрт">
          <rect x="200" y="10" width="400" height="44" rx="10" fill="var(--t6)"/>
          <text x="400" y="37" text-anchor="middle" fill="var(--on-primary)" font-weight="800" font-size="13.5">Распад Золотой Орды и ослабление Ак Орды</text>

          <line x1="310" y1="54" x2="200" y2="85" stroke="var(--t6)" stroke-width="2.5"/>
          <line x1="490" y1="54" x2="600" y2="85" stroke="var(--t6)" stroke-width="2.5"/>

          <rect x="25" y="85" width="350" height="86" rx="10" fill="var(--t6-soft)" stroke="var(--t6)" stroke-width="2"/>
          <text x="200" y="110" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="14">1. «Ногайская Орда»</text>
          <text x="200" y="132" text-anchor="middle" fill="var(--text)" font-size="12">От имени Ногая — темника и военачальника</text>
          <text x="200" y="150" text-anchor="middle" fill="var(--text)" font-size="12">хана Бату (военачальник 5 ханов Золотой Орды)</text>

          <rect x="425" y="85" width="350" height="86" rx="10" fill="var(--surface-alt)" stroke="var(--t6)" stroke-width="2"/>
          <text x="600" y="110" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="14">2. «Мангытский юрт»</text>
          <text x="600" y="132" text-anchor="middle" fill="var(--text)" font-size="12">Главное и самое многочисленное племя — мангыты</text>
          <text x="600" y="150" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">(тюркизированные монгольские племена)</text>
        </svg>
      </div>
    </div>
  `,

  d6_timeline: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">⏳ Лента событий Ногайской Орды (1395–1580)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 880 130" width="880" height="130" role="img" aria-label="Даты Ногайской Орды 1395, 1398, 1410, 1426–1440, 1552 и 1556, середина XVI в., 1580">
          <line x1="40" y1="58" x2="840" y2="58" stroke="var(--t6)" stroke-width="4" stroke-linecap="round"/>
          ${[
            { x: 56, y: '1395', t: 'Тимур поставил Едыге' },
            { x: 180, y: '1398', t: 'Победа над Тохтамышем' },
            { x: 304, y: '1410', t: 'Смерть Едыге' },
            { x: 432, y: '1426–1440', t: 'Нур ад-Дин' },
            { x: 565, y: '1552 и 1556', t: 'Казань и Астрахань' },
            { x: 695, y: 'Сер. XVI в.', t: 'Распад на 2 части' },
            { x: 825, y: '1580', t: 'Разрушен Сарайчик' }
          ].map((n, i) => `
            <circle cx="${n.x}" cy="58" r="9" fill="var(--t6)" stroke="var(--surface)" stroke-width="2.5"/>
            <text x="${n.x}" y="${i % 2 === 0 ? 30 : 92}" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="12">${n.y}</text>
            <text x="${n.x}" y="${i % 2 === 0 ? 105 : 116}" text-anchor="middle" fill="var(--text)" font-size="11">${n.t}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d6_titles: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">🎖️ Титулы в Ногайской Орде и Золотой Орде</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 180" width="820" height="180" role="img" aria-label="Сравнение титулов хан, бекляр-беги, эмир и мурза">
          ${[
            { x: 15, title: 'Хан', who: 'Только чингизиды', note: 'Правители Ногайской Орды НЕ были чингизидами → титул хана носить не могли', c: 'var(--t2)' },
            { x: 215, title: 'Бекляр-беги', who: '«Великий эмир»', note: 'Титул Едыге в Золотой Орде (правил 15 лет с 1395 г.)', c: 'var(--t6)' },
            { x: 415, title: 'Мурза', who: 'Глава рода (Ногайская Орда)', note: 'Титул правителей Ногайской Орды (глава Большого совета)', c: 'var(--t6)' },
            { x: 615, title: 'Эмир', who: 'Глава рода (другие гос-ва)', note: 'Во всех остальных государствах глава рода — эмир (напр. Тимур, Пуладчи)', c: 'var(--t4)' }
          ].map((b) => `
            <rect x="${b.x}" y="14" width="188" height="148" rx="10" fill="var(--surface-alt)" stroke="${b.c}" stroke-width="2"/>
            <text x="${b.x + 94}" y="40" text-anchor="middle" fill="${b.c}" font-weight="800" font-size="14">${b.title}</text>
            <text x="${b.x + 94}" y="60" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="11.5">${b.who}</text>
            <foreignObject x="${b.x + 10}" y="70" width="168" height="86">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:11.5px;line-height:1.38;color:var(--text-muted);text-align:center;">${b.note}</div>
            </foreignObject>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d6_saraychik: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">🏛️ Столица Ногайской Орды — город Сарайчик</div>
      <div class="stats-grid" style="margin-top:8px;">
        <div class="stat-tile"><div class="stat-label">Расположение</div><div style="font-weight:700;margin-top:4px;">На реке Яик (рядом с Атырау)</div></div>
        <div class="stat-tile"><div class="stat-label">Основание</div><div class="stat-value">X век</div></div>
        <div class="stat-tile"><div class="stat-label">XIII–XIV века</div><div class="stat-value">100 тыс.</div><div class="stat-label">жителей</div></div>
        <div class="stat-tile"><div class="stat-label">Усыпальница ханов</div><div style="font-weight:700;margin-top:4px;">Ханы Золотой и Ногайской Орды, казахский хан Касым</div></div>
        <div class="stat-tile"><div class="stat-label">Разрушение</div><div class="stat-value" style="color:var(--bad);">1580 г.</div><div class="stat-label">донскими и волжскими казаками</div></div>
      </div>
    </div>
  `,

  d6_council: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">⚖️ Управление в Ногайской Орде</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 760 130" width="760" height="130" role="img" aria-label="Большой совет во главе с мурзой">
          <rect x="30" y="25" width="210" height="78" rx="10" fill="var(--t6)"/>
          <text x="135" y="58" text-anchor="middle" fill="var(--on-primary)" font-weight="800" font-size="14">Мурза</text>
          <text x="135" y="80" text-anchor="middle" fill="var(--on-primary)" opacity="0.8" font-size="12">Правитель Орды (глава)</text>

          <line x1="240" y1="64" x2="310" y2="64" stroke="var(--t6)" stroke-width="3"/>

          <rect x="310" y="20" width="420" height="88" rx="10" fill="var(--t6-soft)" stroke="var(--t6)" stroke-width="2"/>
          <text x="520" y="48" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="14">Большой совет (главный орган власти)</text>
          <text x="520" y="72" text-anchor="middle" fill="var(--text)" font-size="12.5">Решал вопросы перекочёвки, войны и мира и т. д.</text>
          <text x="520" y="92" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Первый самостоятельный правитель — Нур ад-Дин (1426–1440 гг.)</text>
        </svg>
      </div>
    </div>
  `,

  d6_split: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">🔀 Упадок и распад Ногайской Орды (XVI век)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 235" width="820" height="235" role="img" aria-label="Распад Ногайской Орды на Большой Ногай и Малый Ногай">
          <rect x="130" y="10" width="560" height="50" rx="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>
          <text x="410" y="32" text-anchor="middle" fill="var(--bad)" font-weight="800" font-size="13">Причина упадка (нач. XVI в. / 1550-е гг.): присоединение к России</text>
          <text x="410" y="50" text-anchor="middle" fill="var(--text)" font-size="12">Казанского ханства (1552 г.) и Астраханского ханства (1556 г.) ⇒ распад в середине XVI в.</text>

          <line x1="300" y1="60" x2="210" y2="95" stroke="var(--t6)" stroke-width="2.5"/>
          <line x1="520" y1="60" x2="610" y2="95" stroke="var(--t6)" stroke-width="2.5"/>

          <rect x="25" y="95" width="365" height="86" rx="10" fill="var(--surface-alt)" stroke="var(--t6)" stroke-width="2"/>
          <text x="207" y="120" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="14">1. Большой Ногай</text>
          <text x="207" y="142" text-anchor="middle" fill="var(--text)" font-size="12">Хотели к России → хан Хакназар вытеснил к р. Дон</text>
          <text x="207" y="162" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">Зависимость от Крымского ханства и Турецкого султана</text>

          <rect x="430" y="95" width="365" height="86" rx="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
          <text x="612" y="120" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="14">2. Малый Ногай</text>
          <text x="612" y="142" text-anchor="middle" fill="var(--text)" font-size="12">Вошли в Казахское ханство при хане Хакназаре</text>
          <text x="612" y="162" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="12">Составили основу Младшего жуза</text>

          <rect x="90" y="194" width="640" height="32" rx="8" fill="var(--t6-soft)" stroke="var(--t6)"/>
          <text x="410" y="215" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="12.5">Геополитическое последствие: появилась прямая общая граница Казахского ханства и России</text>
        </svg>
      </div>
    </div>
  `,

  d6_map: () => `
    <div class="diagram-card topic-6">
      <div class="diagram-title">🗺️ Схематичная карта Ногайской Орды (схема, без масштаба)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 265" width="820" height="265" role="img" aria-label="Схематичная карта Ногайской Орды между Волгой и Яиком">
          <rect x="10" y="10" width="800" height="245" rx="12" fill="var(--surface-alt)"/>
          <path d="M100 220 C115 150, 120 90, 110 25" stroke="var(--t3)" stroke-width="3" fill="none"/>
          <text x="122" y="130" fill="var(--t3)" font-weight="700" font-size="12">р. Дон (Большой Ногай)</text>

          <path d="M270 25 C280 95, 290 155, 275 225" stroke="var(--t3)" stroke-width="3.5" fill="none"/>
          <text x="290" y="110" fill="var(--t3)" font-weight="700" font-size="12">р. Волга</text>

          <path d="M510 30 C495 100, 505 160, 485 225" stroke="var(--t3)" stroke-width="3.5" fill="none"/>
          <text x="520" y="110" fill="var(--t3)" font-weight="700" font-size="12">р. Урал (Яик)</text>

          <ellipse cx="390" cy="135" rx="95" ry="62" fill="var(--t6-soft)" stroke="var(--t6)" stroke-width="2.5"/>
          <text x="390" y="130" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="13.5">Ногайская Орда</text>
          <text x="390" y="148" text-anchor="middle" fill="var(--text)" font-size="11.5">(Мангытский юрт)</text>

          <circle cx="282" cy="48" r="6" fill="var(--bad)"/><text x="294" y="52" fill="var(--text)" font-size="11.5">Казань (1552 → Россия)</text>
          <circle cx="277" cy="200" r="6" fill="var(--bad)"/><text x="290" y="204" fill="var(--text)" font-size="11.5">Астрахань (1556 → Россия)</text>
          <circle cx="490" cy="204" r="7" fill="var(--t6)"/><text x="504" y="208" fill="var(--t6)" font-weight="800" font-size="12">★ Сарайчик (рядом с Атырау)</text>
          <text x="640" y="140" text-anchor="middle" fill="var(--good)" font-weight="700" font-size="12.5">Казахское ханство (Малый Ногай)</text>
          <text x="795" y="242" text-anchor="end" fill="var(--text-muted)" font-size="11">схема</text>
        </svg>
      </div>
    </div>
  `,

  // === ТЕМА 7: ХАНСТВО АБУЛХАИРА ===
  d7_names: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">🏷️ Три названия государства и состав населения (Рузбихан Исфахани)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 195" width="820" height="195" role="img" aria-label="Названия Ханства Абулхаира и состав населения по Рузбихану Исфахани">
          <rect x="20" y="16" width="375" height="162" rx="10" fill="var(--t7-soft)" stroke="var(--t7)" stroke-width="2"/>
          <text x="207" y="42" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="13.5">Три других названия Ханства Абулхаира</text>
          <text x="38" y="72" fill="var(--text)" font-size="12.5">1. <tspan font-weight="700">Улус Шайбана</tspan> — по основателю династии</text>
          <text x="38" y="102" fill="var(--text)" font-size="12.5">2. <tspan font-weight="700">Узбекский улус</tspan> — жителей называли узбеками</text>
          <text x="38" y="132" fill="var(--text)" font-size="12.5">3. <tspan font-weight="700">Кыпчакское ханство</tspan> — гл. племя кыпчаки</text>
          <text x="38" y="162" fill="var(--text-muted)" font-size="11.5">Границы: на западе — р. Яик, на с.-в. — оз. Балхаш</text>

          <rect x="420" y="16" width="380" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--t7)" stroke-width="2"/>
          <text x="610" y="42" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="13.5">Состав «узбеков» по Рузбихану Исфахани</text>
          <text x="438" y="74" fill="var(--text)" font-size="12.5">1. <tspan font-weight="700">Шайбаниды</tspan></text>
          <text x="438" y="104" fill="var(--text)" font-size="12.5">2. <tspan font-weight="700">Казахи</tspan> (самые сильные и многочисленные)</text>
          <text x="438" y="134" fill="var(--text)" font-size="12.5">3. <tspan font-weight="700">Каракалпаки</tspan></text>
          <text x="438" y="162" fill="var(--text-muted)" font-size="11.5">В источниках встречалось название «узбек-казахи»</text>
        </svg>
      </div>
    </div>
  `,

  d7_profile: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">🪪 Личность и приход к власти хана Абулхаира</div>
      <div class="stats-grid" style="margin-top:8px;">
        <div class="stat-tile"><div class="stat-label">Воспитание</div><div style="font-weight:700;margin-top:4px;">Воспитывался у хана Жумадыка</div></div>
        <div class="stat-tile"><div class="stat-label">16 лет</div><div style="font-weight:700;margin-top:4px;">Попал в плен к мангытам → отпустили с почестями</div></div>
        <div class="stat-tile"><div class="stat-label">17 лет (1428 г.)</div><div class="stat-value" style="color:var(--t7);">Хан</div><div class="stat-label">избран после распада Ак Орды</div></div>
        <div class="stat-tile"><div class="stat-label">Избрание (✍️ пометка)</div><div style="font-weight:700;margin-top:4px;">Около 20 родов (в рукописной пометке — также 92 рода)</div></div>
      </div>
    </div>
  `,

  d7_capitals: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">📍 Где была ставка (переносы столицы Абулхаира)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 800 130" width="800" height="130" role="img" aria-label="Перенос ставки Абулхаира: Тура, Орда-Базар 1431, Сыгнак 1446">
          <rect x="25" y="25" width="210" height="78" rx="10" fill="var(--surface-alt)" stroke="var(--t7)" stroke-width="2"/>
          <text x="130" y="55" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="15">1. г. Тура</text>
          <text x="130" y="78" text-anchor="middle" fill="var(--text-muted)" font-size="12">Первоначальная ставка</text>

          <line x1="235" y1="64" x2="295" y2="64" stroke="var(--t7)" stroke-width="3"/>

          <rect x="295" y="25" width="225" height="78" rx="10" fill="var(--t7-soft)" stroke="var(--t7)" stroke-width="2"/>
          <text x="407" y="55" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="15">2. г. Орда-Базар</text>
          <text x="407" y="78" text-anchor="middle" fill="var(--text)" font-size="12">1431 г. (разгром Тока-Тимуридов)</text>

          <line x1="520" y1="64" x2="575" y2="64" stroke="var(--t7)" stroke-width="3"/>

          <rect x="575" y="25" width="205" height="78" rx="10" fill="var(--t7)"/>
          <text x="677" y="55" text-anchor="middle" fill="var(--on-primary)" font-weight="800" font-size="15">3. г. Сыгнак</text>
          <text x="677" y="78" text-anchor="middle" fill="var(--on-primary)" opacity="0.8" font-size="12">1446 г. (захват Присырдарьи)</text>
        </svg>
      </div>
    </div>
  `,

  d7_wars: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">⚔️ Внутренняя политика: борьба Абулхаира с джучидами</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 840 150" width="840" height="150" role="img" aria-label="Войны Абулхаира с джучидами">
          ${[
            { x: 12, t: '1431 г.', d: 'Низовья Сырдарьи: разгромил потомков Тока-Тимура → ставка в Орда-Базар' },
            { x: 222, t: '40-е гг. XV в.', d: 'Присоединил северо-запад Прибалхашья' },
            { x: 432, t: '1446 г.', d: 'Разгромил Мустафа-хана, захватил Присырдарью → ставка в Сыгнак' },
            { x: 642, t: 'Султаны Жанибек и Керей', d: 'Потомки Урус-хана (от Сырдарьи до Каратау) — самая трудная борьба' }
          ].map((b) => `
            <rect x="${b.x}" y="14" width="188" height="120" rx="10" fill="var(--surface-alt)" stroke="var(--t7)" stroke-width="2"/>
            <text x="${b.x + 94}" y="38" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="12.5">${b.t}</text>
            <foreignObject x="${b.x + 10}" y="46" width="168" height="84">
              <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:11.5px;line-height:1.38;color:var(--text);text-align:center;">${b.d}</div>
            </foreignObject>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d7_crisis: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">📉 Внешняя политика, кризис и откочёвка 1458 г.</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 190" width="820" height="190" role="img" aria-label="Поражение от ойратов 1456–1457 и откочёвка Жанибека и Керея в 1458 г.">
          <rect x="18" y="18" width="185" height="90" rx="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
          <text x="110" y="45" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="13.5">1446 г.</text>
          <text x="110" y="68" text-anchor="middle" fill="var(--text)" font-size="12">Поражение тимуридам</text>
          <text x="110" y="88" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">(от Абулхаира)</text>

          <line x1="203" y1="63" x2="245" y2="63" stroke="var(--bad)" stroke-width="2.5"/>

          <rect x="245" y="18" width="275" height="90" rx="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>
          <text x="382" y="45" text-anchor="middle" fill="var(--bad)" font-weight="800" font-size="13.5">1456–1457 гг.</text>
          <text x="382" y="68" text-anchor="middle" fill="var(--text)" font-size="12">Тяжёлое поражение от ойратов</text>
          <text x="382" y="88" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12">(Уз-Темир) под Сыгнаком</text>

          <line x1="520" y1="63" x2="560" y2="63" stroke="var(--t7)" stroke-width="2.5"/>

          <rect x="560" y="18" width="242" height="90" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="681" y="45" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13.5">1458 г.</text>
          <text x="681" y="68" text-anchor="middle" fill="var(--text)" font-size="12">Откочёвка Жанибека и Керея</text>
          <text x="681" y="88" text-anchor="middle" fill="var(--text)" font-size="12">в Могулистан (к Есен-Буге)</text>

          <rect x="18" y="126" width="784" height="48" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-dasharray="4,3"/>
          <text x="410" y="147" text-anchor="middle" fill="var(--warn)" font-weight="800" font-size="12">✍️ Пометка из конспекта (непосредственный повод к откочёвке):</text>
          <text x="410" y="165" text-anchor="middle" fill="var(--text)" font-size="12">Убийство бия аргынов Акжола батыром Кобланды по приказу Абулхаира (отказ выдать Кобланды на суд биев)</text>
        </svg>
      </div>
    </div>
  `,

  d7_after_1468: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">🔄 Судьба наследников после 1468 г. и итог</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 185" width="820" height="185" role="img" aria-label="Смерть Абулхаира в 1468 г., Мухаммед Шайбани в Мавераннахре и основа Среднего жуза">
          <rect x="20" y="18" width="220" height="82" rx="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>
          <text x="130" y="46" text-anchor="middle" fill="var(--bad)" font-weight="800" font-size="14">1468 г.</text>
          <text x="130" y="68" text-anchor="middle" fill="var(--text)" font-size="12">Смерть Абулхаира в походе</text>
          <text x="130" y="86" text-anchor="middle" fill="var(--text)" font-size="12">на Могулистан → распад</text>

          <line x1="240" y1="45" x2="310" y2="35" stroke="var(--good)" stroke-width="2.5"/>
          <line x1="240" y1="75" x2="310" y2="105" stroke="var(--t7)" stroke-width="2.5"/>

          <rect x="310" y="10" width="490" height="58" rx="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
          <text x="555" y="34" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="13">Жанибек и Керей (первые казахские ханы)</text>
          <text x="555" y="54" text-anchor="middle" fill="var(--text)" font-size="12">Вернулись в Восточный Дешт-и-Кыпчак, победили Мухаммеда Шайбани и закрепили Казахское ханство</text>

          <rect x="310" y="80" width="490" height="60" rx="10" fill="var(--t7-soft)" stroke="var(--t7)" stroke-width="2"/>
          <text x="555" y="104" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="13">Мухаммед Шайбани (внук) → Мавераннахр (Средняя Азия)</text>
          <text x="555" y="124" text-anchor="middle" fill="var(--text)" font-size="12">Отобрали власть у тимуридов; династия Шайбанидов правила с 1500 по 1598 гг.</text>

          <rect x="110" y="148" width="600" height="30" rx="8" fill="var(--t7-soft)" stroke="var(--t7)"/>
          <text x="410" y="168" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="12.5">Итог: племена бывшего Ханства Абулхаира составили основу Среднего жуза</text>
        </svg>
      </div>
    </div>
  `,

  d7_timeline: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">⏳ Мини-лента дат Ханства Абулхаира (1428–1598)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 920 130" width="920" height="130" role="img" aria-label="Даты 1428, 1431, 40-е гг. XV в., 1446, 1456–1457, 1458, 1468, 1500–1598">
          <line x1="40" y1="58" x2="880" y2="58" stroke="var(--t7)" stroke-width="4" stroke-linecap="round"/>
          ${[
            { x: 52, y: '1428', t: 'Хан в 17 лет' },
            { x: 168, y: '1431', t: 'Орда-Базар' },
            { x: 285, y: '40-е гг. XV в.', t: 'Прибалхашье' },
            { x: 405, y: '1446', t: 'Сыгнак / тимуриды' },
            { x: 528, y: '1456–1457', t: 'Ойраты (Уз-Темир)' },
            { x: 645, y: '1458', t: 'Жанибек и Керей' },
            { x: 755, y: '1468', t: 'Смерть / распад' },
            { x: 868, y: '1500–1598', t: 'Шайбаниды' }
          ].map((n, i) => `
            <circle cx="${n.x}" cy="58" r="9" fill="var(--t7)" stroke="var(--surface)" stroke-width="2.5"/>
            <text x="${n.x}" y="${i % 2 === 0 ? 30 : 92}" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="12">${n.y}</text>
            <text x="${n.x}" y="${i % 2 === 0 ? 105 : 116}" text-anchor="middle" fill="var(--text)" font-size="11">${n.t}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `,

  d7_map: () => `
    <div class="diagram-card topic-7">
      <div class="diagram-title">🗺️ Схематичная карта Ханства Абулхаира (схема, без масштаба)</div>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 265" width="820" height="265" role="img" aria-label="Схематичная карта Ханства Абулхаира от Яика до Балхаша">
          <rect x="10" y="10" width="800" height="245" rx="12" fill="var(--surface-alt)"/>
          <path d="M90 35 C75 110, 85 160, 70 225" stroke="var(--t3)" stroke-width="3.5" fill="none"/>
          <text x="98" y="210" fill="var(--t3)" font-weight="700" font-size="12">р. Яик (запад. граница)</text>

          <ellipse cx="420" cy="120" rx="285" ry="86" fill="var(--t7-soft)" stroke="var(--t7)" stroke-width="2.5"/>
          <text x="420" y="54" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="14">Ханство Абулхаира (1428–1468)</text>

          <circle cx="240" cy="72" r="6" fill="var(--t7)"/><text x="240" y="92" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12">1. Тура</text>
          <circle cx="380" cy="95" r="6" fill="var(--t7)"/><text x="380" y="114" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="12">2. Орда-Базар (1431)</text>
          <circle cx="445" cy="168" r="8" fill="var(--t7)"/><text x="445" y="190" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="12.5">3. ★ Сыгнак (1446, поражение 1456–1457)</text>

          <ellipse cx="645" cy="108" rx="52" ry="16" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="1.5"/>
          <text x="645" y="138" text-anchor="middle" fill="var(--t3)" font-weight="700" font-size="11.5">оз. Балхаш (с.-в. граница)</text>

          <path d="M510 155 Q585 145 645 168" stroke="var(--t5)" stroke-width="2.5" stroke-dasharray="5,3" fill="none"/>
          <text x="685" y="182" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="12">→ Могулистан (1458)</text>

          <text x="240" y="230" text-anchor="middle" fill="var(--t4)" font-weight="700" font-size="12">↓ Мавераннахр (Шайбаниды 1500–1598)</text>
          <text x="795" y="242" text-anchor="end" fill="var(--text-muted)" font-size="11">схема</text>
        </svg>
      </div>
    </div>
  `,

  // === ОБЩИЙ РАЗДЕЛ «КАК ВСЁ СВЯЗАНО» ===
  d_genealogy: () => `
    <div class="card">
      <h2>🌳 Родословная государств: от Монгольской империи к Казахскому ханству (все 7 тем)</h2>
      <div class="diagram-scroll">
        <svg viewBox="0 0 880 340" width="880" height="340" role="img" aria-label="Единая схема преемственности всех 7 тем до Казахского ханства и жузов">
          <rect x="290" y="10" width="300" height="44" rx="10" fill="var(--t1)"/>
          <text x="440" y="37" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">1. Монгольская империя (1206–1269)</text>

          <line x1="370" y1="54" x2="230" y2="86" stroke="var(--t1)" stroke-width="2.5"/>
          <line x1="510" y1="54" x2="650" y2="86" stroke="var(--t1)" stroke-width="2.5"/>

          <rect x="70" y="86" width="320" height="38" rx="8" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="2"/>
          <text x="230" y="110" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">Улус Джучи (Вост. Дешт-и-Кыпчак → Дунай)</text>

          <rect x="490" y="86" width="320" height="38" rx="8" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="2"/>
          <text x="650" y="110" text-anchor="middle" fill="var(--text)" font-weight="700" font-size="13">Улус Чагатая (распад в сер. XIV в.)</text>

          <line x1="160" y1="124" x2="115" y2="160" stroke="var(--t2)" stroke-width="2"/>
          <line x1="295" y1="124" x2="345" y2="160" stroke="var(--t3)" stroke-width="2"/>
          <line x1="585" y1="124" x2="555" y2="160" stroke="var(--t4)" stroke-width="2"/>
          <line x1="715" y1="124" x2="765" y2="160" stroke="var(--t5)" stroke-width="2"/>

          <rect x="20" y="160" width="190" height="54" rx="10" fill="var(--t2-soft)" stroke="var(--t2)" stroke-width="2"/>
          <text x="115" y="184" text-anchor="middle" fill="var(--t2)" font-weight="800" font-size="13">2. Золотая Орда</text>
          <text x="115" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11">Правое крыло (Бату)</text>

          <rect x="235" y="160" width="215" height="54" rx="10" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="2"/>
          <text x="342" y="184" text-anchor="middle" fill="var(--t3)" font-weight="800" font-size="13">3. Ак Орда</text>
          <text x="342" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11">Левое крыло (Орда-Ежен) → до 1428</text>

          <rect x="470" y="160" width="175" height="54" rx="10" fill="var(--t4-soft)" stroke="var(--t4)" stroke-width="2"/>
          <text x="557" y="184" text-anchor="middle" fill="var(--t4)" font-weight="800" font-size="12.5">4. Гос-во Эмира Тимура</text>
          <text x="557" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11">Запад (1370–1500)</text>

          <rect x="665" y="160" width="195" height="54" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="762" y="184" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13">5. Могулистан</text>
          <text x="762" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11">Восток (1348 — нач. XVI в.)</text>

          <line x1="115" y1="214" x2="145" y2="250" stroke="var(--t6)" stroke-width="2"/>
          <line x1="305" y1="214" x2="185" y2="250" stroke="var(--t6)" stroke-width="2" stroke-dasharray="4,2"/>
          <line x1="365" y1="214" x2="430" y2="250" stroke="var(--t7)" stroke-width="2.5"/>

          <rect x="35" y="250" width="235" height="58" rx="10" fill="var(--t6-soft)" stroke="var(--t6)" stroke-width="2"/>
          <text x="152" y="274" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="13">6. Ногайская Орда</text>
          <text x="152" y="294" text-anchor="middle" fill="var(--text-muted)" font-size="11">Едыге, Нур ад-Дин → Младший жуз</text>

          <rect x="300" y="250" width="265" height="58" rx="10" fill="var(--t7-soft)" stroke="var(--t7)" stroke-width="2"/>
          <text x="432" y="274" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="13">7. Ханство Абулхаира (1428–1468)</text>
          <text x="432" y="294" text-anchor="middle" fill="var(--text-muted)" font-size="11">Шайбаниды → Средний жуз</text>

          <rect x="595" y="250" width="265" height="58" rx="10" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2.5"/>
          <text x="727" y="274" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="13.5">Казахское ханство</text>
          <text x="727" y="294" text-anchor="middle" fill="var(--text)" font-size="11">Жанибек и Керей (из 5, 6, 7 → три жуза)</text>

          <line x1="762" y1="214" x2="740" y2="250" stroke="var(--good)" stroke-width="2"/>
          <line x1="565" y1="279" x2="595" y2="279" stroke="var(--good)" stroke-width="2"/>
        </svg>
      </div>
    </div>
  `,

  d_zhuzes: () => `
    <div class="card">
      <h2>🧭 Откуда три казахских жуза</h2>
      <div class="diagram-scroll">
        <svg viewBox="0 0 820 225" width="820" height="225" role="img" aria-label="Происхождение Старшего, Среднего и Младшего жузов из Могулистана, Ханства Абулхаира и Малого Ногая">
          <rect x="20" y="16" width="245" height="92" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="142" y="42" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="14">Могулистан (нач. XVI в.)</text>
          <text x="142" y="64" text-anchor="middle" fill="var(--text)" font-size="12">Жетысу вошло в Казахское ханство</text>
          <text x="142" y="88" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13">→ Старший жуз</text>

          <rect x="287" y="16" width="245" height="92" rx="10" fill="var(--t7-soft)" stroke="var(--t7)" stroke-width="2"/>
          <text x="410" y="42" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="14">Ханство Абулхаира</text>
          <text x="410" y="64" text-anchor="middle" fill="var(--text)" font-size="12">Племена бывшего ханства (после 1468)</text>
          <text x="410" y="88" text-anchor="middle" fill="var(--t7)" font-weight="800" font-size="13">→ Средний жуз</text>

          <rect x="555" y="16" width="245" height="92" rx="10" fill="var(--t6-soft)" stroke="var(--t6)" stroke-width="2"/>
          <text x="677" y="42" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="14">Малый Ногай (при Хакназаре)</text>
          <text x="677" y="64" text-anchor="middle" fill="var(--text)" font-size="12">Часть распавшейся Ногайской Орды</text>
          <text x="677" y="88" text-anchor="middle" fill="var(--t6)" font-weight="800" font-size="13">→ Младший жуз</text>

          <line x1="142" y1="108" x2="310" y2="148" stroke="var(--good)" stroke-width="2.5"/>
          <line x1="410" y1="108" x2="410" y2="148" stroke="var(--good)" stroke-width="2.5"/>
          <line x1="677" y1="108" x2="510" y2="148" stroke="var(--good)" stroke-width="2.5"/>

          <rect x="130" y="148" width="560" height="60" rx="12" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2.5"/>
          <text x="410" y="174" text-anchor="middle" fill="var(--good)" font-weight="800" font-size="14">Казахское ханство (султаны Жанибек и Керей → первые казахские ханы)</text>
          <text x="410" y="195" text-anchor="middle" fill="var(--text)" font-size="12">1458 г. — откочёвка в Могулистан (к Есен-Буге) → после 1468 г. возвращение в Вост. Дешт-и-Кыпчак</text>
        </svg>
      </div>
    </div>
  `,

  d_titles: () => `
    <div class="card">
      <h2>👑 Кто есть кто по титулам (все 7 тем)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Титул</th><th>Значение по конспекту</th><th>Кто носил / где встречался</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Хан</strong></td><td>Верховный правитель (только чингизиды — потомки Чингисхана)</td><td>Чингисхан, Бату, Берке, Узбек, Урус, Барак, Тоглук-Тимур, Абулхаир и др.</td></tr>
            <tr><td><strong>Эмир</strong></td><td>Глава рода во всех государствах, кроме Ногайской Орды (титул нечингизидов)</td><td>Эмир Тимур (род Барлас), эмир Пуладчи (род дулат)</td></tr>
            <tr><td><strong>Мурза</strong></td><td>Глава рода в Ногайской Орде (не чингизиды, поэтому не ханы)</td><td>Правители Ногайской Орды во главе Большого совета</td></tr>
            <tr><td><strong>Бекляр-беги (беклярбек)</strong></td><td>«Великий эмир», определял политику и назначал ханов Золотой Орды</td><td>Ногай (1280–1290 гг.), Едыге (с 1395 г., 15 лет правил Золотой Ордой)</td></tr>
            <tr><td><strong>Улусбек</strong></td><td>Главный советник хана, второе лицо в государстве Могулистан</td><td>Только эмиры из рода дулат (Шамс ад-Дин, Камар ад-Дин и др.)</td></tr>
            <tr><td><strong>Тархан</strong></td><td>Привилегированное сословие за особые заслуги (4 привилегии)</td><td>Введено Чингисханом в Монгольской империи</td></tr>
            <tr><td><strong>Темник</strong></td><td>Командующий туменом (10 000 воинов) в десятичной системе армии</td><td>Мамай («Великая замятня» в Золотой Орде), Ногай</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `,

  d_timur_neighbors: () => `
    <div class="card">
      <h2>⚔️ Эмир Тимур и его соседи</h2>
      <div class="diagram-scroll">
        <svg viewBox="0 0 840 245" width="840" height="245" role="img" aria-label="Столкновения Эмира Тимура с Могулистаном, Ак Ордой и Золотой Ордой">
          <rect x="270" y="12" width="300" height="52" rx="10" fill="var(--t4)"/>
          <text x="420" y="36" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">Государство Эмира Тимура</text>
          <text x="420" y="54" text-anchor="middle" fill="#ecfdf5" font-size="11.5">1370–1405 гг. · Самарканд (внук Улугбек — 1425 г.)</text>

          <line x1="330" y1="64" x2="145" y2="105" stroke="var(--t2)" stroke-width="2"/>
          <line x1="420" y1="64" x2="420" y2="105" stroke="var(--t3)" stroke-width="2"/>
          <line x1="510" y1="64" x2="695" y2="105" stroke="var(--t5)" stroke-width="2"/>

          <rect x="15" y="105" width="260" height="125" rx="10" fill="var(--t2-soft)" stroke="var(--t2)" stroke-width="2"/>
          <text x="145" y="129" text-anchor="middle" fill="var(--t2)" font-weight="800" font-size="13.5">Золотая Орда</text>
          <text x="27" y="150" fill="var(--text)" font-size="11.5">• 1380 — посадил Тохтамыша на трон</text>
          <text x="27" y="169" fill="var(--text)" font-size="11.5">• 1391 (Кундузча), 1393, 1395 (Терек)</text>
          <text x="27" y="188" fill="var(--text)" font-size="11.5">• Разгром Тохтамыша; 1395 — поставил</text>
          <text x="27" y="206" fill="var(--text)" font-weight="700" font-size="11.5">  Едыге во главе Золотой Орды</text>

          <rect x="290" y="105" width="260" height="125" rx="10" fill="var(--t3-soft)" stroke="var(--t3)" stroke-width="2"/>
          <text x="420" y="129" text-anchor="middle" fill="var(--t3)" font-weight="800" font-size="13.5">Ак Орда → Ханство Абулхаира</text>
          <text x="302" y="150" fill="var(--text)" font-size="11.5">• 1376, 1377 — помощь Тохтамышу</text>
          <text x="302" y="169" fill="var(--text)" font-size="11.5">• 1380 — провал союза с Могулистаном</text>
          <text x="302" y="188" fill="var(--text)" font-size="11.5">• 1425 — Барак против Улугбека</text>
          <text x="302" y="206" fill="var(--text)" font-size="11.5">• 1446 — Абулхаир разбил тимуридов</text>

          <rect x="565" y="105" width="260" height="125" rx="10" fill="var(--t5-soft)" stroke="var(--t5)" stroke-width="2"/>
          <text x="695" y="129" text-anchor="middle" fill="var(--t5)" font-weight="800" font-size="13.5">Могулистан</text>
          <text x="577" y="150" fill="var(--text)" font-size="11.5">• 1360–61 — Тимур вассал Тоглук-Тимура</text>
          <text x="577" y="169" fill="var(--text)" font-size="11.5">• 1365 — Батпактинская битва (Ильяс-Ходжа)</text>
          <text x="577" y="188" fill="var(--text)" font-size="11.5">• 1371–72, 1390-е — покорил Могулистан</text>
          <text x="577" y="206" fill="var(--text)" font-size="11.5">• Хизр-Ходжа вассал → Мухаммед-хан</text>
        </svg>
      </div>
    </div>
  `
};
