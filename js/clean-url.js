/* ИЗГИ — убирает «.html» и «?lang=» из адресной строки и из ссылок (только на боевом сайте). */
(function () {
  const h = location.hostname;
  if (!/^https?:$/.test(location.protocol) || h === 'localhost' || h === '127.0.0.1' || /^\d+\.\d+\.\d+\.\d+$/.test(h)) return;
  const pretty = (path) => path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  try {
    const p = pretty(location.pathname);
    if (p !== location.pathname) history.replaceState(null, '', (p || '/') + location.search + location.hash);
  } catch (e) { /* noop */ }
  const RE = /^(?!https?:|mailto:|tel:|#|\/\/)([a-z0-9-]+)\.html([?#].*)?$/i;
  function fix(root) {
    (root.querySelectorAll ? root.querySelectorAll('a[href]') : []).forEach((a) => {
      const m = RE.exec(a.getAttribute('href'));
      if (m) a.setAttribute('href', (m[1] === 'index' ? './' : m[1]) + (m[2] || ''));
    });
  }
  fix(document);
  new MutationObserver((list) => list.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches && n.matches('a[href]')) fix({ querySelectorAll: () => [n] }); fix(n); } })))
    .observe(document.documentElement, { childList: true, subtree: true });
})();
