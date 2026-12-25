// =========================================================================
// МОДАЛЬНЫЕ ОКНА (КОТЁНОК, ВИДЕО, ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ)
// =========================================================================
function showModal() {
  document.getElementById('modalBackdrop').classList.remove('hidden');
  syncBodyScrollLock();
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
  syncBodyScrollLock();
}

function onModalBackdrop(e) {
  if (e.target.id === 'modalBackdrop') closeModal();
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
    <div class="rounded-2xl bg-ink text-cream aspect-video flex flex-col items-center justify-center p-6 text-center">
      <i class="ph-fill ph-play-circle text-5xl text-copperSoft mb-2"></i>
      <div class="text-sm font-semibold">Плеер видеосюжета (${escapeHtml(v.duration)})</div>
      <p class="text-xs text-cream/70 mt-1">В рабочей версии здесь воспроизводится ролик из VK Видео или Rutube.</p>
    </div>
    <p class="text-sm text-muted mt-4 leading-relaxed">${escapeHtml(v.desc)}</p>
  `;
  showModal();
}

function openPrivacyModal() {
  document.getElementById('modalBody').innerHTML = `
    <button onclick="closeModal()" aria-label="Закрыть" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-sand text-ink flex items-center justify-center hover:bg-copperSoft">
      <i class="ph ph-x"></i>
    </button>
    <div class="font-mono-code text-xs text-copper uppercase tracking-wider font-semibold">Редакция от [Дата публикации] · 152-ФЗ РФ</div>
    <h3 class="text-2xl sm:text-3xl font-bold text-ink mt-1">Политика обработки персональных данных и использования cookie</h3>
    <div class="mt-4 space-y-3 text-sm text-muted leading-relaxed">
      <p><strong class="text-ink">1. Общие положения и оператор.</strong> Настоящая Политика составлена в соответствии с Федеральным законом РФ от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки и защиты данных на сайте <span class="text-emeraldDeep font-semibold">crystalroksi.ru</span> (питомник «Emerald Roksi / Crystal Roksi»).<br />
      Оператор: <span class="text-ink font-medium">Бойко Оксана [Отчество]</span>, статус: <span class="text-ink font-medium">[физическое лицо / самозанятая / ИП]</span>, ИНН: <span class="text-ink font-medium">[ИНН Оксаны]</span>, адрес: <span class="text-ink font-medium">[Город, область / почтовый адрес для обращений]</span>.</p>

      <p><strong class="text-ink">2. Какие данные обрабатываются.</strong> Сайт не собирает паспортные данные, платёжные реквизиты и биометрию. Пользователь может добровольно передать через форму обратной связи или мессенджеры: имя, номер телефона, адрес электронной почты, ник в мессенджере и текст сообщения.</p>

      <p><strong class="text-ink">3. Цели и способы обработки.</strong> Данные используются исключительно для обратной связи, консультации о породе донской сфинкс, ответа о наличии котят и согласования их передачи. Действия с данными: сбор, запись, систематизация, хранение, уточнение и удаление (автоматизированным и неавтоматизированным способами).</p>

      <p><strong class="text-ink">4. Файлы cookie и технические данные.</strong> На сайте используются необходимые технические файлы cookie и локальное хранилище браузера (например, для сохранения вашего выбора о согласии с уведомлением о cookie). В случае подключения сервисов веб-аналитики (например, <span class="text-ink font-medium">[Яндекс.Метрика — если будет подключена]</span>) могут обрабатываться обезличенные данные: IP-адрес, тип браузера и устройства.</p>

      <p><strong class="text-ink">5. Сроки хранения и передача третьим лицам.</strong> Персональные данные хранятся до достижения целей обратной связи или до момента отзыва согласия пользователем (но не более <span class="text-ink font-medium">[например, 1 года]</span> после последнего обращения). Данные не передаются третьим лицам, за исключением случаев, предусмотренных законом РФ.</p>

      <p><strong class="text-ink">6. Права пользователя и отзыв согласия.</strong> Пользователь вправе запросить уточнение, блокировку или удаление своих данных, а также отозвать согласие на обработку, направив письмо на <span class="text-emeraldDeep font-semibold">${escapeHtml(state.settings.email)}</span> или позвонив по телефону <span class="text-emeraldDeep font-semibold">${escapeHtml(state.settings.phone)}</span>.</p>
    </div>
    <button onclick="closeModal()" class="mt-6 w-full py-3 rounded-xl bg-emeraldDeep text-cream text-xs font-semibold hover:bg-emeraldHover transition">
      Понятно, закрыть
    </button>
  `;
  showModal();
}
