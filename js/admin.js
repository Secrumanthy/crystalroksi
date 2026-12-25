// =========================================================================
// КАБИНЕТ ОКСАНЫ (АДМИНКА)
// =========================================================================
function switchAdminTab(tab) {
  state.adminTab = tab;
  document.querySelectorAll('.adm-tab').forEach(el => {
    el.className = 'adm-tab p-4 rounded-2xl text-left border transition liquid-glass text-ink hover:border-copper/40';
  });
  const map = { kittens: 'admTabKittens', shows: 'admTabShows', contacts: 'admTabContacts' };
  const active = document.getElementById(map[tab]);
  if (active) active.className = 'adm-tab p-4 rounded-2xl text-left border transition bg-emeraldDeep text-cream border-copper/50 shadow-md';
  renderAdmin();
}

function renderAdmin() {
  syncContactsAndBadges();
  const main = document.getElementById('adminMain');
  if (!main) return;

  if (state.adminTab === 'kittens') {
    const list = state.kittens.filter(k => k.status !== 'Нашёл семью');
    main.innerHTML = `
      <div class="view-transition space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-2xl font-bold text-ink">Котята на витрине</h2>
            <p class="text-sm text-muted">Нажмите «🏠 Нашёл дом», чтобы автоматически перенести выпускника в Архив.</p>
          </div>
          <button onclick="openAddKittenModal()" class="px-5 py-3 rounded-2xl bg-emeraldDeep text-cream text-sm font-bold hover:bg-emeraldHover border border-copper/40 transition shadow-md self-start inline-flex items-center gap-2">
            <i class="ph ph-plus-circle text-copperSoft text-lg"></i>
            <span>Добавить котёнка</span>
          </button>
        </div>

        ${list.length === 0 ? `
          <div class="liquid-glass rounded-3xl p-10 text-center">
            <div class="text-xl font-bold text-ink">Все котята нашли семьи</div>
            <p class="text-sm text-muted mt-1.5">На витрине сейчас автоматически показывается карточка «Лист ожидания». Добавьте нового котёнка, когда родится помёт.</p>
          </div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${list.map(k => `
              <div class="liquid-glass rounded-3xl p-5 flex flex-col justify-between gap-4">
                <div class="flex gap-4 items-start">
                  <div class="w-20 h-20 rounded-2xl overflow-hidden bg-sand shrink-0">${safeImg(k.photo, k.name, 'w-full h-full object-cover', { caption: k.name })}</div>
                  <div class="min-w-0 flex-1">
                    <div class="font-mono-code text-xs text-copper font-semibold">${escapeHtml(k.dsx)} · ${escapeHtml(k.coat)}</div>
                    <div class="text-lg font-bold text-ink truncate">${escapeHtml(k.name)}</div>
                    <div class="text-xs text-muted">${escapeHtml(k.gender)} · Д.р. ${escapeHtml(k.birthDate)}</div>
                  </div>
                </div>
                <div class="grid grid-cols-3 gap-2 pt-3 border-t border-ink/10">
                  <button onclick="changeStatus('${escapeHtml(k.id)}', 'Свободен')" class="py-2.5 rounded-xl text-xs font-bold border ${k.status === 'Свободен' ? 'bg-emeraldDeep text-cream border-emeraldDeep' : 'bg-surface text-ink border-ink/15'}">Свободен</button>
                  <button onclick="changeStatus('${escapeHtml(k.id)}', 'Резерв')" class="py-2.5 rounded-xl text-xs font-bold border ${k.status === 'Резерв' ? 'bg-copper text-white border-copper' : 'bg-surface text-ink border-ink/15'}">Резерв</button>
                  <button onclick="openGraduateDialog('${escapeHtml(k.id)}')" class="py-2.5 rounded-xl text-xs font-bold border border-ink/15 bg-sand text-ink hover:bg-ink hover:text-cream transition">🏠 Нашёл дом</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  } else if (state.adminTab === 'shows') {
    main.innerHTML = `
      <div class="view-transition space-y-6">
        <div class="liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 class="text-2xl font-bold text-ink">Добавить выставку или новость</h2>
            <p class="text-sm text-muted">Запись сразу появится в разделе «Выставки и пресса» на главной странице.</p>
          </div>
          <form onsubmit="submitNewShow(event)" class="space-y-3">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input id="inShowDate" required type="text" placeholder="Дата (напр.: 18 ноября 2026)" class="px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm" />
              <input id="inShowCity" required type="text" value="г. Калининград" class="px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm" />
              <select id="inShowGroup" class="px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm">
                <option value="2026">Раздел: 2026 год</option>
                <option value="2025">Раздел: 2025 год</option>
                <option value="2024">Раздел: 2024 год</option>
                <option value="2023">Раздел: 2023 год</option>
                <option value="press">Раздел: Журнал / Пресса</option>
              </select>
            </div>
            <input id="inShowTitle" required type="text" placeholder="Название выставки или публикации" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm" />
            <textarea id="inShowRes" required rows="2" placeholder="Результаты и награды..." class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm"></textarea>
            <button type="submit" class="px-6 py-3 rounded-2xl bg-emeraldDeep text-cream text-sm font-bold hover:bg-emeraldHover border border-copper/40 transition">Опубликовать запись</button>
          </form>
        </div>

        <div class="space-y-3">
          <h3 class="text-lg font-bold text-ink">Опубликованные записи (${state.shows.length})</h3>
          ${state.shows.map(s => `
            <div class="liquid-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="font-mono-code text-xs text-copper font-semibold">${escapeHtml(s.date)} · ${escapeHtml(s.city)}</div>
                <div class="font-bold text-ink mt-0.5">${escapeHtml(s.title)}</div>
                <p class="text-xs text-muted mt-1 line-clamp-2">${escapeHtml(s.results)}</p>
              </div>
              <span class="self-start sm:self-center shrink-0 px-3 py-1 rounded-full bg-sand text-xs font-mono-code text-emeraldDeep">${escapeHtml(s.group === 'press' ? 'Пресса' : s.group)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    main.innerHTML = `
      <div class="view-transition liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
        <div>
          <h2 class="text-2xl font-bold text-ink">Контакты и приветствие</h2>
          <p class="text-sm text-muted">Изменения сразу применяются на всех страницах сайта, включая кнопки звонка, WhatsApp и Telegram.</p>
        </div>
        <form onsubmit="submitSettings(event)" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-semibold text-muted mb-1">Телефон</label>
              <input id="cfgPhone" required type="text" value="${escapeHtml(state.settings.phone)}" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted mb-1">Telegram (@ник или телефон)</label>
              <input id="cfgTelegram" type="text" value="${escapeHtml(state.settings.telegram || '')}" placeholder="@emeraldroksi или +7909..." class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted mb-1">Электронная почта</label>
              <input id="cfgEmail" required type="email" value="${escapeHtml(state.settings.email)}" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-muted mb-1">Приветственный текст на главном экране</label>
            <textarea id="cfgWelcome" required rows="3" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm">${escapeHtml(state.settings.welcomeText)}</textarea>
          </div>
          <button type="submit" class="px-6 py-3 rounded-2xl bg-emeraldDeep text-cream text-sm font-bold hover:bg-emeraldHover border border-copper/40 transition">Сохранить изменения</button>
        </form>
      </div>
    `;
  }
}

function changeStatus(id, st) {
  const k = state.kittens.find(x => x.id === id);
  if (!k) return;
  k.status = st;
  renderAdmin();
  showToast(`Статус «${k.name}» изменён на «${st}»`);
}

function openGraduateDialog(id) {
  const k = state.kittens.find(x => x.id === id);
  if (!k) return;
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center"><i class="ph ph-x"></i></button>
    <h3 class="text-2xl font-bold text-ink">Перенос в Архив выпускников</h3>
    <p class="text-sm text-muted mt-2">
      Котёнок <strong>${escapeHtml(k.name)}</strong> исчезнет из свободных котят и автоматически появится в разделе <strong>«Выпускники и Архив»</strong>.
    </p>
    <form onsubmit="confirmGraduate(event, '${escapeHtml(k.id)}')" class="mt-4 space-y-3">
      <label class="block text-xs font-semibold text-ink">В какой город уехал котёнок?</label>
      <input id="gradCity" required type="text" value="г. Калининград" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm" />
      <button type="submit" class="w-full py-3.5 rounded-2xl bg-emeraldDeep text-cream text-sm font-bold hover:bg-emeraldHover transition">
        Подтвердить перенос в Архив
      </button>
    </form>
  `;
  showModal();
}

function confirmGraduate(e, id) {
  e.preventDefault();
  const city = document.getElementById('gradCity').value.trim() || 'г. Калининград';
  const k = state.kittens.find(x => x.id === id);
  if (!k) return;
  k.status = 'Нашёл семью';
  const year = (k.birthDate.match(/\d{4}/) || ['2026'])[0];
  state.archive.unshift({
    name: k.name, date: k.birthDate, year,
    color: `${k.dsx} (${k.colorPlain})`, father: k.father, mother: k.mother, city
  });
  closeModal();
  renderAdmin();
  showToast(`«${k.name}» перенесён в Архив (${city})`);
}

function openAddKittenModal() {
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center"><i class="ph ph-x"></i></button>
    <h3 class="text-2xl font-bold text-ink">Добавить нового котёнка</h3>
    <form onsubmit="submitNewKitten(event)" class="mt-4 space-y-3">
      <input id="nkName" required type="text" placeholder="Кличка котёнка" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm" />
      <div class="grid grid-cols-2 gap-3">
        <select id="nkGender" class="px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm">
          <option value="Кот (1.0)">Кот (1.0)</option>
          <option value="Кошка (0.1)">Кошка (0.1)</option>
        </select>
        <input id="nkBirth" required type="text" value="15.12.2026" class="px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <input id="nkDsx" required type="text" value="DSX 1.0 a" class="px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm" />
        <input id="nkColor" required type="text" value="Голубой" class="px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm" />
      </div>
      <select id="nkCoat" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm">
        <option value="Голый">Голый</option>
        <option value="Велюр">Велюр</option>
        <option value="Флок">Флок</option>
        <option value="Браш">Браш</option>
      </select>
      <textarea id="nkNote" rows="2" class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/20 text-sm">Очень ласковый и ручной малыш, приучен к лотку и когтеточке.</textarea>
      <button type="submit" class="w-full py-3.5 rounded-2xl bg-emeraldDeep text-cream text-sm font-bold hover:bg-emeraldHover transition">
        Опубликовать на сайте
      </button>
    </form>
  `;
  showModal();
}

function submitNewKitten(e) {
  e.preventDefault();
  const coat = document.getElementById('nkCoat').value;
  const coatPhotoMap = {
    'Голый': SPHYNX_PHOTOS.coatNaked,
    'Велюр': SPHYNX_PHOTOS.coatVelour,
    'Флок': SPHYNX_PHOTOS.coatFlock,
    'Браш': SPHYNX_PHOTOS.coatBrush
  };
  const item = {
    id: 'k' + Date.now(),
    name: document.getElementById('nkName').value.trim(),
    gender: document.getElementById('nkGender').value,
    birthDate: document.getElementById('nkBirth').value.trim(),
    dsx: document.getElementById('nkDsx').value.trim(),
    colorPlain: document.getElementById('nkColor').value.trim(),
    coat,
    mother: 'Kukla NatalyDon (окрас n)',
    father: 'Etalon Emerald Roksi (окрас a)',
    status: 'Свободен',
    photo: coatPhotoMap[coat] || SPHYNX_PHOTOS.kitten1,
    note: document.getElementById('nkNote').value.trim()
  };
  state.kittens.unshift(item);
  closeModal();
  renderAdmin();
  showToast(`Котёнок «${item.name}» добавлен на витрину!`);
}

function submitNewShow(e) {
  e.preventDefault();
  const group = document.getElementById('inShowGroup').value;
  state.shows.unshift({
    id: 's' + Date.now(),
    group,
    date: document.getElementById('inShowDate').value.trim(),
    city: document.getElementById('inShowCity').value.trim(),
    title: document.getElementById('inShowTitle').value.trim(),
    judges: 'Экспертная комиссия выставки',
    results: document.getElementById('inShowRes').value.trim()
  });
  state.activeTimelineYear = group;
  e.target.reset();
  renderAdmin();
  showToast('Новость с выставки добавлена!');
}

function submitSettings(e) {
  e.preventDefault();
  state.settings.phone = document.getElementById('cfgPhone').value.trim();
  state.settings.telegram = document.getElementById('cfgTelegram').value.trim();
  state.settings.email = document.getElementById('cfgEmail').value.trim();
  state.settings.welcomeText = document.getElementById('cfgWelcome').value.trim();
  syncContactsAndBadges();
  showToast('Контакты и приветствие обновлены!');
}
