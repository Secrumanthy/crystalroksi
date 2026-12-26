// =========================================================================
// ТОЧКА ВХОДА: ЗАПУСК ВИТРИНЫ И ПРЕЛОАДЕРА
// =========================================================================
clearTimeout(window.erFailsafe);
window.erFailsafe = setTimeout(finishSitePreloader, 15000);
history.scrollRestoration = 'manual';
loadDemoData().finally(() => {
  showPage(pageFromHash());
  runSitePreloader(false);
});

function onWindowFullyLoaded() {
  measureProtoBarHeight();
  updateHeaderOffset(window.scrollY || 0);
}

if (document.readyState === 'complete') {
  onWindowFullyLoaded();
} else {
  window.addEventListener('load', onWindowFullyLoaded, { once: true });
}
