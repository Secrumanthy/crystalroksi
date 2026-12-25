// =========================================================================
// ГЛАВНАЯ СТРАНИЦА
// =========================================================================
function getTimelineTabs() {
  const base = [
    { id: '2023', label: '2023' },
    { id: '2024', label: '2024' }
  ];
  const extraYears = [...new Set(
    state.shows
      .map(s => s.group)
      .filter(g => g && g !== '2023' && g !== '2024' && g !== 'press')
  )].sort();
  extraYears.forEach(yr => base.push({ id: yr, label: yr }));
  base.push({ id: 'press', label: 'Журнал «Друг»' });
  return base;
}

function renderShowCard(s) {
  const isOpen = Boolean(state.openShowStories[s.id]);
  const hasStory = Array.isArray(s.story) && s.story.length > 0;
  return `
    <article data-show-card="${escapeHtml(s.id)}" class="show-card liquid-glass rounded-3xl p-6 sm:p-8 ${isOpen ? 'is-open' : ''}">
      <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div class="lg:w-1/4">
          <span class="inline-block px-3 py-1 rounded-full bg-copperSoft text-copper font-mono-code text-xs font-semibold">
            ${escapeHtml(s.date)}
          </span>
          <div class="text-xs text-muted mt-1.5">${escapeHtml(s.city)}</div>
        </div>
        <div class="lg:w-3/4 space-y-2">
          <h3 class="text-xl sm:text-2xl font-bold text-ink">${escapeHtml(s.title)}</h3>
          <p class="text-sm text-ink/85 leading-relaxed">${escapeHtml(s.results)}</p>
          <p class="text-xs text-muted">${escapeHtml(s.judges)}</p>

          ${hasStory ? `
            <div class="pt-2">
              <button type="button" onclick="toggleShowStory('${escapeHtml(s.id)}')"
                class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sand/90 hover:bg-copperSoft text-xs font-semibold text-emeraldDeep hover:text-copper transition">
                <span data-story-label="${escapeHtml(s.id)}">${isOpen ? 'Свернуть рассказ' : 'Читать рассказ заводчика'}</span>
                <i class="ph ph-caret-down story-chevron text-sm"></i>
              </button>
              <div class="story-panel">
                <div class="story-panel-inner">
                  <div class="mt-4 p-4 sm:p-5 rounded-2xl bg-surface/90 border-l-2 border-copper space-y-2.5 text-sm text-muted leading-relaxed">
                    ${s.story.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
                  </div>
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const freeCount = state.kittens.filter(k => k.status === 'Свободен').length;
  const showcaseKittens = state.kittens.filter(k => k.status !== 'Нашёл семью').slice(0, 3);
  const activeCoat = COAT_TYPES.find(c => c.id === state.activeCoatId) || COAT_TYPES[0];
  const timelineTabs = getTimelineTabs();
  const timelineItems = state.shows.filter(s => s.group === state.activeTimelineYear);
  const uniqueCities = [...new Set(state.archive.map(a => a.city).filter(c => c !== 'Удержан питомником'))];

  return `
    <div class="view-transition">
      <!-- HERO -->
      <section id="heroStage" class="relative min-h-[82svh] sm:min-h-[88vh] flex items-center pt-6 pb-16">
        <div class="ambient-orb ambient-orb-copper w-[560px] h-[560px] -top-44 -left-40" data-mouse-depth="0.02"></div>
        <div class="ambient-orb ambient-orb-emerald w-[640px] h-[640px] -bottom-24 -right-40" data-mouse-depth="-0.025"></div>
        <!-- Фоновая типографика от края до края -->
        <div aria-hidden="true" data-mouse-depth="-0.015" data-scroll-parallax="0.08"
          class="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 overflow-hidden flex items-center justify-center">
          <span style="font-family: 'Manrope', system-ui, sans-serif; color: #F7F4EF; -webkit-text-stroke: 2.5px rgba(168, 100, 59, 0.34); paint-order: stroke fill; font-size: 20vw;"
            class="block font-bold tracking-[0.04em] uppercase leading-none whitespace-nowrap">
            EMERALD
          </span>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <!-- Рамка из жидкого стекла -->
            <div class="lg:col-span-7 space-y-6 rounded-[2rem] p-6 sm:p-8 lg:p-10 hero-liquid-glass">
              <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass font-mono-code text-[11px] uppercase tracking-wider text-emeraldDeep">
                <i class="ph ph-seal-check text-copper text-sm"></i>
                <span>${escapeHtml(state.settings.club)}</span>
              </div>

              <h1 class="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-ink leading-[1.06] tracking-tight">
                Живая скульптура
                <span class="block text-emeraldDeep mt-1">донских сфинксов</span>
              </h1>

              <p class="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                ${escapeHtml(state.settings.welcomeText)}
              </p>

              <div class="flex flex-wrap items-center gap-3 pt-2">
                <button onclick="navigate('kittens')"
                  class="px-6 py-3.5 rounded-2xl bg-emeraldDeep text-cream text-sm font-semibold hover:bg-emeraldHover border border-copper/40 transition shadow-lg inline-flex items-center gap-2">
                  <span>${freeCount > 0 ? `Смотреть котят (${formatFreeLabel(freeCount)})` : 'Лист ожидания (новый помёт)'}</span>
                  <i class="ph ph-arrow-right text-copperSoft"></i>
                </button>
                <button onclick="navigate('contacts')"
                  class="px-6 py-3.5 rounded-2xl liquid-glass text-ink text-sm font-semibold hover:bg-white transition inline-flex items-center gap-2">
                  <i class="ph ph-chat-circle-dots text-copper text-lg"></i>
                  <span>Связаться</span>
                </button>
              </div>

              <div class="flex flex-wrap gap-2.5 pt-2">
                <div class="liquid-glass rounded-2xl px-4 py-2.5 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-copper"></span>
                  <span class="font-mono-code text-xs font-semibold text-ink">WCF / РосКош</span>
                </div>
                <div class="liquid-glass rounded-2xl px-4 py-2.5 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-emeraldDeep"></span>
                  <span class="font-mono-code text-xs font-semibold text-ink">4 типа покрова</span>
                </div>
                <div class="liquid-glass rounded-2xl px-4 py-2.5 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-copper"></span>
                  <span class="font-mono-code text-xs font-semibold text-ink">${state.archive.length}+ выпускников</span>
                </div>
              </div>
            </div>

            <!-- Арт-композиция справа -->
            <div class="lg:col-span-5 relative h-[430px] sm:h-[520px] flex items-center justify-center lg:justify-end">
              <div data-mouse-depth="0.03" data-scroll-parallax="-0.06"
                class="relative w-[84%] sm:w-[360px] lg:w-[390px] h-[390px] sm:h-[490px] rounded-[2rem] overflow-hidden shadow-2xl border border-copper/35 bg-sand z-10">
                ${safeImg(SPHYNX_PHOTOS.heroMain, 'Донской сфинкс питомника Emerald Roksi', 'w-full h-full object-cover', { eager: true, caption: 'Донской сфинкс питомника Emerald Roksi · г. Гурьевск' })}
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"></div>
                <div class="pointer-events-none absolute bottom-5 left-5 right-5 text-cream flex items-end justify-between gap-2">
                  <div class="pl-0 sm:pl-2">
                    <div class="font-mono-code text-[10px] uppercase tracking-widest text-copperSoft">Калининградская обл.</div>
                    <div class="text-xl font-bold leading-none mt-1">г. Гурьевск</div>
                  </div>
                  <span class="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-copper/40 font-mono-code text-xs shrink-0">DSX</span>
                </div>
              </div>

              <div data-mouse-depth="-0.045"
                class="hidden sm:block absolute left-0 lg:-left-14 -bottom-6 w-[132px] h-[162px] rounded-[1.5rem] overflow-hidden shadow-2xl border-4 border-cream bg-sand z-20 float-a">
                ${safeImg(SPHYNX_PHOTOS.heroFloat, 'Портрет котёнка донского сфинкса', 'w-full h-full object-cover', { caption: 'Портрет малыша донского сфинкса Emerald Roksi' })}
              </div>

              <div class="hidden sm:flex float-b liquid-glass-dark text-cream rounded-2xl px-4 py-3 items-center gap-3 absolute right-0 top-8 z-20 pointer-events-none">
                <i class="ph ph-trophy text-xl text-copperSoft"></i>
                <div class="text-xs leading-tight">
                  <div class="font-bold text-white">Best in Show</div>
                  <div class="text-cream/75">Редкие породы WCF</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ПОСЛОВНОЕ ПРОЯВЛЕНИЕ СЛОГАНА ПРИ СКРОЛЛЕ -->
      <section class="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div class="border-l-2 border-copper/60 pl-6 sm:pl-10">
          <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper mb-4">Характер породы DSX</div>
          <p id="scrollTagline" class="text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold text-ink leading-[1.2] tracking-tight">
            ${'Донской сфинкс — это тепло кожи, интеллект и преданность, которые чувствуешь с первого прикосновения.'.split(' ').map(w => `<span class="tagline-word">${w}</span>`).join('')}
          </p>
        </div>
      </section>

      <!-- ОТ ЗАВОДЧИКА: ЛИЧНОЕ ПРИВЕТСТВИЕ, ЦИТАТА И МЕСТО ПОД ФОТО ОКСАНЫ -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 py-14 reveal">
        <div class="liquid-glass rounded-[2.25rem] p-6 sm:p-10 lg:p-12">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <!-- Портретное место под фото заводчика -->
            <div class="lg:col-span-4">
              <!-- ЗАМЕНИТЬ НА РЕАЛЬНОЕ ФОТО ОКСАНЫ: вставьте сюда <img> с фото заводчика -->
              <div class="relative aspect-[4/5] rounded-[1.75rem] border-2 border-dashed border-copper/40 bg-gradient-to-br from-surface via-sand/70 to-copperSoft/40 p-6 flex flex-col items-center justify-center text-center shadow-inner overflow-hidden">
                <div class="w-16 h-16 rounded-full bg-emeraldDeep/10 border border-copper/35 text-emeraldDeep flex items-center justify-center mb-4">
                  <i class="ph ph-camera text-2xl text-copper"></i>
                </div>
                <div class="font-mono-code text-[11px] uppercase tracking-widest text-copper font-semibold">Фото заводчика</div>
                <div class="text-lg font-bold text-ink mt-1">${escapeHtml(state.settings.breeder)}</div>
                <p class="text-xs text-muted mt-2 max-w-[220px] leading-relaxed">
                  Здесь разместится портретная фотография Оксаны с питомцем
                </p>
                <span class="mt-4 px-3 py-1 rounded-full bg-surface/90 border border-ink/10 font-mono-code text-[10px] text-emeraldDeep">
                  Emerald Roksi · г. Гурьевск
                </span>
              </div>
            </div>

            <!-- Текст и цитата от первого лица -->
            <div class="lg:col-span-8 space-y-6">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-copperSoft/80 text-copper font-mono-code text-[11px] uppercase tracking-wider font-semibold">
                <i class="ph ph-quotes text-sm"></i>
                <span>От заводчика</span>
              </div>

              <div>
                <h2 class="text-3xl sm:text-4xl font-bold text-ink leading-tight">
                  Здравствуйте! Меня зовут Оксана Бойко
                </h2>
                <p class="text-base sm:text-lg text-emeraldDeep font-medium mt-2">
                  Я заводчик российской породы кошек Донской сфинкс.
                </p>
              </div>

              <blockquote class="relative rounded-3xl bg-surface/85 border-l-4 border-copper p-5 sm:p-7 text-sm sm:text-base text-ink/90 leading-relaxed shadow-sm">
                «Красота — это понятие многозначное… Кто-то считает, что человек красив своей внешностью. Для других красота выражается в поступках людей, их идеях, целях, в благородстве души. Животным не дано понимать, что такое собственная красота. Оценить и подметить её сможет только человек…»
              </blockquote>

              <div class="flex flex-wrap items-center gap-3 pt-1">
                <div class="px-4 py-2.5 rounded-2xl bg-surface/90 border border-ink/10 text-xs text-ink inline-flex items-center gap-2">
                  <i class="ph ph-graduation-cap text-copper text-base"></i>
                  <span><strong>РОО ФК «РосКош»</strong> · Летняя программа курсов 2025 г.</span>
                </div>
                <div class="px-4 py-2.5 rounded-2xl bg-surface/90 border border-ink/10 text-xs text-ink inline-flex items-center gap-2">
                  <i class="ph ph-seal-check text-emeraldDeep text-base"></i>
                  <span>Регистрация WCF · г. Москва</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- О ПОРОДЕ: 4 СМЫСЛОВЫЕ КАРТОЧКИ С ТЕМАТИЧЕСКИМИ ГОРИЗОНТАЛЬНЫМИ ФОТО -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">О породе донской сфинкс</div>
            <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1 max-w-2xl">
              Почему в них влюбляются с первого взгляда
            </h2>
          </div>
          <p class="text-sm text-muted max-w-md">
            Характерные отличия донского сфинкса от других пород — это аристократичность, высокий интеллект и удивительная тактильность.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${BREED_STORY_CARDS.map(card => `
            <article class="liquid-glass rounded-[2rem] overflow-hidden flex flex-col group">
              <div class="relative aspect-[16/10] bg-sand overflow-hidden">
                ${safeImg(card.photo, card.photoAlt, 'w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105', { caption: `${card.title} — ${card.photoAlt}` })}
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"></div>
                <span class="pointer-events-none absolute bottom-3.5 left-4 liquid-glass-dark text-cream px-3 py-1 rounded-full font-mono-code text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5">
                  <i class="ph ${card.icon} text-copperSoft"></i>
                  <span>${card.num} · ${escapeHtml(card.tag)}</span>
                </span>
              </div>
              <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 class="text-xl sm:text-2xl font-bold text-ink leading-snug">${escapeHtml(card.title)}</h3>
                  <p class="text-sm text-muted leading-relaxed mt-3">${escapeHtml(card.text)}</p>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- ИНТЕРАКТИВНЫЕ 4 ТИПА ПОКРОВА -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Особенности породы DSX</div>
            <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Четыре типа покрова</h2>
          </div>
          <p class="text-sm text-muted max-w-md">
            Выберите тип кожи или шерсти, чтобы узнать тактильные особенности и рекомендации по уходу.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div id="coatButtonsList" class="lg:col-span-4 flex flex-col gap-2.5">
            ${COAT_TYPES.map((coat, idx) => {
              const active = coat.id === state.activeCoatId;
              return `
                <button data-coat-btn="${coat.id}" onclick="selectCoat('${coat.id}')"
                  class="p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 ${
                    active
                      ? 'bg-emeraldDeep text-cream border-copper/60 shadow-lg'
                      : 'liquid-glass text-ink hover:border-copper/40'
                  }">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-lg font-bold">${escapeHtml(coat.name)}</span>
                    <span data-coat-badge class="font-mono-code text-xs px-2 py-0.5 rounded-full transition-colors duration-300 ${
                      active ? 'bg-copper text-white' : 'bg-sand text-copper'
                    }">0${idx + 1}</span>
                  </div>
                  <div data-coat-alias class="text-xs mt-1 transition-colors duration-300 ${active ? 'text-cream/80' : 'text-muted'}">${escapeHtml(coat.alias)}</div>
                </button>
              `;
            }).join('')}
          </div>

          <div id="coatDetailPanel" class="smooth-swap lg:col-span-8 liquid-glass rounded-[2rem] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div class="md:col-span-5 h-60 md:h-full bg-sand relative overflow-hidden">
              ${safeImg(activeCoat.photo, `${activeCoat.name} — тип покрова донского сфинкса`, 'w-full h-full object-cover', { caption: `${activeCoat.name} (${activeCoat.alias})` })}
              <span class="pointer-events-none absolute top-4 left-4 liquid-glass photo-pill-glass px-3 py-1 rounded-full font-mono-code text-[11px] font-semibold text-emeraldDeep">
                ${escapeHtml(activeCoat.code)}
              </span>
            </div>
            <div class="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div class="font-mono-code text-xs text-copper font-semibold">${escapeHtml(activeCoat.alias)}</div>
                <h3 class="text-3xl font-bold text-ink mt-1">${escapeHtml(activeCoat.name)}</h3>
                <p class="text-sm sm:text-base text-muted leading-relaxed mt-3">${escapeHtml(activeCoat.desc)}</p>
              </div>
              <div class="mt-6 p-4 rounded-2xl bg-sand/85 border-l-2 border-copper text-xs text-muted leading-relaxed">
                <strong class="text-ink block mb-1">Рекомендации по уходу:</strong>
                ${escapeHtml(activeCoat.care)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- АКТУАЛЬНЫЕ КОТЯТА -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">${freeCount > 0 ? 'Свободны для бронирования' : 'Планы питомника и лист ожидания'}</div>
            <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Котята для вас</h2>
          </div>
          <button onclick="navigate('kittens')" class="px-5 py-2.5 rounded-full liquid-glass text-xs font-semibold text-ink hover:border-copper/50 transition inline-flex items-center gap-2">
            <span>${freeCount > 0 ? 'Смотреть всех котят' : 'Перейти в раздел котят'}</span>
            <i class="ph ph-arrow-right text-copper"></i>
          </button>
        </div>

        ${showcaseKittens.length === 0 ? `
          ${renderWaitlistCard('full', false)}
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${showcaseKittens.map(k => renderKittenCard(k)).join('')}
          </div>
          ${freeCount === 0 ? `<div class="mt-8">${renderWaitlistCard('full', true)}</div>` : ''}
        `}
      </section>

      <!-- ДОКУМЕНТЫ И СЕРТИФИКАТ WCF -->
      ${renderDocumentsSection()}

      <!-- ВЫСТАВКИ И ПРЕССА -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Признание и титулы</div>
            <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Выставки и пресса</h2>
          </div>
          <div id="timelineTabsList" class="inline-flex flex-wrap rounded-full bg-sand p-1 self-start border border-copper/15">
            ${timelineTabs.map(tab => `
              <button data-timeline-btn="${escapeHtml(tab.id)}" onclick="selectTimelineYear('${escapeHtml(tab.id)}')"
                class="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  state.activeTimelineYear === tab.id ? 'bg-emeraldDeep text-cream shadow-sm' : 'text-muted hover:text-ink'
                }">
                ${escapeHtml(tab.label)}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="timelineItemsList" class="smooth-swap space-y-4">
          ${timelineItems.length > 0
            ? timelineItems.map(s => renderShowCard(s)).join('')
            : `<div class="liquid-glass rounded-3xl p-8 text-center text-sm text-muted">В этой вкладке пока нет записей.</div>`
          }
        </div>
      </section>

      <!-- ЧАСТЫЕ ВОПРОСЫ (FAQ) -->
      <section class="max-w-4xl mx-auto px-4 sm:px-6 py-14 reveal">
        <div class="text-center mb-8">
          <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Ответы заводчика</div>
          <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Частые вопросы</h2>
        </div>

        <div class="space-y-3">
          ${FAQ_ITEMS.map((item, idx) => `
            <div class="faq-item liquid-glass rounded-2xl overflow-hidden ${state.openFaq === idx ? 'is-open' : ''}">
              <button onclick="toggleFaq(${idx})" class="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-ink hover:bg-white/40 transition">
                <span>${escapeHtml(item.q)}</span>
                <i class="ph ph-plus faq-icon text-copper text-lg shrink-0"></i>
              </button>
              <div class="faq-answer">
                <div class="faq-answer-inner">
                  <div class="px-5 pb-5 pt-2 text-sm text-muted leading-relaxed border-t border-ink/5">
                    ${escapeHtml(item.a)}
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- ПРИВЕТЫ ИЗ ДОМА (ОТЗЫВЫ ВЛАДЕЛЬЦЕВ) -->
      ${renderHomeGreetingsSection(false)}

      <!-- НАШИ ВЫПУСКНИКИ — ПОЛНОШИРИННАЯ ТОЧЕЧНАЯ КАРТА МИРА ОТ КРАЯ ДО КРАЯ -->
      ${renderGraduatesMapSection(uniqueCities)}
    </div>
  `;
}

// Секция «Документы и сертификат WCF» (1.4)
function renderDocumentsSection() {
  const kitItems = [
    {
      icon: 'ph-certificate',
      title: 'Метрика WCF (ФК «РосКош»)',
      desc: 'Официальный документ о происхождении и породности котёнка, подтверждающий регистрацию помёта в клубе (обменивается на родословную).'
    },
    {
      icon: 'ph-shield-check',
      title: 'Ветеринарный паспорт',
      desc: 'Заполненный ветпаспорт международного образца с отметками о плановой вакцинации по возрасту, дегельминтизации и осмотре врача.'
    },
    {
      icon: 'ph-file-text',
      title: 'Договор передачи',
      desc: 'Прозрачное письменное соглашение с понятными условиями передачи, гарантиями здоровья и статусом питомца — для вашего спокойствия.'
    },
    {
      icon: 'ph-book-open',
      title: 'Памятка по уходу и связь 24/7',
      desc: 'Подробные рекомендации по питанию, купанию и уходу за кожей сфинкса, а также постоянная поддержка Оксаны на каждом этапе взросления.'
    }
  ];

  return `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
      <div class="liquid-glass rounded-[2.25rem] p-6 sm:p-10 lg:p-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <!-- Левая колонка: Сертификат регистрации питомника WCF -->
          <div class="lg:col-span-5">
            <div class="relative rounded-[1.75rem] bg-surface border border-copper/35 p-5 sm:p-6 shadow-xl">
              <!-- Декоративная архивная рамка сертификата — в финальной версии здесь размещается скан сертификата WCF -->
              <div class="rounded-2xl border-2 border-double border-copper/45 bg-gradient-to-br from-cream via-surface to-sand/80 p-6 sm:p-7 text-center relative overflow-hidden">
                <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emeraldDeep text-cream border-2 border-copper/50 shadow-md mb-3">
                  <i class="ph ph-seal-check text-2xl text-copperSoft"></i>
                </div>
                <div class="font-mono-code text-[10px] uppercase tracking-[0.22em] text-copper font-semibold">
                  World Cat Federation · WCF
                </div>
                <h3 class="text-xl sm:text-2xl font-bold text-ink mt-1.5 tracking-tight">
                  Сертификат питомника
                </h3>
                <div class="font-mono-code text-xs text-emeraldDeep font-semibold mt-1">
                  «EMERALD ROKSI» / CRYSTAL ROKSI
                </div>

                <div class="my-4 h-px bg-gradient-to-r from-transparent via-copper/40 to-transparent"></div>

                <div class="text-xs text-muted space-y-1.5 leading-relaxed">
                  <div><strong class="text-ink">Порода:</strong> Донской сфинкс (DSX)</div>
                  <div><strong class="text-ink">Клуб:</strong> РОО ФК «РосКош» (г. Москва)</div>
                  <div><strong class="text-ink">Владелец:</strong> ${escapeHtml(state.settings.breeder)}</div>
                </div>

                <div class="mt-5 px-3.5 py-2.5 rounded-xl border border-dashed border-copper/40 bg-cream/85 text-[11px] text-muted leading-snug">
                  <span class="font-semibold text-copper block">Место под скан сертификата WCF</span>
                  Здесь отобразится оригинальный документ с возможностью увеличения по клику
                </div>
              </div>

              <div class="mt-3.5 flex items-center justify-between text-xs text-muted px-1">
                <span class="inline-flex items-center gap-1.5 font-medium text-emeraldDeep">
                  <i class="ph ph-check-circle text-copper text-base"></i>
                  <span>Официальная регистрация</span>
                </span>
                <span class="font-mono-code text-[11px] text-copper">WCF · РосКош</span>
              </div>
            </div>
          </div>

          <!-- Правая колонка: Приданое и документы котёнка -->
          <div class="lg:col-span-7 space-y-6">
            <div>
              <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Прозрачность и гарантии</div>
              <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Документы и приданое котёнка</h2>
              <p class="text-sm sm:text-base text-muted mt-3 leading-relaxed">
                Каждый малыш переезжает в новый дом не ранее 3–3,5 месяцев — после полной вакцинации, карантина и актировки в клубе «РосКош». Вместе с котёнком вы получаете полный пакет документов:
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${kitItems.map(item => `
                <div class="rounded-2xl bg-surface/90 border border-ink/10 p-4 sm:p-5 flex flex-col gap-2.5 shadow-sm">
                  <div class="w-10 h-10 rounded-xl bg-copperSoft text-copper flex items-center justify-center shrink-0">
                    <i class="ph ${item.icon} text-xl"></i>
                  </div>
                  <h3 class="text-base font-bold text-ink leading-snug">${item.title}</h3>
                  <p class="text-xs text-muted leading-relaxed">${item.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Блок «Приветы из дома» — отзывы владельцев выпускников (1.3)
function renderHomeGreetingsSection(embedded = false) {
  const wrapperClass = embedded
    ? 'mt-16 pt-12 border-t border-ink/10 reveal'
    : 'max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal';

  return `
    <section class="${wrapperClass}">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Отзывы владельцев</div>
          <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Приветы из дома</h2>
        </div>
        <p class="text-sm text-muted max-w-md">
          Тёплые весточки от семей, в которых уже живут наши выпускники — от Калининградской области и Прибалтики до Сочи и Камчатки.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${HOME_GREETINGS.map(g => `
          <article class="liquid-glass rounded-[1.75rem] overflow-hidden flex flex-col justify-between group">
            <div>
              <div class="relative aspect-[4/3] bg-sand overflow-hidden">
                ${safeImg(g.photo, `${g.petName} (${g.city}) — выпускник Emerald Roksi`, 'w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105', { caption: `${g.petName} · ${g.city} (${g.year})` })}
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"></div>
                <span class="pointer-events-none absolute top-3.5 left-3.5 liquid-glass-dark text-cream px-3 py-1 rounded-full font-mono-code text-[11px] font-semibold inline-flex items-center gap-1.5">
                  <i class="ph ph-map-pin text-copperSoft"></i>
                  <span>${escapeHtml(g.city)}</span>
                </span>
                <span class="pointer-events-none absolute bottom-3 left-3.5 liquid-glass photo-pill-glass px-3 py-1 rounded-full text-[11px] font-semibold text-ink">
                  ${escapeHtml(g.petName)} · ${escapeHtml(g.year)}
                </span>
              </div>

              <div class="p-6">
                <div class="font-mono-code text-[11px] text-copper font-semibold">${escapeHtml(g.coat)}</div>
                <p class="text-sm text-ink/85 leading-relaxed mt-2.5">
                  «${escapeHtml(g.text)}»
                </p>
              </div>
            </div>

            <div class="px-6 pb-5 pt-3 border-t border-ink/10 flex items-center justify-between gap-2 text-xs">
              <span class="font-bold text-ink">${escapeHtml(g.owner)}</span>
              <span class="text-emeraldDeep font-medium inline-flex items-center gap-1">
                <i class="ph ph-heart text-copper"></i>
                <span>Выпускник питомника</span>
              </span>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

// Блок «Лист ожидания / Планы питомника» (1.5)
function renderWaitlistCard(variant = 'full', hasReserved = false) {
  const waitlistMsg = 'Здравствуйте, Оксана! Хочу записаться в лист ожидания на будущий помёт донских сфинксов Emerald Roksi.';
  const waWaitlistText = encodeURIComponent(waitlistMsg);
  const tgWaitlistUrl = getTelegramUrl(waitlistMsg);

  if (variant === 'compact') {
    return `
      <div class="liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-copper/25">
        <div class="max-w-2xl">
          <div class="inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-wider text-copper font-semibold">
            <i class="ph ph-bell"></i>
            <span>Лист ожидания · Планы питомника</span>
          </div>
          <h3 class="text-2xl font-bold text-ink mt-1">Ищете другой окрас или планируете малыша позже?</h3>
          <p class="text-sm text-muted mt-1.5 leading-relaxed">
            Оставьте контакт — мы заранее сообщим о рождении нового помёта, пришлём первые фото и поможем подобрать котёнка под ваш характер и образ жизни.
          </p>
        </div>
        <div class="flex flex-wrap gap-2.5 shrink-0">
          <button type="button" onclick="openWaitlistModal()"
            class="px-5 py-3 rounded-2xl bg-emeraldDeep text-cream text-xs sm:text-sm font-semibold hover:bg-emeraldHover border border-copper/40 transition shadow-sm inline-flex items-center gap-2">
            <i class="ph ph-bell text-copperSoft text-base"></i>
            <span>Записаться в лист ожидания</span>
          </button>
          <a href="https://wa.me/${getWhatsAppNumber()}?text=${waWaitlistText}" target="_blank" rel="noopener noreferrer"
            class="px-4 py-3 rounded-2xl bg-sand text-ink text-xs sm:text-sm font-semibold hover:bg-copperSoft hover:text-copper transition inline-flex items-center gap-2">
            <i class="ph ph-whatsapp-logo text-base"></i>
            <span>WhatsApp</span>
          </a>
          <a href="${escapeHtml(tgWaitlistUrl)}" target="_blank" rel="noopener noreferrer"
            class="px-4 py-3 rounded-2xl bg-surface text-emeraldDeep border border-emeraldDeep/25 text-xs sm:text-sm font-semibold hover:bg-emeraldDeep hover:text-cream transition inline-flex items-center gap-2">
            <i class="ph ph-telegram-logo text-base"></i>
            <span>Telegram</span>
          </a>
        </div>
      </div>
    `;
  }

  const headline = hasReserved
    ? 'Все малыши этого помёта уже в резерве — запишитесь на новый'
    : 'Сейчас все малыши нашли семьи';

  return `
    <div class="liquid-glass rounded-[2rem] p-6 sm:p-10 border border-copper/35 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-6 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-copperSoft text-copper font-mono-code text-[11px] uppercase tracking-wider font-semibold">
          <i class="ph ph-bell text-sm"></i>
          <span>Лист ожидания · Планы питомника</span>
        </div>
        <h3 class="text-2xl sm:text-3xl font-bold text-ink leading-tight">${headline}</h3>
        <p class="text-sm sm:text-base text-muted leading-relaxed">
          В монопородном питомнике котята рождаются не каждый месяц — мы заботимся о здоровье мам и малышей. Оставьте контакт, и мы первыми сообщим вам о новом помёте, до публикации на сайте.
        </p>
        <div class="flex flex-wrap gap-2 pt-1">
          <a href="https://wa.me/${getWhatsAppNumber()}?text=${waWaitlistText}" target="_blank" rel="noopener noreferrer"
            class="px-4 py-2.5 rounded-xl bg-copperSoft text-copper text-xs font-semibold hover:bg-copper hover:text-white transition inline-flex items-center gap-2">
            <i class="ph ph-whatsapp-logo text-base"></i>
            <span>Написать в WhatsApp</span>
          </a>
          <a href="${escapeHtml(tgWaitlistUrl)}" target="_blank" rel="noopener noreferrer"
            class="px-4 py-2.5 rounded-xl bg-surface text-emeraldDeep border border-emeraldDeep/25 text-xs font-semibold hover:bg-emeraldDeep hover:text-cream transition inline-flex items-center gap-2">
            <i class="ph ph-telegram-logo text-base"></i>
            <span>Написать в Telegram</span>
          </a>
        </div>
      </div>

      <form onsubmit="submitWaitlistForm(event)" class="lg:col-span-6 bg-surface/90 rounded-3xl p-5 sm:p-6 border border-ink/10 space-y-3 shadow-sm">
        <div class="text-sm font-bold text-ink">Узнать о новом помёте первыми</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input required minlength="2" type="text" placeholder="Ваше имя *"
            class="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-ink/15 text-sm focus:outline-none focus:border-copper" />
          <input required minlength="5" type="text" placeholder="Телефон или Telegram *"
            class="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-ink/15 text-sm focus:outline-none focus:border-copper" />
        </div>
        <select class="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-ink/15 text-sm focus:outline-none focus:border-copper text-ink">
          <option value="Любой малыш">Пожелания: не важно (рассмотрим всех малышей)</option>
          <option value="Голый мальчик">Мальчик (1.0) · Голый</option>
          <option value="Голая девочка">Девочка (0.1) · Голая</option>
          <option value="Велюр или флок">Велюр или флок (мальчик / девочка)</option>
          <option value="Браш">Браш (волнистая шерсть)</option>
        </select>
        <label class="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
          <input required type="checkbox" class="mt-0.5 accent-emeraldDeep" />
          <span>Соглашаюсь на обработку данных для связи и принимаю <button type="button" onclick="openPrivacyModal()" class="text-emeraldDeep underline hover:text-copper">Политику конфиденциальности</button></span>
        </label>
        <button type="submit"
          class="w-full py-3.5 rounded-2xl bg-emeraldDeep text-cream text-sm font-semibold hover:bg-emeraldHover border border-copper/40 transition shadow-md">
          Записаться в лист ожидания
        </button>
      </form>
    </div>
  `;
}

function openWaitlistModal() {
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center hover:bg-copperSoft">
      <i class="ph ph-x"></i>
    </button>
    <div class="font-mono-code text-xs text-copper uppercase tracking-wider font-semibold">Лист ожидания · Планы питомника</div>
    <h3 class="text-2xl sm:text-3xl font-bold text-ink mt-1">Узнать о новом помёте первыми</h3>
    <p class="text-sm text-muted mt-2 leading-relaxed">
      Оставьте ваши контакты и пожелания — как только родятся малыши, Оксана свяжется с вами и покажет котят до публикации на сайте.
    </p>
    <form onsubmit="submitWaitlistForm(event, true)" class="mt-5 space-y-3">
      <input required minlength="2" type="text" placeholder="Ваше имя *"
        class="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-ink/15 text-sm focus:outline-none focus:border-copper" />
      <input required minlength="5" type="text" placeholder="Телефон или Telegram *"
        class="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-ink/15 text-sm focus:outline-none focus:border-copper" />
      <select class="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-ink/15 text-sm focus:outline-none focus:border-copper text-ink">
        <option value="Любой малыш">Пожелания: рассмотрим любого малыша</option>
        <option value="Голый мальчик">Мальчик (1.0) · Голый</option>
        <option value="Голая девочка">Девочка (0.1) · Голая</option>
        <option value="Велюр или флок">Велюр или флок</option>
        <option value="Браш">Браш</option>
      </select>
      <label class="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
        <input required type="checkbox" class="mt-0.5 accent-emeraldDeep" />
        <span>Соглашаюсь на обработку данных и принимаю <button type="button" onclick="openPrivacyModal()" class="text-emeraldDeep underline hover:text-copper">Политику конфиденциальности</button></span>
      </label>
      <button type="submit" class="w-full py-3.5 rounded-2xl bg-emeraldDeep text-cream text-sm font-semibold hover:bg-emeraldHover border border-copper/40 transition">
        Записаться в лист ожидания
      </button>
    </form>
  `;
  showModal();
}

function submitWaitlistForm(e, fromModal = false) {
  e.preventDefault();
  e.target.reset();
  if (fromModal) closeModal();
  showToast('Вы в листе ожидания! Мы сообщим вам о новом помёте.');
}

// =========================================================================
// ПЕРЕКЛЮЧАТЕЛИ ГЛАВНОЙ (ВЫСТАВКИ, ТИПЫ ПОКРОВА, FAQ)
// =========================================================================
let timelineSwapTimer = null;
let coatSwapTimer = null;

function selectTimelineYear(yr) {
  if (state.activeTimelineYear === yr) return;
  state.activeTimelineYear = yr;

  document.querySelectorAll('[data-timeline-btn]').forEach(btn => {
    const active = btn.dataset.timelineBtn === yr;
    btn.className = `px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
      active ? 'bg-emeraldDeep text-cream shadow-sm' : 'text-muted hover:text-ink'
    }`;
  });

  const listEl = document.getElementById('timelineItemsList');
  if (!listEl) {
    renderPage();
    return;
  }
  clearTimeout(timelineSwapTimer);
  listEl.classList.add('is-swapping');
  timelineSwapTimer = setTimeout(() => {
    const timelineItems = state.shows.filter(s => s.group === yr);
    listEl.innerHTML = timelineItems.length > 0
      ? timelineItems.map(s => renderShowCard(s)).join('')
      : `<div class="liquid-glass rounded-3xl p-8 text-center text-sm text-muted">В этой вкладке пока нет записей.</div>`;
    listEl.classList.remove('is-swapping');
  }, 180);
}

function toggleShowStory(id) {
  const next = !state.openShowStories[id];
  state.openShowStories[id] = next;
  const card = document.querySelector(`[data-show-card="${CSS.escape(id)}"]`);
  if (card) {
    card.classList.toggle('is-open', next);
    const label = card.querySelector(`[data-story-label="${CSS.escape(id)}"]`);
    if (label) label.textContent = next ? 'Свернуть рассказ' : 'Читать рассказ заводчика';
  }
}

function selectCoat(id) {
  if (state.activeCoatId === id) return;
  state.activeCoatId = id;

  document.querySelectorAll('[data-coat-btn]').forEach((btn, idx) => {
    const active = btn.dataset.coatBtn === id;
    btn.className = `p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 ${
      active
        ? 'bg-emeraldDeep text-cream border-copper/60 shadow-lg'
        : 'liquid-glass text-ink hover:border-copper/40'
    }`;
    const badge = btn.querySelector('[data-coat-badge]');
    if (badge) {
      badge.className = `font-mono-code text-xs px-2 py-0.5 rounded-full transition-colors duration-300 ${
        active ? 'bg-copper text-white' : 'bg-sand text-copper'
      }`;
      badge.textContent = `0${idx + 1}`;
    }
    const alias = btn.querySelector('[data-coat-alias]');
    if (alias) {
      alias.className = `text-xs mt-1 transition-colors duration-300 ${active ? 'text-cream/80' : 'text-muted'}`;
    }
  });

  const panel = document.getElementById('coatDetailPanel');
  if (!panel) {
    renderPage();
    return;
  }
  const activeCoat = COAT_TYPES.find(c => c.id === id) || COAT_TYPES[0];
  clearTimeout(coatSwapTimer);
  panel.classList.add('is-swapping');
  coatSwapTimer = setTimeout(() => {
    panel.innerHTML = `
      <div class="md:col-span-5 h-60 md:h-full bg-sand relative overflow-hidden">
        ${safeImg(activeCoat.photo, `${activeCoat.name} — тип покрова донского сфинкса`, 'w-full h-full object-cover', { caption: `${activeCoat.name} (${activeCoat.alias})` })}
        <span class="pointer-events-none absolute top-4 left-4 liquid-glass photo-pill-glass px-3 py-1 rounded-full font-mono-code text-[11px] font-semibold text-emeraldDeep">
          ${escapeHtml(activeCoat.code)}
        </span>
      </div>
      <div class="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div class="font-mono-code text-xs text-copper font-semibold">${escapeHtml(activeCoat.alias)}</div>
          <h3 class="text-3xl font-bold text-ink mt-1">${escapeHtml(activeCoat.name)}</h3>
          <p class="text-sm sm:text-base text-muted leading-relaxed mt-3">${escapeHtml(activeCoat.desc)}</p>
        </div>
        <div class="mt-6 p-4 rounded-2xl bg-sand/85 border-l-2 border-copper text-xs text-muted leading-relaxed">
          <strong class="text-ink block mb-1">Рекомендации по уходу:</strong>
          ${escapeHtml(activeCoat.care)}
        </div>
      </div>
    `;
    panel.classList.remove('is-swapping');
  }, 180);
}

function toggleFaq(idx) {
  const items = document.querySelectorAll('.faq-item');
  const isAlreadyOpen = state.openFaq === idx;
  state.openFaq = isAlreadyOpen ? -1 : idx;

  items.forEach((el, i) => {
    if (i === state.openFaq) el.classList.add('is-open');
    else el.classList.remove('is-open');
  });
}

// =========================================================================
// КАРТОЧКА КОТЁНКА И ОСТАЛЬНЫЕ РАЗДЕЛЫ САЙТА
// =========================================================================
function renderKittenCard(k) {
  const badgeClass = k.status === 'Свободен'
    ? 'bg-emeraldDeep text-cream border border-copper/40'
    : 'bg-copper text-white';
  const kittenMsg = `Здравствуйте! Подскажите, пожалуйста, свободен ли котёнок ${k.name} (${k.dsx})?`;
  const waText = encodeURIComponent(kittenMsg);
  const tgUrl = getTelegramUrl(kittenMsg);

  return `
    <article class="tilt-card bg-surface rounded-[1.75rem] border border-ink/10 overflow-hidden flex flex-col justify-between">
      <div class="tilt-glare"></div>
      <div>
        <div class="relative h-64 bg-sand overflow-hidden">
          ${safeImg(k.photo, k.name, 'w-full h-full object-cover', { caption: `${k.name} · ${k.dsx} · ${k.coat}` })}
          <span class="pointer-events-none absolute top-4 right-4 z-10 px-3.5 py-1 rounded-full text-xs font-semibold shadow-md ${badgeClass}">
            ${escapeHtml(k.status)}
          </span>
          <span class="pointer-events-none absolute bottom-3 left-3 z-10 liquid-glass photo-pill-glass px-3 py-1 rounded-full text-xs font-semibold text-ink">
            ${escapeHtml(k.coat)} · Д.р. ${escapeHtml(k.birthDate)}
          </span>
        </div>
        <div class="p-6">
          <div class="flex items-center justify-between text-xs">
            <span class="text-muted">${escapeHtml(k.gender)}</span>
            <span class="font-mono-code font-semibold text-emeraldDeep">${escapeHtml(k.dsx)}</span>
          </div>
          <h3 class="text-2xl font-bold text-ink mt-1">${escapeHtml(k.name)}</h3>
          <div class="text-xs font-semibold text-copper mt-0.5">${escapeHtml(k.colorPlain)}</div>
          <p class="text-sm text-muted mt-3 leading-relaxed">${escapeHtml(k.note)}</p>
        </div>
      </div>

      <div class="px-6 pb-6 pt-2 flex flex-col gap-2">
        <div class="grid grid-cols-2 gap-2">
          <a href="https://wa.me/${getWhatsAppNumber()}?text=${waText}" target="_blank" rel="noopener noreferrer"
            class="py-3 px-3 rounded-xl bg-emeraldDeep text-cream text-xs font-semibold hover:bg-emeraldHover border border-copper/35 transition text-center inline-flex items-center justify-center gap-1.5">
            <i class="ph ph-whatsapp-logo text-copperSoft text-base"></i>
            <span>WhatsApp</span>
          </a>
          <a href="${escapeHtml(tgUrl)}" target="_blank" rel="noopener noreferrer"
            class="py-3 px-3 rounded-xl bg-surface text-emeraldDeep border border-emeraldDeep/25 text-xs font-semibold hover:bg-emeraldDeep hover:text-cream transition text-center inline-flex items-center justify-center gap-1.5">
            <i class="ph ph-telegram-logo text-base"></i>
            <span>Telegram</span>
          </a>
        </div>
        <button onclick="openKittenModal('${escapeHtml(k.id)}')"
          class="w-full py-2.5 px-4 rounded-xl bg-sand text-ink text-xs font-semibold hover:bg-copperSoft hover:text-copper transition">
          Узнать о котёнке
        </button>
      </div>
    </article>
  `;
}

function renderKittens() {
  const activeList = state.kittens.filter(k => k.status !== 'Нашёл семью');
  const freeCount = state.kittens.filter(k => k.status === 'Свободен').length;
  const filtered = activeList.filter(k => state.kittenFilter === 'all' || k.status === state.kittenFilter);

  return `
    <div class="view-transition max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">${freeCount > 0 ? 'Актуальные предложения' : 'Планы питомника и лист ожидания'}</div>
          <h1 class="text-4xl sm:text-5xl font-bold text-ink mt-1">Котята для вас</h1>
        </div>
        <div class="inline-flex rounded-full bg-sand p-1 self-start border border-copper/15">
          ${[
            { val: 'all', label: 'Все' },
            { val: 'Свободен', label: 'Свободны' },
            { val: 'Резерв', label: 'Резерв' }
          ].map(f => `
            <button onclick="setKittenFilter('${f.val}')"
              class="px-5 py-2 rounded-full text-xs font-semibold transition ${
                state.kittenFilter === f.val ? 'bg-emeraldDeep text-cream shadow-sm' : 'text-muted hover:text-ink'
              }">
              ${f.label}
            </button>
          `).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `
        ${(freeCount === 0 || state.kittenFilter === 'Свободен')
          ? renderWaitlistCard('full', activeList.length > 0)
          : `
            <div class="liquid-glass rounded-3xl p-12 text-center">
              <div class="text-2xl font-bold text-ink">По выбранному фильтру котят нет</div>
              <p class="text-sm text-muted mt-2">Выберите другой статус или запишитесь в лист ожидания на будущий помёт.</p>
            </div>
          `
        }
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${filtered.map(k => renderKittenCard(k)).join('')}
        </div>
        <div class="mt-10">
          ${freeCount === 0 ? renderWaitlistCard('full', true) : renderWaitlistCard('compact', false)}
        </div>
      `}
    </div>
  `;
}

function setKittenFilter(val) {
  state.kittenFilter = val;
  renderPage();
}

function renderBreeders() {
  return `
    <div class="view-transition max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div class="max-w-3xl mb-10">
        <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Племенная программа WCF</div>
        <h1 class="text-4xl sm:text-5xl font-bold text-ink mt-1">Производители</h1>
        <p class="text-base text-muted mt-3">
          Действующие производители питомника Emerald Roksi — носители сильных российских линий породы донской сфинкс.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${state.breeders.map(b => `
          <article class="tilt-card bg-surface rounded-[1.75rem] border border-ink/10 overflow-hidden flex flex-col">
            <div class="tilt-glare"></div>
            <div class="h-60 bg-sand relative overflow-hidden">
              ${safeImg(b.photo, b.name, 'w-full h-full object-cover', { caption: `${b.name} · ${b.dsx}` })}
              <span class="pointer-events-none absolute bottom-3 left-3 liquid-glass photo-pill-glass px-3 py-1 rounded-full text-[11px] font-semibold text-ink">
                ${escapeHtml(b.role)}
              </span>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div class="font-mono-code text-xs text-copper font-semibold">${escapeHtml(b.dsx)}</div>
                <h2 class="text-2xl font-bold text-ink mt-1">${escapeHtml(b.name)}</h2>
                ${b.birth !== '—' ? `<div class="text-xs text-muted mt-1">Д.р. ${escapeHtml(b.birth)}</div>` : ''}
              </div>
              <div class="mt-4 pt-4 border-t border-ink/10 text-xs space-y-1.5">
                <div><span class="text-muted">Линия:</span> <span class="font-medium text-ink">${escapeHtml(b.parents)}</span></div>
                <div><span class="text-muted">Титулы:</span> <span class="font-medium text-emeraldDeep">${escapeHtml(b.titles)}</span></div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function renderRetired() {
  return `
    <div class="view-transition max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div class="max-w-3xl mb-10">
        <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Золотой фонд питомника</div>
        <h1 class="text-4xl sm:text-5xl font-bold text-ink mt-1">Завершившие работу</h1>
        <p class="text-base text-muted mt-3">
          Производители, которые внесли огромный вклад в развитие питомника Emerald Roksi и теперь отдыхают в любящих семьях.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${state.retired.map(r => `
          <article class="tilt-card bg-surface rounded-[1.75rem] border border-ink/10 overflow-hidden">
            <div class="tilt-glare"></div>
            <div class="h-60 bg-sand relative overflow-hidden">
              ${safeImg(r.photo, r.name, 'w-full h-full object-cover', { caption: `${r.name} · ${r.dsx}` })}
              <span class="pointer-events-none absolute bottom-3 left-3 liquid-glass photo-pill-glass px-3 py-1 rounded-full text-[11px] font-semibold text-copper">
                Заслуженный отдых
              </span>
            </div>
            <div class="p-6">
              <div class="font-mono-code text-xs text-emeraldDeep font-semibold">${escapeHtml(r.dsx)}</div>
              <h2 class="text-2xl font-bold text-ink mt-1">${escapeHtml(r.name)}</h2>
              <p class="text-sm text-muted mt-2.5 leading-relaxed">${escapeHtml(r.achievements)}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function renderArchiveCardsMarkup() {
  const q = normalizeSearchText(state.archiveSearch.trim());
  const filtered = state.archive.filter(item => {
    const matchYear = state.archiveYear === 'all' || item.year === state.archiveYear;
    const matchQuery = !q ||
      normalizeSearchText(item.name).includes(q) ||
      normalizeSearchText(item.color).includes(q) ||
      normalizeSearchText(item.city).includes(q) ||
      normalizeSearchText(item.father).includes(q) ||
      normalizeSearchText(item.mother).includes(q);
    return matchYear && matchQuery;
  });

  if (filtered.length === 0) {
    return `
      <div class="col-span-full liquid-glass rounded-3xl p-10 text-center">
        <div class="text-xl font-bold text-ink">По запросу ничего не найдено</div>
        <p class="text-sm text-muted mt-1.5">Попробуйте изменить текст поиска или выбрать «Все» годы.</p>
      </div>
    `;
  }

  return filtered.map(item => `
    <div class="bg-surface rounded-2xl p-5 border border-ink/10 hover:border-copper/40 transition flex flex-col justify-between shadow-sm min-w-0">
      <div>
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-mono-code font-semibold text-emeraldDeep">${escapeHtml(item.date)}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-copperSoft text-copper font-medium inline-flex items-center gap-1 max-w-[60%]">
            <i class="ph ph-map-pin shrink-0"></i>
            <span class="truncate">${escapeHtml(item.city)}</span>
          </span>
        </div>
        <h3 class="text-xl font-bold text-ink mt-2">${escapeHtml(item.name)}</h3>
        <div class="text-xs font-semibold text-copper mt-0.5">${escapeHtml(item.color)}</div>
      </div>
      <div class="mt-4 pt-3 border-t border-ink/10 text-xs text-muted space-y-1">
        <div><strong class="text-ink/85">Отец:</strong> ${escapeHtml(item.father)}</div>
        <div><strong class="text-ink/85">Мать:</strong> ${escapeHtml(item.mother)}</div>
      </div>
    </div>
  `).join('');
}

function renderArchive() {
  const dynamicYears = [...new Set(state.archive.map(a => a.year).filter(Boolean))]
    .sort((a, b) => Number(b) - Number(a));
  const years = ['all', ...dynamicYears];

  return `
    <div class="view-transition max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div class="max-w-3xl mb-8">
        <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Летопись питомника</div>
        <h1 class="text-4xl sm:text-5xl font-bold text-ink mt-1">Выпускники и Архив</h1>
        <p class="text-base text-muted mt-3">
          Полный список выпускников Emerald Roksi (${state.archive.length} записей). Удобный поиск по кличке, окрасу DSX или городу.
        </p>
      </div>

      <div class="liquid-glass rounded-3xl p-4 sm:p-5 mb-6 flex flex-col md:flex-row gap-3 justify-between">
        <input id="archiveSearchInput" type="text" value="${escapeHtml(state.archiveSearch)}" oninput="onArchiveSearch(this.value)"
          placeholder="Поиск по кличке, окрасу или городу..."
          class="w-full md:w-96 px-4 py-2.5 rounded-2xl bg-surface border border-ink/15 text-sm focus:outline-none focus:border-copper" />
        <div id="archiveYearFilters" class="flex flex-wrap gap-1.5">
          ${years.map(y => `
            <button data-archive-year="${y}" onclick="onArchiveYear('${y}')"
              class="px-4 py-2 rounded-full text-xs font-semibold transition ${
                state.archiveYear === y ? 'bg-emeraldDeep text-cream border border-copper/40' : 'bg-sand text-muted hover:text-ink'
              }">
              ${y === 'all' ? 'Все (' + state.archive.length + ')' : y}
            </button>
          `).join('')}
        </div>
      </div>

      <div id="archiveResultsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${renderArchiveCardsMarkup()}
      </div>

      ${renderHomeGreetingsSection(true)}
    </div>
  `;
}

function onArchiveSearch(v) {
  state.archiveSearch = v;
  const grid = document.getElementById('archiveResultsGrid');
  if (grid) grid.innerHTML = renderArchiveCardsMarkup();
}

function onArchiveYear(y) {
  state.archiveYear = y;
  document.querySelectorAll('[data-archive-year]').forEach(btn => {
    const active = btn.dataset.archiveYear === y;
    btn.className = `px-4 py-2 rounded-full text-xs font-semibold transition ${
      active ? 'bg-emeraldDeep text-cream border border-copper/40' : 'bg-sand text-muted hover:text-ink'
    }`;
  });
  const grid = document.getElementById('archiveResultsGrid');
  if (grid) grid.innerHTML = renderArchiveCardsMarkup();
}

function renderVideos() {
  return `
    <div class="view-transition max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div class="max-w-3xl mb-10">
        <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Жизнь питомника</div>
        <h1 class="text-4xl sm:text-5xl font-bold text-ink mt-1">Видеосюжеты</h1>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${state.videos.map(v => `
          <article class="tilt-card bg-surface rounded-[1.75rem] border border-ink/10 overflow-hidden flex flex-col justify-between">
            <div class="tilt-glare"></div>
            <div>
              <div class="relative h-56 bg-sand cursor-pointer group overflow-hidden" onclick="openVideoModal('${escapeHtml(v.id)}')">
                ${safeImg(v.photo, v.title, 'w-full h-full object-cover', { zoomable: false })}
                <div class="absolute inset-0 bg-ink/25 group-hover:bg-ink/35 transition flex items-center justify-center">
                  <div class="w-14 h-14 rounded-full liquid-glass photo-pill-glass text-copper flex items-center justify-center text-xl shadow-lg">
                    <i class="ph-fill ph-play"></i>
                  </div>
                </div>
                <span class="absolute bottom-3 left-3 liquid-glass photo-pill-glass px-3 py-1 rounded-full font-mono-code text-[11px] font-semibold text-ink">
                  ${escapeHtml(v.source)} · ${escapeHtml(v.duration)}
                </span>
              </div>
              <div class="p-6">
                <div class="text-xs text-muted">${escapeHtml(v.date)}</div>
                <h3 class="text-lg font-bold text-ink mt-1">${escapeHtml(v.title)}</h3>
                <p class="text-sm text-muted mt-2 leading-relaxed">${escapeHtml(v.desc)}</p>
              </div>
            </div>
            <div class="px-6 pb-6">
              <button onclick="openVideoModal('${escapeHtml(v.id)}')" class="w-full py-2.5 rounded-xl bg-sand text-ink text-xs font-semibold hover:bg-copperSoft hover:text-copper transition">
                Смотреть видео
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function renderContacts() {
  const phoneClean = state.settings.phone.replace(/[^+\d]/g, '');
  return `
    <div class="view-transition max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-6 liquid-glass rounded-[2rem] p-6 sm:p-10 space-y-5">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Прямая связь с питомником</div>
            <h1 class="text-4xl sm:text-5xl font-bold text-ink mt-1">Контакты</h1>
          </div>

          <div class="space-y-3">
            <div class="p-4 rounded-2xl bg-surface border border-ink/10">
              <div class="text-xs text-muted">Заводчик</div>
              <div class="text-2xl font-bold text-ink">${escapeHtml(state.settings.breeder)}</div>
              <div class="text-xs font-semibold text-emeraldDeep mt-0.5">${escapeHtml(state.settings.club)}</div>
            </div>
            <div class="p-4 rounded-2xl bg-surface border border-ink/10">
              <div class="text-xs text-muted">Телефон / WhatsApp / Telegram</div>
              <div class="text-xl font-bold text-ink mt-0.5">${escapeHtml(state.settings.phone)}</div>
              <div class="flex flex-wrap gap-2 mt-3">
                <a href="tel:${escapeHtml(phoneClean)}" class="px-4 py-2 rounded-xl bg-emeraldDeep text-cream text-xs font-semibold hover:bg-emeraldHover border border-copper/35 transition inline-flex items-center gap-1.5">
                  <i class="ph ph-phone text-copperSoft text-sm"></i>
                  <span>Позвонить</span>
                </a>
                <a href="https://wa.me/${getWhatsAppNumber()}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-copperSoft text-copper text-xs font-semibold hover:bg-copper hover:text-white transition inline-flex items-center gap-1.5">
                  <i class="ph ph-whatsapp-logo text-sm"></i>
                  <span>WhatsApp</span>
                </a>
                <a href="${escapeHtml(getTelegramUrl())}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-surface text-emeraldDeep border border-emeraldDeep/25 text-xs font-semibold hover:bg-emeraldDeep hover:text-cream transition inline-flex items-center gap-1.5">
                  <i class="ph ph-telegram-logo text-sm"></i>
                  <span>Telegram</span>
                </a>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-surface border border-ink/10 text-sm space-y-1">
              <div><strong>E-mail:</strong> ${escapeHtml(state.settings.email)}</div>
              <div><strong>Адрес:</strong> ${escapeHtml(state.settings.city)}</div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 liquid-glass rounded-[2rem] p-6 sm:p-10">
          <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">Обратная связь</div>
          <h2 class="text-3xl font-bold text-ink mt-1">Задать вопрос</h2>
          <p class="text-sm text-muted mt-2">Оставьте ваши контакты — мы свяжемся с вами, ответим на вопросы о породе и покажем котят по видеосвязи.</p>
          <form onsubmit="submitContactForm(event)" class="mt-6 space-y-3">
            <input required minlength="2" type="text" placeholder="Ваше имя *" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm focus:outline-none focus:border-copper" />
            <input required minlength="5" type="text" placeholder="Телефон или Telegram *" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm focus:outline-none focus:border-copper" />
            <textarea rows="3" placeholder="Какого котёнка вы ищете (пол, окрас, тип покрова)..." class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm focus:outline-none focus:border-copper"></textarea>
            <label class="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input required type="checkbox" class="mt-0.5 accent-emeraldDeep" />
              <span>Я даю согласие на обработку персональных данных и принимаю <button type="button" onclick="openPrivacyModal()" class="text-emeraldDeep underline hover:text-copper">Политику конфиденциальности</button></span>
            </label>
            <button type="submit" class="w-full py-3.5 rounded-2xl bg-emeraldDeep text-cream text-sm font-semibold hover:bg-emeraldHover border border-copper/40 transition">
              Отправить сообщение
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
}

function submitContactForm(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Сообщение успешно отправлено!');
}
