// =========================================================================
// КАБИНЕТ ОКСАНЫ (АДМИНКА)
// =========================================================================
// =========================================================================
// КАБИНЕТ ОКСАНЫ: один редактор для всех разделов
// =========================================================================
const STATUSES = ['Свободен', 'Резерв', 'Нашёл семью'];
const F = (key, label, type = 'text', extra = {}) => ({ key, label, type, ...extra });

const SECTIONS = {
  kittens: { tab: 'Котята', icon: 'ph-paw-print', one: 'котёнка', title: i => i.name, sub: i => `${i.status} · ${i.dsx}`,
    fields: [F('name', 'Кличка', 'text', { req: true }), F('photo', 'Фото', 'image'), F('status', 'Статус', 'select', { options: STATUSES }),
      F('gender', 'Пол', 'select', { options: ['Кот (1.0)', 'Кошка (0.1)'] }), F('birthDate', 'Дата рождения'), F('dsx', 'Код окраса DSX'),
      F('colorPlain', 'Окрас словами'), F('coat', 'Тип покрова', 'select', { options: ['Голый', 'Велюр', 'Флок', 'Браш'] }),
      F('mother', 'Мама'), F('father', 'Папа'), F('note', 'Описание', 'area')] },
  breeders: { tab: 'Производители', icon: 'ph-cat', one: 'производителя', title: i => i.name, sub: i => i.dsx,
    fields: [F('name', 'Кличка', 'text', { req: true }), F('photo', 'Фото', 'image'), F('role', 'Роль (кот или кошка)'), F('dsx', 'Код окраса DSX'),
      F('birth', 'Дата рождения'), F('parents', 'Линия, родители'), F('titles', 'Титулы', 'area')] },
  retired: { tab: 'На отдыхе', icon: 'ph-heart', one: 'животное', title: i => i.name, sub: i => i.dsx,
    fields: [F('name', 'Кличка', 'text', { req: true }), F('photo', 'Фото', 'image'), F('dsx', 'Код окраса DSX'), F('achievements', 'Достижения', 'area')] },
  archive: { tab: 'Выпускники', icon: 'ph-house-line', one: 'выпускника', title: i => i.name, sub: i => `${i.date} · ${i.city}`,
    fields: [F('name', 'Кличка', 'text', { req: true }), F('date', 'Дата рождения (с годом)', 'text', { req: true }), F('color', 'Окрас'),
      F('city', 'Город'), F('mother', 'Мама'), F('father', 'Папа')] },
  shows: { tab: 'Новости и выставки', icon: 'ph-trophy', one: 'запись', title: i => i.title, sub: i => i.date,
    fields: [F('title', 'Заголовок', 'text', { req: true }), F('date', 'Дата', 'text', { req: true }), F('city', 'Город'),
      F('group', 'Вкладка', 'select', { options: ['2027', '2026', '2025', '2024', '2023', 'press'], names: { press: 'Журнал / пресса' } }),
      F('photo', 'Фото', 'image'), F('results', 'Коротко о главном', 'area', { req: true }), F('judges', 'Судьи или организатор'),
      F('story', 'Подробный рассказ (абзацы через пустую строку)', 'paragraphs')] },
  videos: { tab: 'Видео', icon: 'ph-video', one: 'видео', title: i => i.title, sub: i => i.url ? i.date : 'ссылка не добавлена',
    fields: [F('title', 'Название', 'text', { req: true }), F('url', 'Ссылка из VK Видео или Rutube', 'url', { req: true }),
      F('photo', 'Обложка', 'image'), F('date', 'Дата'), F('duration', 'Длительность'), F('desc', 'Описание', 'area')] },
  reviews: { tab: 'Отзывы', icon: 'ph-chat-circle', one: 'отзыв', title: i => `${i.petName} · ${i.owner}`, sub: i => i.city,
    fields: [F('petName', 'Кличка питомца', 'text', { req: true }), F('owner', 'Кто написал'), F('photo', 'Фото', 'image'), F('city', 'Город'),
      F('year', 'Подпись (например: Выпускник 2026)'), F('coat', 'Окрас'), F('text', 'Текст отзыва', 'area', { req: true })] },
  faq: { tab: 'Вопросы', icon: 'ph-question', one: 'вопрос', atEnd: true, title: i => i.q, sub: i => i.a,
    fields: [F('q', 'Вопрос', 'text', { req: true }), F('a', 'Ответ', 'area', { req: true })] }
};

const SETTINGS_FIELDS = [
  F('welcomeText', 'Приветствие на главном экране', 'area', { req: true }), F('heroPhoto', 'Главное фото', 'image'),
  F('breeder', 'Имя заводчика', 'text', { req: true }), F('portraitPhoto', 'Портрет заводчика', 'image'), F('quote', 'Цитата «От заводчика»', 'area'),
  F('tagline', 'Крупная фраза о породе', 'area'), F('certPhoto', 'Скан сертификата WCF', 'image'),
  F('phone', 'Телефон', 'text', { req: true }), F('telegram', 'Telegram (@ник или телефон)'), F('email', 'Почта'), F('city', 'Адрес'), F('club', 'Клуб')
];

let pendingImages = {};
let editorDirty = false;
let adminFilter = '';

function switchAdminTab(tab) {
  state.adminTab = tab;
  adminFilter = '';
  renderAdmin();
}

function renderAdmin() {
  syncContactsAndBadges();
  const main = document.getElementById('adminMain');
  const tabs = document.getElementById('adminTabs');
  if (!main || !tabs) return;
  const all = [...Object.entries(SECTIONS), ['texts', { tab: 'Тексты и фото', icon: 'ph-pencil-simple' }]];
  tabs.innerHTML = all.map(([id, s]) => `
    <button type="button" onclick="switchAdminTab('${id}')"
      class="p-4 rounded-2xl text-left border font-bold text-sm ${state.adminTab === id ? 'bg-emeraldDeep text-cream border-copper/50' : 'bg-surface text-ink border-ink/10'}">
      <i class="ph ${s.icon} text-2xl mb-1 block"></i>${s.tab}
    </button>`).join('');

  if (state.adminTab === 'texts') {
    pendingImages = {};
    main.innerHTML = `
      <form onsubmit="saveSettings(event)" class="liquid-glass rounded-3xl p-5 sm:p-8 space-y-4">
        <h2 class="text-2xl font-bold text-ink">Тексты и фото сайта</h2>
        ${SETTINGS_FIELDS.map(f => fieldMarkup(f, state.settings[f.key])).join('')}
        <button type="submit" class="w-full py-4 rounded-2xl bg-emeraldDeep text-cream font-bold">Сохранить</button>
      </form>`;
    return;
  }

  const sec = SECTIONS[state.adminTab];
  main.innerHTML = `
    <button type="button" onclick="openEditor('${state.adminTab}')" class="w-full py-4 rounded-2xl bg-emeraldDeep text-cream font-bold mb-3">
      <i class="ph ph-plus-circle"></i> Добавить ${sec.one}
    </button>
    <input type="search" placeholder="Найти в списке..." oninput="adminFilter = this.value; renderAdminList()"
      class="w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm mb-3" />
    <div id="adminList" class="space-y-3"></div>`;
  renderAdminList();
}

function renderAdminList() {
  const key = state.adminTab;
  const sec = SECTIONS[key];
  const box = document.getElementById('adminList');
  if (!box) return;
  const q = normalizeSearchText(adminFilter.trim());
  const items = state[key].filter(i => !q || normalizeSearchText(`${sec.title(i)} ${sec.sub(i)}`).includes(q));
  box.innerHTML = items.map(i => `
    <div class="bg-surface rounded-2xl p-4 border border-ink/10 flex flex-col sm:flex-row sm:items-center gap-3">
      ${i.photo ? `<img src="${escapeHtml(i.photo)}" alt="" loading="lazy" class="w-16 h-16 rounded-xl object-cover shrink-0" />` : ''}
      <div class="min-w-0 flex-1">
        <div class="font-bold text-ink">${escapeHtml(sec.title(i))}</div>
        <div class="text-xs text-muted truncate">${escapeHtml(sec.sub(i))}</div>
      </div>
      <div class="flex flex-wrap gap-2">
        ${key === 'kittens' && i.status !== 'Нашёл семью' ? `<button type="button" onclick="openGraduateDialog('${escapeHtml(i.id)}')" class="px-4 py-3 rounded-xl bg-copperSoft text-copper text-sm font-bold">Нашёл дом</button>` : ''}
        <button type="button" onclick="openEditor('${key}', '${escapeHtml(i.id)}')" class="px-4 py-3 rounded-xl bg-sand text-ink text-sm font-bold">Изменить</button>
        <button type="button" onclick="deleteItem('${key}', '${escapeHtml(i.id)}')" class="px-4 py-3 rounded-xl border border-ink/15 text-sm font-bold text-copper">Удалить</button>
      </div>
    </div>`).join('') || '<p class="text-center text-sm text-muted py-6">Здесь пока ничего нет.</p>';
}

function fieldMarkup(f, value) {
  const cls = 'w-full px-4 py-3 rounded-2xl bg-surface border border-ink/15 text-sm';
  const req = f.req ? 'required' : '';
  const label = `<span class="block text-xs font-semibold text-muted mb-1">${f.label}${f.req ? ' *' : ''}</span>`;
  if (f.type === 'image') {
    return `<div>${label}
      <img id="prev_${f.key}" src="${escapeHtml(value || '')}" alt="" class="${value ? '' : 'hidden'} w-32 h-32 object-cover rounded-xl mb-2" />
      <div class="flex flex-wrap items-center gap-2">
        <input type="file" accept="image/*" onchange="pickImage(this, '${f.key}')" class="text-sm max-w-full" />
        <button type="button" onclick="removeImage('${f.key}')" class="text-xs underline text-copper">Убрать фото</button>
      </div></div>`;
  }
  if (f.type === 'select') {
    const opts = value && !f.options.includes(value) ? [value, ...f.options] : f.options;
    return `<label class="block">${label}<select name="${f.key}" class="${cls}">${opts.map(o =>
      `<option value="${escapeHtml(o)}" ${o === value ? 'selected' : ''}>${escapeHtml((f.names && f.names[o]) || o)}</option>`).join('')}</select></label>`;
  }
  if (f.type === 'area' || f.type === 'paragraphs') {
    const text = Array.isArray(value) ? value.join('\n\n') : (value || '');
    return `<label class="block">${label}<textarea name="${f.key}" rows="${f.type === 'paragraphs' ? 8 : 3}" ${req} class="${cls}">${escapeHtml(text)}</textarea></label>`;
  }
  return `<label class="block">${label}<input name="${f.key}" type="${f.type}" value="${escapeHtml(value || '')}" ${req} class="${cls}" /></label>`;
}

// Фото с телефона весит несколько мегабайт, поэтому уменьшаем до 1600 px
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k);
      c.height = Math.round(img.naturalHeight * k);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.84));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
    img.src = url;
  });
}

let imageJobs = [];
function pickImage(input, key) {
  const file = input.files[0];
  if (!file) return;
  editorDirty = true;
  imageJobs.push(compressImage(file).then(data => {
    pendingImages[key] = data;
    const prev = document.getElementById('prev_' + key);
    if (prev) { prev.src = data; prev.classList.remove('hidden'); }
  }).catch(() => {
    input.value = '';
    showToast('Это фото открыть не получилось. Сохраните его в JPG и попробуйте снова.');
  }));
}

function removeImage(key) {
  editorDirty = true;
  pendingImages[key] = '';
  const prev = document.getElementById('prev_' + key);
  if (prev) prev.classList.add('hidden');
}

async function readForm(form, fields) {
  await Promise.all(imageJobs);
  imageJobs = [];
  const out = {};
  fields.forEach(f => {
    if (f.type === 'image') {
      if (f.key in pendingImages) out[f.key] = pendingImages[f.key];
      return;
    }
    const v = (form.elements[f.key].value || '').trim();
    out[f.key] = f.type === 'paragraphs' ? v.split(/\n\s*\n/).filter(Boolean) : v;
  });
  return out;
}

function openEditor(key, id) {
  const sec = SECTIONS[key];
  const item = state[key].find(x => x.id === id) || {};
  pendingImages = {};
  imageJobs = [];
  document.getElementById('modalBody').innerHTML = `
    <button type="button" onclick="requestCloseModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center"><i class="ph ph-x"></i></button>
    <h3 class="text-2xl font-bold text-ink mb-4 pr-10">${id ? 'Изменить' : 'Добавить'} ${sec.one}</h3>
    <form onsubmit="saveItem(event, '${key}', '${escapeHtml(id || '')}')" oninput="editorDirty = true" class="space-y-3">
      ${sec.fields.map(f => fieldMarkup(f, item[f.key])).join('')}
      <button type="submit" class="w-full py-4 rounded-2xl bg-emeraldDeep text-cream font-bold">Сохранить</button>
    </form>`;
  editorDirty = false;
  showModal();
  document.getElementById('modalBody').scrollTop = 0;
}

function requestCloseModal() {
  if (editorDirty && !confirm('Закрыть без сохранения?')) return;
  closeModal();
}

async function saveItem(e, key, id) {
  e.preventDefault();
  const sec = SECTIONS[key];
  const data = await readForm(e.target, sec.fields);
  if (key === 'videos' && !/^https?:\/\//i.test(data.url)) return showToast('Ссылка должна начинаться с https://');
  if (key === 'archive') data.year = (data.date.match(/\d{4}/) || [''])[0];
  const item = state[key].find(x => x.id === id);
  if (item) Object.assign(item, data);
  else state[key][sec.atEnd ? 'push' : 'unshift']({ id: newId(), ...data });
  if (key === 'shows') state.activeTimelineYear = data.group;
  closeModal();
  renderAdmin();
  if (await saveDemoData()) showToast('Сохранено');
}

async function deleteItem(key, id) {
  const item = state[key].find(x => x.id === id);
  if (!item || !confirm(`Удалить «${SECTIONS[key].title(item)}»? Вернуть будет нельзя.`)) return;
  state[key] = state[key].filter(x => x.id !== id);
  renderAdmin();
  if (await saveDemoData()) showToast('Удалено');
}

async function saveSettings(e) {
  e.preventDefault();
  Object.assign(state.settings, await readForm(e.target, SETTINGS_FIELDS));
  renderAdmin();
  if (await saveDemoData()) showToast('Сохранено');
}

function changeStatus(id, st) {
  const k = state.kittens.find(x => x.id === id);
  if (!k) return;
  k.status = st;
  saveDemoData();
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
  saveDemoData();
  closeModal();
  renderAdmin();
  showToast(`«${k.name}» перенесён в Архив (${city})`);
}
