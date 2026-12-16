const root = document.documentElement;
document.getElementById('theme').onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};

const terms = [...document.querySelectorAll('dt')];
const filters = document.getElementById('filters');
['All', ...terms.map(t => t.textContent)].forEach((name, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = name;
  b.setAttribute('aria-pressed', i === 0);
  b.onclick = () => {
    filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    terms.forEach(t => {
      const hide = name !== 'All' && t.textContent !== name;
      t.hidden = hide;
      t.nextElementSibling.hidden = hide;
    });
  };
  filters.append(b);
});

const links = [...document.querySelectorAll('nav a')];
const mark = () => {
  let current;
  links.forEach(a => {
    if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight / 2) current = a;
  });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = links[links.length - 1];
  links.forEach(a => a.classList.toggle('active', a === current));
};
addEventListener('scroll', mark, { passive: true });
mark();

const copy = document.getElementById('copy');
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText('karthikkelli50@gmail.com');
    copy.textContent = 'Copied';
  } catch (e) {
    copy.textContent = 'Select the address to copy';
  }
};
