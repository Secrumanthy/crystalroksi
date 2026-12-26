// =========================================================================
// ДВИЖЕНИЕ: ОПТИМИЗИРОВАННЫЙ СКРОЛЛ (БЕЗ LAYOUT THRASHING), ШАПКА И REVEAL
// =========================================================================
let scrollTick = false;
let scrollEpoch = 0;
let lastScrollY = 0;
let lastHeaderTop = -1;
let cachedProtoBarHeight = 40;
let cachedMotionItems = [];
let heroMouseRaf = 0;
let cachedTaglineBox = null;
let cachedTaglineWords = [];
let lastTaglineLitCount = -2;
let activeRevealObserver = null;
let activeMapObserver = null;

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

function applyMotionItemTransform(item) {
  item.el.style.transform = `translate3d(${item.mx.toFixed(1)}px, ${(item.my + item.syOffset).toFixed(1)}px, 0)`;
}

function measureProtoBarHeight() {
  const protoBar = document.getElementById('protoBar');
  cachedProtoBarHeight = protoBar ? Math.round(protoBar.offsetHeight) : 0;
}

function updateHeaderOffset(sy) {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const safeSy = Math.max(0, sy);
  const barVisibleHeight = Math.max(0, cachedProtoBarHeight - safeSy);
  const targetTop = Math.max(10, barVisibleHeight + 8);
  if (targetTop !== lastHeaderTop) {
    header.style.top = `max(${targetTop}px, env(safe-area-inset-top))`;
    lastHeaderTop = targetTop;
  }
}

function updateSmartHeader(sy) {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const safeSy = Math.min(maxScroll, Math.max(0, sy));
  updateHeaderOffset(safeSy);

  const drawer = document.getElementById('mobileNavDrawer');
  const drawerOpen = drawer && !drawer.classList.contains('hidden');

  if (drawerOpen || safeSy < 90) {
    header.classList.remove('is-hidden');
  } else if (safeSy >= maxScroll - 24) {
    // Игнорируем «резиновый» отскок iOS Safari в самом низу страницы
    lastScrollY = safeSy;
    return;
  } else if (safeSy > lastScrollY + 6) {
    header.classList.add('is-hidden');
  } else if (safeSy < lastScrollY - 6) {
    header.classList.remove('is-hidden');
  }
  lastScrollY = safeSy;
}

function initMotion() {
  const reduced = reducedMotionQuery.matches;
  const finePointer = finePointerQuery.matches;

  // Очищаем старые наблюдатели и отложенные кадры при смене страницы
  if (heroMouseRaf) {
    window.cancelAnimationFrame(heroMouseRaf);
    heroMouseRaf = 0;
  }
  if (activeRevealObserver) {
    activeRevealObserver.disconnect();
    activeRevealObserver = null;
  }
  if (activeMapObserver) {
    activeMapObserver.disconnect();
    activeMapObserver = null;
  }

  // Единый реестр параллакса (скролл + мышь не перезаписывают transform друг друга)
  cachedMotionItems = Array.from(document.querySelectorAll('[data-scroll-parallax], [data-mouse-depth]')).map(el => ({
    el,
    scrollFactor: parseFloat(el.dataset.scrollParallax) || 0,
    mouseDepth: parseFloat(el.dataset.mouseDepth) || 0,
    mx: 0,
    my: 0,
    syOffset: 0
  }));
  cachedTaglineBox = document.getElementById('scrollTagline');
  cachedTaglineWords = cachedTaglineBox ? Array.from(cachedTaglineBox.querySelectorAll('.tagline-word')) : [];
  lastTaglineLitCount = -2;
  mapDrawn = false;

  if (!reduced && finePointer) {
    // 3D-наклон карточек с rAF-троттлингом и кэшем геометрии (плавно на 120–1000 Гц мышках и трекпадах)
    document.querySelectorAll('.tilt-card').forEach(card => {
      let cardRect = null;
      let rectEpoch = -1;
      let tiltRaf = 0;
      let lastX = 0;
      let lastY = 0;

      card.addEventListener('mouseenter', () => {
        cardRect = card.getBoundingClientRect();
        rectEpoch = scrollEpoch;
      }, { passive: true });

      card.addEventListener('mousemove', e => {
        lastX = e.clientX;
        lastY = e.clientY;
        if (!tiltRaf) {
          tiltRaf = window.requestAnimationFrame(() => {
            tiltRaf = 0;
            if (!cardRect || rectEpoch !== scrollEpoch) {
              cardRect = card.getBoundingClientRect();
              rectEpoch = scrollEpoch;
            }
            if (!cardRect.width || !cardRect.height) return;
            const x = lastX - cardRect.left;
            const y = lastY - cardRect.top;
            const px = (x / cardRect.width) - 0.5;
            const py = (y / cardRect.height) - 0.5;
            card.style.transform = `perspective(1000px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-3px)`;
            card.style.setProperty('--gx', `${x.toFixed(0)}px`);
            card.style.setProperty('--gy', `${y.toFixed(0)}px`);
          });
        }
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        if (tiltRaf) {
          window.cancelAnimationFrame(tiltRaf);
          tiltRaf = 0;
        }
        cardRect = null;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      }, { passive: true });
    });

    // Параллакс от мыши в Hero с rAF-троттлингом
    const hero = document.getElementById('heroStage');
    if (hero) {
      const depthEls = cachedMotionItems.filter(item => item.mouseDepth && hero.contains(item.el));
      let mouseX = 0;
      let mouseY = 0;

      hero.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!heroMouseRaf && depthEls.length) {
          heroMouseRaf = window.requestAnimationFrame(() => {
            heroMouseRaf = 0;
            const cx = mouseX - window.innerWidth / 2;
            const cy = mouseY - window.innerHeight / 2;
            for (let i = 0; i < depthEls.length; i++) {
              const item = depthEls[i];
              item.mx = cx * item.mouseDepth;
              item.my = cy * item.mouseDepth;
              applyMotionItemTransform(item);
            }
          });
        }
      }, { passive: true });
    }
  }

  activeRevealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    if (reduced) el.classList.add('is-visible');
    else activeRevealObserver.observe(el);
  });

  // Ленивая инициализация карты мира — рисуем только при приближении пользователя к секции
  const mapSection = document.getElementById('graduatesMapSection');
  if (mapSection) {
    activeMapObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          drawDenseWorldMap();
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '550px 0px' });
    activeMapObserver.observe(mapSection);

    // Тихая предзагрузка контуров карты в свободное время браузера (не мешает первому экрану)
    if (!HIGH_RES_WORLD_POLYGONS && !worldAtlasLoading) {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => loadHighResWorldAtlas(false), { timeout: 2500 });
      } else {
        setTimeout(() => loadHighResWorldAtlas(false), 1600);
      }
    }
  }

  measureProtoBarHeight();
  runScrollFrame();
}

function runScrollFrame() {
  scrollEpoch++;
  // Фаза 1: только чтение геометрии (без записей в DOM)
  const sy = window.scrollY || 0;
  const vh = window.innerHeight || 800;
  const reduced = reducedMotionQuery.matches;
  const taglineTop = cachedTaglineBox ? cachedTaglineBox.getBoundingClientRect().top : null;

  // Фаза 2: только запись в DOM
  if (!reduced && cachedMotionItems.length && sy < vh * 1.4) {
    for (let i = 0; i < cachedMotionItems.length; i++) {
      const item = cachedMotionItems[i];
      if (item.scrollFactor) {
        item.syOffset = sy * item.scrollFactor;
        applyMotionItemTransform(item);
      }
    }
  }

  if (cachedTaglineBox && cachedTaglineWords.length) {
    let litCount;
    if (reduced) {
      litCount = cachedTaglineWords.length;
    } else {
      const start = vh * 0.9;
      const end = vh * 0.35;
      const progress = Math.min(1, Math.max(0, (start - taglineTop) / (start - end)));
      litCount = Math.floor(progress * cachedTaglineWords.length);
    }
    if (litCount !== lastTaglineLitCount) {
      for (let i = 0; i < cachedTaglineWords.length; i++) {
        cachedTaglineWords[i].classList.toggle('is-lit', i <= litCount);
      }
      lastTaglineLitCount = litCount;
    }
  }

  updateSmartHeader(sy);
}

// Делегирование кликов для увеличения фото и закрытия мобильного меню по тапу мимо
document.addEventListener('click', (e) => {
  const zoomImg = e.target.closest('img.zoomable-photo');
  if (zoomImg) {
    e.stopPropagation();
    // Если на странице вместо фото стоит замена, большую версию не запрашиваем
    const brokenzoomImg = zoomImg.src.includes('placehold.co');
    openImageLightbox(brokenzoomImg ? zoomImg.src : (zoomImg.dataset.zoomSrc || zoomImg.src), zoomImg.dataset.zoomCaption || zoomImg.alt || '', zoomImg.src);
    return;
  }

  const drawer = document.getElementById('mobileNavDrawer');
  const header = document.getElementById('siteHeader');
  if (drawer && !drawer.classList.contains('hidden') && header && !header.contains(e.target)) {
    closeMobileNav();
  }
});

// Управление с клавиатуры (Esc для закрытия, Enter/Space для зума фото)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (preloaderState.active) return;
    const lb = document.getElementById('imageLightbox');
    if (lb && !lb.classList.contains('hidden')) {
      closeImageLightbox();
      return;
    }
    const mb = document.getElementById('modalBackdrop');
    if (mb && !mb.classList.contains('hidden')) {
      requestCloseModal();
      return;
    }
    closeMobileNav();
  } else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.matches('img.zoomable-photo')) {
    e.preventDefault();
    const img = document.activeElement;
    // Если на странице вместо фото стоит замена, большую версию не запрашиваем
    const brokenimg = img.src.includes('placehold.co');
    openImageLightbox(brokenimg ? img.src : (img.dataset.zoomSrc || img.src), img.dataset.zoomCaption || img.alt || '', img.src);
  }
});

// Блокируем «пробитие» скролла фона в iOS Safari при открытых модалках и лайтбоксе
document.addEventListener('touchmove', (e) => {
  const lb = document.getElementById('imageLightbox');
  if (lb && !lb.classList.contains('hidden')) {
    e.preventDefault();
    return;
  }
  const mb = document.getElementById('modalBackdrop');
  if (mb && !mb.classList.contains('hidden')) {
    const body = document.getElementById('modalBody');
    if (!body || !body.contains(e.target)) {
      e.preventDefault();
    }
  }
}, { passive: false });

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    measureProtoBarHeight();
    const canvas = document.getElementById('worldMapCanvas');
    if (mapDrawn && canvas && canvas.parentElement) {
      const nextWidth = Math.max(320, Math.round(canvas.parentElement.clientWidth || window.innerWidth || 1440));
      // Перерисовываем карту только если реально изменилась ширина (игнорируем скрытие адресной строки на мобильных)
      if (Math.abs(nextWidth - mapMetrics.width) > 2) {
        drawDenseWorldMap();
      }
    }
    updateHeaderOffset(window.scrollY || 0);
  }, 150);
}, { passive: true });

window.addEventListener('scroll', () => {
  if (!scrollTick) {
    window.requestAnimationFrame(() => {
      runScrollFrame();
      scrollTick = false;
    });
    scrollTick = true;
  }
}, { passive: true });
