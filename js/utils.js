// =========================================================================
// ДЕМО: изменения из кабинета хранятся только в этом браузере (IndexedDB)
// =========================================================================
const DEMO_KEY = 'emerald_roksi_demo_v1';
const DEMO_FIELDS = ['settings', 'kittens', 'breeders', 'retired', 'archive', 'shows', 'videos', 'reviews', 'faq'];

let idCounter = 0;
const newId = () => 'n' + Date.now().toString(36) + (++idCounter);

function idb(mode, action) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('emerald_roksi', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('demo');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('demo', mode);
      const req = action(tx.objectStore('demo'));
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}

const snapshot = () => Object.fromEntries(DEMO_FIELDS.map(f => [f, state[f]]));

async function saveDemoData() {
  try {
    await idb('readwrite', s => s.put(snapshot(), DEMO_KEY));
    return true;
  } catch (e) {
    showToast('Не получилось сохранить: возможно, в браузере не хватает места');
    return false;
  }
}

function applyData(data) {
  DEMO_FIELDS.forEach(f => {
    if (f === 'settings' && data.settings) Object.assign(state.settings, data.settings);
    else if (Array.isArray(data[f])) state[f] = data[f];
  });
  ensureIds();
}

// id нужны для кнопок «Изменить» и «Удалить»; чужие значения заменяем
function ensureIds() {
  DEMO_FIELDS.filter(f => f !== 'settings').forEach(f => state[f].forEach(i => {
    if (!/^[\w-]+$/.test(i.id || '')) i.id = newId();
  }));
}

async function loadDemoData() {
  ensureIds();
  try {
    const data = await Promise.race([
      idb('readonly', s => s.get(DEMO_KEY)),
      new Promise(r => setTimeout(r, 1500))
    ]) || JSON.parse(localStorage.getItem(DEMO_KEY));
    if (data) applyData(data);
  } catch (e) {}
}

async function resetDemoData() {
  if (!confirm('Вернуть всё, как было? Все ваши изменения удалятся.')) return;
  try { localStorage.removeItem(DEMO_KEY); await idb('readwrite', s => s.delete(DEMO_KEY)); } catch (e) {}
  location.reload();
}

function exportDemoData() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot())], { type: 'application/json' }));
  a.download = 'emerald-roksi-kopiya.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importDemoData(input) {
  const file = input.files[0];
  input.value = '';
  if (!file || !confirm('Заменить всё на данные из копии?')) return;
  try {
    applyData(JSON.parse(await file.text()));
  } catch (e) {
    return showToast('Это не похоже на копию сайта');
  }
  renderAdmin();
  if (await saveDemoData()) showToast('Копия загружена');
}

function videoEmbedUrl(url) {
  let m = String(url || '').match(/^https?:\/\/(?:www\.)?rutube\.ru\/(?:video|shorts)\/([a-f0-9]{16,})/i);
  if (m) return `https://rutube.ru/play/embed/${m[1]}`;
  m = String(url || '').match(/^https?:\/\/(?:www\.|m\.)?(?:vk\.com|vk\.ru|vkvideo\.ru)\/(?:.*?[/=])?(?:video|clip)(-?\d+)_(\d+)/i);
  return m ? `https://vk.com/video_ext.php?oid=${m[1]}&id=${m[2]}` : '';
}

// =========================================================================
// УТИЛИТЫ И ЛАЙТБОКС ПРОСМОТРА ФОТОГРАФИЙ
// =========================================================================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatFreeLabel(count) {
  return (count % 10 === 1 && count % 100 !== 11)
    ? `${count} свободен`
    : `${count} свободны`;
}

function getWhatsAppNumber() {
  const digits = (state.settings.phone || '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('8')) return '7' + digits.slice(1);
  if (digits.length === 10) return '7' + digits;
  return digits || '79097775026';
}

function getTelegramUrl(prefillText = '') {
  const raw = (state.settings.telegram || '').trim();
  let base = '';
  if (raw && !/^[+\d\s()-]+$/.test(raw)) {
    const username = raw
      .replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '')
      .replace(/^@/, '')
      .split(/[/?#]/)[0]
      .trim();
    base = username ? `https://t.me/${encodeURIComponent(username)}` : `https://t.me/+${getWhatsAppNumber()}`;
  } else {
    const digits = (raw || state.settings.phone || '').replace(/\D/g, '');
    const normalized = (digits.length === 11 && digits.startsWith('8'))
      ? '7' + digits.slice(1)
      : (digits.length === 10 ? '7' + digits : (digits || getWhatsAppNumber()));
    base = `https://t.me/+${normalized}`;
  }
  return prefillText ? `${base}?text=${encodeURIComponent(prefillText)}` : base;
}

// Нормализация похожих кириллических/латинских букв (а/a, е/e и др.) для точного поиска по кодам DSX
function normalizeSearchText(str) {
  const lookalikes = {
    'а': 'a', 'е': 'e', 'ё': 'e', 'о': 'o', 'с': 'c',
    'р': 'p', 'х': 'x', 'к': 'k', 'м': 'm', 'т': 't'
  };
  return String(str ?? '')
    .toLowerCase()
    .replace(/[аеёосрхкмт]/g, ch => lookalikes[ch] || ch);
}

function upgradePhotoForZoom(src) {
  if (!src) return '';
  if (src.includes('images.pexels.com')) {
    return src.replace(/([?&])w=\d+/i, '$1w=1800');
  }
  return src;
}

function showToast(msg) {
  const dock = document.getElementById('toastDock');
  if (!dock) return;
  const el = document.createElement('div');
  el.className = 'bg-emeraldDeep text-cream px-4 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-2 pointer-events-auto view-transition border border-copper/40';
  el.innerHTML = `<i class="ph ph-check-circle text-copperSoft text-lg"></i><span>${escapeHtml(msg)}</span>`;
  dock.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

function safeImg(src, alt, cls = 'w-full h-full object-cover', options = {}) {
  const eager = Boolean(options.eager);
  const zoomable = options.zoomable !== false;
  const safeAlt = escapeHtml(alt || 'Донской сфинкс Emerald Roksi');
  const safeCaption = escapeHtml(options.caption || alt || 'Донской сфинкс Emerald Roksi');
  const zoomSrc = escapeHtml(upgradePhotoForZoom(src));
  const loadAttrs = eager ? 'loading="eager" fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  const zoomAttrs = zoomable
    ? `tabindex="0" role="button" aria-label="Увеличить фото: ${safeAlt}" data-zoom-src="${zoomSrc}" data-zoom-caption="${safeCaption}"`
    : '';
  src = src || 'https://placehold.co/900x1100/EFEAE2/2F483E?text=Emerald+Roksi+DSX';
  const finalCls = zoomable ? `${cls} zoomable-photo` : cls;
  return `<img src="${escapeHtml(src)}" alt="${safeAlt}" ${loadAttrs} ${zoomAttrs} onerror="this.onerror=null;this.src='https://placehold.co/900x1100/EFEAE2/2F483E?text=Emerald+Roksi+DSX';" class="${finalCls}" />`;
}

function syncBodyScrollLock() {
  const modalOpen = !document.getElementById('modalBackdrop').classList.contains('hidden');
  const lightboxOpen = !document.getElementById('imageLightbox').classList.contains('hidden');
  const preloaderEl = document.getElementById('sitePreloader');
  const preloaderOpen = preloaderEl && !preloaderEl.classList.contains('is-done');
  document.documentElement.classList.toggle('is-locked', Boolean(modalOpen || lightboxOpen || preloaderOpen));
}

function openImageLightbox(src, caption = '', preview = '') {
  const lb = document.getElementById('imageLightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!lb || !img || !cap) return;

  const full = upgradePhotoForZoom(src);
  img.dataset.currentSrc = full;
  img.style.opacity = '1';
  // Сразу показываем то фото, что уже загружено на странице
  img.src = preview || full;
  // Крупную версию подставляем, только когда она скачалась. Если не скачается, остаётся обычная
  if (preview && preview !== full) {
    const big = new Image();
    big.onload = () => { if (img.dataset.currentSrc === full) img.src = full; };
    big.src = full;
  }
  img.alt = caption || 'Увеличенное фото';

  if (caption) {
    cap.textContent = caption;
    cap.classList.remove('hidden');
  } else {
    cap.textContent = '';
    cap.classList.add('hidden');
  }
  lb.classList.remove('hidden');
  syncBodyScrollLock();
}

function closeImageLightbox() {
  const lb = document.getElementById('imageLightbox');
  if (!lb) return;
  lb.classList.add('hidden');
  syncBodyScrollLock();
}

function onLightboxBackdrop(e) {
  closeImageLightbox();
}

function initCookieBanner() {
  try {
    if (!localStorage.getItem('emerald_roksi_cookie_ok')) {
      const banner = document.getElementById('cookieBanner');
      if (banner) banner.classList.remove('hidden');
    }
  } catch (e) {
    const banner = document.getElementById('cookieBanner');
    if (banner) banner.classList.remove('hidden');
  }
}

function acceptCookies() {
  try {
    localStorage.setItem('emerald_roksi_cookie_ok', '1');
  } catch (e) {}
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.add('hidden');
}

function syncContactsAndBadges() {
  const freeCount = state.kittens.filter(k => k.status === 'Свободен').length;
  const onShowcase = state.kittens.filter(k => k.status !== 'Нашёл семью').length;

  const c1 = document.getElementById('navKittenCount');
  const c2 = document.getElementById('mobileKittenCount');
  const c3 = document.getElementById('admKittenStat');
  if (c1) c1.textContent = freeCount;
  if (c2) c2.textContent = freeCount;
  if (c3) c3.textContent = `${onShowcase} на витрине`;

  const phoneClean = state.settings.phone.replace(/[^+\d]/g, '');
  const hLink = document.getElementById('headerPhoneLink');
  const hText = document.getElementById('headerPhoneText');
  const mLink = document.getElementById('mobilePhoneLink');
  const mText = document.getElementById('mobilePhoneText');
  if (hLink) hLink.href = `tel:${phoneClean}`;
  if (hText) hText.textContent = state.settings.phone;
  if (mLink) mLink.href = `tel:${phoneClean}`;
  if (mText) mText.textContent = state.settings.phone;

  const fOwner = document.getElementById('footerOwner');
  const fCity = document.getElementById('footerCity');
  const fPhone = document.getElementById('footerPhone');
  const fEmail = document.getElementById('footerEmail');
  if (fOwner) fOwner.textContent = state.settings.breeder;
  if (fCity) fCity.textContent = state.settings.city;
  if (fPhone) fPhone.textContent = state.settings.phone;
  if (fEmail) fEmail.textContent = state.settings.email;
}

function switchMode(mode) {
  state.mode = mode;
  const site = document.getElementById('siteShell');
  const admin = document.getElementById('adminShell');
  const bSite = document.getElementById('modeBtnSite');
  const bAdm = document.getElementById('modeBtnAdmin');

  closeMobileNav();
  if (mode === 'admin' && typeof skipSitePreloader === 'function') {
    skipSitePreloader(true);
  }

  if (mode === 'site') {
    site.classList.remove('hidden');
    admin.classList.add('hidden');
    bSite.className = 'px-3.5 py-1 rounded-full font-semibold transition bg-cream text-ink shadow-sm';
    bAdm.className = 'px-3.5 py-1 rounded-full font-semibold transition text-cream/85 hover:text-white flex items-center gap-1.5';
    renderPage();
    measureProtoBarHeight();
    updateHeaderOffset(window.scrollY || 0);
  } else {
    site.classList.add('hidden');
    admin.classList.remove('hidden');
    bAdm.className = 'px-3.5 py-1 rounded-full font-semibold transition bg-cream text-ink shadow-sm flex items-center gap-1.5';
    bSite.className = 'px-3.5 py-1 rounded-full font-semibold transition text-cream/85 hover:text-white';
    renderAdmin();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const btn = document.getElementById('mobileNavBtn');
  if (!drawer) return;
  const isNowHidden = drawer.classList.toggle('hidden');
  if (btn) btn.setAttribute('aria-expanded', String(!isNowHidden));
  updateSmartHeader(window.scrollY || 0);
}

function closeMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const btn = document.getElementById('mobileNavBtn');
  if (drawer && !drawer.classList.contains('hidden')) {
    drawer.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}

const PAGES = ['home', 'kittens', 'breeders', 'archive', 'retired', 'videos', 'contacts'];

function pageFromHash() {
  const id = location.hash.slice(1);
  return PAGES.includes(id) ? id : 'home';
}

// Переход по клику: добавляем запись в историю, чтобы работала кнопка «Назад»
function navigate(page) {
  if (page !== pageFromHash()) {
    history.pushState(null, '', page === 'home' ? location.pathname + location.search : '#' + page);
  }
  showPage(page);
}

window.addEventListener('popstate', () => {
  closeModal();
  closeImageLightbox();
  closeMobileNav();
  showPage(pageFromHash());
});

function showPage(page) {
  state.page = page;
  document.querySelectorAll('.nav-pill').forEach(btn => {
    if (btn.dataset.nav === page) {
      btn.className = 'nav-pill px-3 py-2 rounded-full transition bg-emeraldDeep text-cream border border-copper/40 shadow-sm flex items-center gap-1.5';
    } else {
      btn.className = 'nav-pill px-3 py-2 rounded-full transition text-muted hover:text-ink hover:bg-sand/70 flex items-center gap-1.5';
    }
  });
  document.querySelectorAll('.mobile-nav-item').forEach(btn => {
    const isFlex = btn.dataset.mobileNav === 'kittens';
    const layout = isFlex ? 'flex justify-between items-center' : '';
    if (btn.dataset.mobileNav === page) {
      btn.className = `mobile-nav-item w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition bg-emeraldDeep text-cream ${layout}`;
    } else {
      btn.className = `mobile-nav-item w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition text-ink hover:bg-sand/80 ${layout}`;
    }
  });
  renderPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPage() {
  syncContactsAndBadges();
  const main = document.getElementById('siteMain');
  if (!main) return;
  switch (state.page) {
    case 'home': main.innerHTML = renderHome(); break;
    case 'kittens': main.innerHTML = renderKittens(); break;
    case 'breeders': main.innerHTML = renderBreeders(); break;
    case 'archive': main.innerHTML = renderArchive(); break;
    case 'retired': main.innerHTML = renderRetired(); break;
    case 'videos': main.innerHTML = renderVideos(); break;
    case 'contacts': main.innerHTML = renderContacts(); break;
  }
  initMotion();
}
