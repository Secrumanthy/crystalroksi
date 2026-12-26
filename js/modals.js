// =========================================================================
// МОДАЛЬНЫЕ ОКНА (КОТЁНОК, ВИДЕО, ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ)
// =========================================================================
function showModal() {
  document.getElementById('modalBackdrop').classList.remove('hidden');
  syncBodyScrollLock();
}

function closeModal() {
  editorDirty = false;
  document.getElementById('modalBackdrop').classList.add('hidden');
  syncBodyScrollLock();
}

function onModalBackdrop(e) {
  if (e.target.id === 'modalBackdrop') requestCloseModal();
}

function openKittenModal(id) {
  const k = state.kittens.find(x => x.id === id);
  if (!k) return;
  const kittenMsg = `Здравствуйте! Подскажите, пожалуйста, свободен ли котёнок ${k.name} (${k.dsx})?`;
  const waText = encodeURIComponent(kittenMsg);
  const tgUrl = getTelegramUrl(kittenMsg);
  const phoneClean = state.settings.phone.replace(/[^+\d]/g, '');
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center hover:bg-copperSoft z-10">
      <i class="ph ph-x"></i>
    </button>
    <div class="rounded-2xl overflow-hidden h-64 bg-sand mb-5">${safeImg(k.photo, k.name, 'w-full h-full object-cover', { caption: `${k.name} · ${k.dsx} · ${k.coat}` })}</div>
    <div class="flex items-center justify-between font-mono-code text-xs text-emeraldDeep font-semibold">
      <span>${escapeHtml(k.dsx)}</span>
      <span>Д.р. ${escapeHtml(k.birthDate)}</span>
    </div>
    <h3 class="text-3xl font-bold text-ink mt-1">${escapeHtml(k.name)}</h3>
    <div class="text-sm font-semibold text-copper mt-0.5">${escapeHtml(k.colorPlain)} · ${escapeHtml(k.coat)} · ${escapeHtml(k.gender)}</div>
    <p class="text-sm text-muted mt-3 leading-relaxed">${escapeHtml(k.note)}</p>
    <div class="mt-4 p-4 rounded-2xl bg-sand/85 border-l-2 border-copper text-xs space-y-1.5">
      <div><strong class="text-ink">Мама:</strong> <span class="text-muted">${escapeHtml(k.mother)}</span></div>
      <div><strong class="text-ink">Папа:</strong> <span class="text-muted">${escapeHtml(k.father)}</span></div>
      <div><strong class="text-ink">Документы:</strong> <span class="text-muted">Метрика WCF (ФК «РосКош»), ветеринарный паспорт</span></div>
    </div>
    <div class="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      <a href="https://wa.me/${getWhatsAppNumber()}?text=${waText}" target="_blank" rel="noopener noreferrer"
        class="py-3 px-4 rounded-xl bg-emeraldDeep text-cream text-xs font-semibold hover:bg-emeraldHover text-center inline-flex items-center justify-center gap-1.5">
        <i class="ph ph-whatsapp-logo text-copperSoft text-base"></i>
        <span>WhatsApp</span>
      </a>
      <a href="${escapeHtml(tgUrl)}" target="_blank" rel="noopener noreferrer"
        class="py-3 px-4 rounded-xl bg-surface text-emeraldDeep border border-emeraldDeep/25 text-xs font-semibold hover:bg-emeraldDeep hover:text-cream transition text-center inline-flex items-center justify-center gap-1.5">
        <i class="ph ph-telegram-logo text-base"></i>
        <span>Telegram</span>
      </a>
      <a href="tel:${escapeHtml(phoneClean)}"
        class="py-3 px-4 rounded-xl bg-copperSoft text-copper text-xs font-semibold hover:bg-copper hover:text-white transition text-center inline-flex items-center justify-center gap-1.5">
        <i class="ph ph-phone text-base"></i>
        <span>Позвонить</span>
      </a>
    </div>
  `;
  showModal();
}

function openVideoModal(id) {
  const v = state.videos.find(x => x.id === id);
  if (!v) return;
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center hover:bg-copperSoft">
      <i class="ph ph-x"></i>
    </button>
    <div class="font-mono-code text-xs text-copper font-semibold">${escapeHtml(v.source)} · ${escapeHtml(v.date)}</div>
    <h3 class="text-2xl font-bold text-ink mt-1 mb-4">${escapeHtml(v.title)}</h3>
    ${videoEmbedUrl(v.url) ? `<iframe src="${videoEmbedUrl(v.url)}" title="${escapeHtml(v.title)}" class="w-full aspect-video rounded-2xl bg-ink" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>` : `<div class="rounded-2xl bg-sand p-8 text-center text-sm text-muted">Ссылка на видео пока не добавлена.</div>`}
    ${/^https?:\/\//i.test(v.url || '') ? `<a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="inline-block mt-3 text-sm underline text-emeraldDeep">Открыть на сайте видео</a>` : ''}
    <p class="text-sm text-muted mt-4 leading-relaxed">${escapeHtml(v.desc)}</p>
  `;
  showModal();
}

function openPrivacyModal() {
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center hover:bg-copperSoft">
      <i class="ph ph-x"></i>
    </button>
    <h3 class="text-2xl sm:text-3xl font-bold text-ink mt-1 pr-10">Конфиденциальность</h3>
    <div class="mt-4 space-y-3 text-sm text-muted leading-relaxed">
      <p>На сайте нет форм и регистрации, мы не просим оставлять персональные данные. Связаться с питомником можно по телефону, почте или в мессенджере: тогда действуют правила выбранного сервиса.</p>
      <p>Браузер запоминает на вашем устройстве, что вы закрыли это уведомление и уже видели заставку.</p>
      <p>Шрифты, значки и часть фотографий загружаются со сторонних серверов, которые при этом получают ваш IP-адрес.</p>
    </div>
    <button onclick="closeModal()" class="mt-6 w-full py-3 rounded-xl bg-emeraldDeep text-cream text-xs font-semibold hover:bg-emeraldHover transition">
      Понятно, закрыть
    </button>
  `;
  showModal();
}
