(() => {
  const root = document.querySelector('#faq');
  const input = root.querySelector('#find');
  const items = [...root.querySelectorAll('details')];
  const sections = [...root.querySelectorAll('.answers section')];
  const toggle = root.querySelector('#toggle');
  const status = root.querySelector('#total');
  const clean = s => s.toLowerCase().replace(/[\s–-]/g, '').replace(/公斤|kg/g,'公斤').replace(/公克|g/g,'克');
  const terms = items.map(el => clean(el.querySelector('summary').textContent + el.querySelector('p').textContent));
  function sync() {
    toggle.textContent = items.every(el => el.hidden || el.open) ? '全部收合' : '全部展開';
  }
  function filter() {
    const q = clean(input.value);
    items.forEach((el,i) => {
      el.hidden = !terms[i].includes(q);
      el.open = !!q && !el.hidden;
    });
    sections.forEach(s => s.hidden = !s.querySelector('details:not([hidden])'));
    const count = items.filter(el => !el.hidden).length;
    status.textContent = count ? '共 ' + count + ' 題' : '找不到符合的問題，請換個關鍵字或直接洽詢。';
    toggle.hidden = !count;
    sync();
  }
  input.addEventListener('input', filter);
  root.querySelector('#clear').onclick = () => { input.value = ''; filter(); input.focus(); };
  toggle.onclick = () => {
    const open = items.some(el => !el.hidden && !el.open);
    items.forEach(el => { if (!el.hidden) el.open = open; });
    sync();
  };
  items.forEach(el => el.addEventListener('toggle', sync));
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !root.contains(target)) return;
    if (input.value) { input.value = ''; filter(); }
    if (target.matches('details')) target.open = true;
    root.querySelectorAll('.topics a').forEach(a => a.toggleAttribute('aria-current',a.hash === '#' + target.closest('section')?.id));
    target.scrollIntoView();
  }
  root.querySelectorAll('.topics a').forEach(a => a.onclick = () => { if (a.hash === location.hash) reveal(); });
  root.querySelectorAll('.share').forEach(a => a.onclick = async e => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(a.href);
      a.textContent = '已複製連結';
      setTimeout(() => a.textContent = '複製這題連結', 2000);
    } catch { window.prompt('請複製這題連結', a.href); }
  });
  window.addEventListener('hashchange', reveal);
  reveal();
})();