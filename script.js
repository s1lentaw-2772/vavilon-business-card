const siteConfig = window.SHOP_CONFIG || {};
const config = {
  name: siteConfig.name || 'Вавилон-Строй',
  phone: siteConfig.phone || '+7 900 000-00-00',
  address: siteConfig.address || 'Укажи адрес магазина',
  avito: siteConfig.avito || 'https://www.avito.ru/',
  maps: siteConfig.maps || 'https://yandex.ru/maps/',
  hours: siteConfig.hours || 'Ежедневно, 9:00–19:00',
};

const phoneLink = config.phone.replace(/[^+\d]/g, '');
const routeUrl = 'https://yandex.ru/maps/?rtext=~' + encodeURIComponent(config.address) + '&rtt=auto';
const links = { phone: 'tel:' + phoneLink, maps: config.maps, route: routeUrl, avito: config.avito };

document.querySelectorAll('[data-config]').forEach((node) => {
  node.textContent = config[node.dataset.config];
});
document.querySelectorAll('[data-link]').forEach((node) => {
  node.href = links[node.dataset.link];
});
document.title = config.name + ' — сантехника и стройматериалы';
document.querySelector('.brand').setAttribute('aria-label', config.name + ', на главную');

const map = document.querySelector('#store-map');
map.src = 'https://yandex.ru/map-widget/v1/?mode=search&text=' + encodeURIComponent(config.address) + '&z=16';

const themeButton = document.querySelector('.theme-toggle');
const themeIcon = themeButton.querySelector('.theme-icon');
const themeLabel = themeButton.querySelector('.theme-label');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeStorageKey = 'vavilon-theme';

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

let savedTheme = getSavedTheme();

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? 'Выключить тёмную тему' : 'Включить тёмную тему');
  themeButton.title = isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему';
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? 'Светлая' : 'Тёмная';
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#1a2720' : '#f5f3ee';
}

applyTheme(savedTheme || (systemTheme.matches ? 'dark' : 'light'));
themeButton.addEventListener('click', () => {
  savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(themeStorageKey, savedTheme);
  } catch {
    // Переключатель продолжит работать, даже если браузер запретил хранение.
  }
  applyTheme(savedTheme);
});
systemTheme.addEventListener('change', (event) => {
  if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
});

const windowPhoto = document.querySelector('.showcase-window img[data-fallback]');
windowPhoto.addEventListener('error', () => {
  if (windowPhoto.dataset.usedFallback) return;
  windowPhoto.dataset.usedFallback = 'true';
  windowPhoto.src = windowPhoto.dataset.fallback;
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}
