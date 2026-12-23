const toggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.topbar nav');
if (toggle && mainNav) {
  const setMenu = open => {
    mainNav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => setMenu(!mainNav.classList.contains('open')));
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });
}

document.querySelectorAll('.page-spread').forEach(gallery => {
  const count = Number(gallery.dataset.count);
  const prefix = gallery.dataset.prefix;
  const ext = gallery.dataset.ext;
  const pdf = gallery.dataset.pdf || (gallery.id === 'wang-pages' ? 'wang-home-full.pdf' : 'final-layout-full.pdf');
  const size = 6;
  let start = 1;
  let controls, previous, next, status;
  function render() {
    const end = Math.min(start + size - 1, count);
    const fragment = document.createDocumentFragment();
    for (let page = start; page <= end; page++) {
      const link = document.createElement('a');
      link.className = 'spread-page';
      link.href = pdf + '#page=' + page;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = '打开 PDF 第 ' + page + ' 页';
      const img = document.createElement('img');
      img.loading = page === 1 ? 'eager' : 'lazy';
      img.src = prefix + String(page).padStart(2, '0') + ext;
      img.alt = '作品 PDF 第 ' + page + ' 页 / Page ' + page;
      const number = document.createElement('span');
      number.className = 'page-number';
      number.textContent = String(page).padStart(2, '0');
      number.setAttribute('aria-hidden', 'true');
      link.append(img, number);
      fragment.append(link);
    }
    gallery.replaceChildren(fragment);
    if (controls) {
      previous.disabled = start === 1;
      next.disabled = end === count;
      status.textContent = '第 ' + start + '–' + end + ' / ' + count + ' 页';
    }
  }
  if (count > size) {
    controls = document.createElement('div');
    controls.className = 'gallery-controls';
    previous = document.createElement('button');
    next = document.createElement('button');
    previous.type = next.type = 'button';
    previous.textContent = '← 上一组';
    next.textContent = '下一组 →';
    status = document.createElement('span');
    status.setAttribute('aria-live', 'polite');
    previous.addEventListener('click', () => { start = Math.max(1, start - size); render(); });
    next.addEventListener('click', () => { start += size; render(); });
    controls.append(previous, status, next);
    gallery.after(controls);
  }
  render();
});
