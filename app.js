/* ============================================
   WHYKI LANDING — JavaScript
   ============================================ */

// --- Translations ---
const translations = {
  uk: {
    nav_features: 'Можливості',
    nav_topics: 'Теми',
    nav_games: 'Ігри',
    nav_download: 'Завантажити',
    hero_badge: 'Безкоштовно на iOS та Android',
    hero_title: 'whyki',
    hero_subtitle: 'Цитати, факти, ігри та щоденна мудрість — все в одному мінімалістичному застосунку',
    hero_cta: 'Завантажити безкоштовно',
    hero_learn: 'Дізнатись більше',
    mock_quote: '"Єдиний спосіб робити велику роботу — любити те, що ти робиш."',
    features_title: 'Чому Whyki?',
    features_subtitle: 'Мінімалізм, що надихає щодня',
    f1_title: 'Щоденна мудрість',
    f1_desc: 'Нові цитати, факти та знання кожного дня. Почни ранок з натхнення.',
    f2_title: '14 тематик',
    f2_desc: 'Від AI та криптовалют до кулінарії та музики. Обирай те, що цікаво саме тобі.',
    f3_title: '6 міні-ігор',
    f3_desc: 'Вгадай автора, правда чи брехня, анаграми та інші ігри для розуму.',
    f4_title: 'Серії та статистика',
    f4_desc: 'Відстежуй свій прогрес, будуй серії та дивись персональну статистику.',
    f5_title: 'Цей день в історії',
    f5_desc: 'Дізнайся що сталось сьогодні, хто народився та цікаві факти дня.',
    f6_title: 'Віджети',
    f6_desc: 'Цитата дня прямо на головному екрані твого телефону. iOS та Android.',
    f7_title: 'Свої цитати',
    f7_desc: 'Додавай власні цитати, думки та нотатки. Твоя персональна колекція мудрості.',
    scatter_text: 'Whyki — це не просто застосунок. Це твій щоденний ритуал мудрості. Кожного ранку нова цитата, кожного вечора нове знання. Мінімалістичний дизайн, що не відволікає. Просто мудрість.',
    topics_title: '14 тем для тебе',
    t_quotes: 'Цитати', t_facts: 'Факти', t_ai: 'AI', t_coding: 'Код',
    t_crypto: 'Крипто', t_startups: 'Стартапи', t_learning: 'Навчання',
    t_english: 'Англійська', t_sports: 'Спорт', t_cooking: 'Кулінарія',
    t_coffee: 'Кава', t_world: 'Світ', t_music: 'Музика', t_exams: 'Іспити',
    games_title: 'Ігри для розуму',
    games_subtitle: 'Грай, вчись, перемагай',
    g1_title: 'Щоденний виклик', g1_desc: 'Одне питання на день. Збирай серії правильних відповідей.',
    g2_title: 'Вгадай автора', g2_desc: 'Хто це сказав? Вибери правильного автора з 4 варіантів.',
    g3_title: 'Правда чи Брехня', g3_desc: 'Визнач чи факт справжній. Тренуй критичне мислення.',
    g4_title: 'Заверши цитату', g4_desc: 'Обери правильне закінчення відомої цитати.',
    g5_title: 'Анаграма', g5_desc: 'Розшифруй перемішані букви та знайди слово.',
    g6_title: 'Категорії', g6_desc: 'Вікторина по обраній темі. Перевір свої знання.',
    how_title: 'Як це працює',
    s1_title: 'Завантаж', s1_desc: 'Безкоштовно з App Store або Google Play',
    s2_title: 'Обери теми', s2_desc: 'Вибери те, що тебе цікавить з 14 категорій',
    s3_title: 'Отримуй мудрість', s3_desc: 'Щоденні цитати, факти та ігри — прямо в телефон',
    stat_quotes: 'Цитат', stat_topics: 'Тематик', stat_games: 'Міні-ігор', stat_platforms: 'Платформи',
    download_title: 'Готовий до мудрості?',
    download_desc: 'Завантаж Whyki безкоштовно та почни свою подорож знань вже сьогодні.',
    store_available: 'Завантажити з',
    store_get: 'Завантажити з',
    footer_rights: 'Всі права захищено.',
    footer_credit: 'Дизайн та розробка'
  },
  en: {
    nav_features: 'Features',
    nav_topics: 'Topics',
    nav_games: 'Games',
    nav_download: 'Download',
    hero_badge: 'Free on iOS and Android',
    hero_title: 'whyki',
    hero_subtitle: 'Quotes, facts, games and daily wisdom — all in one minimalist app',
    hero_cta: 'Download for free',
    hero_learn: 'Learn more',
    mock_quote: '"The only way to do great work is to love what you do."',
    features_title: 'Why Whyki?',
    features_subtitle: 'Minimalism that inspires daily',
    f1_title: 'Daily wisdom',
    f1_desc: 'New quotes, facts and knowledge every day. Start your morning with inspiration.',
    f2_title: '14 topics',
    f2_desc: 'From AI and crypto to cooking and music. Choose what interests you.',
    f3_title: '6 mini-games',
    f3_desc: 'Guess the author, true or false, anagrams and more brain games.',
    f4_title: 'Streaks & stats',
    f4_desc: 'Track your progress, build streaks and see personal statistics.',
    f5_title: 'This day in history',
    f5_desc: 'Discover what happened today, who was born and fun daily facts.',
    f6_title: 'Widgets',
    f6_desc: 'Quote of the day right on your phone home screen. iOS & Android.',
    f7_title: 'Your quotes',
    f7_desc: 'Add your own quotes, thoughts and notes. Your personal wisdom collection.',
    scatter_text: 'Whyki is not just an app. It is your daily wisdom ritual. Every morning a new quote, every evening new knowledge. Minimalist design that does not distract. Just wisdom.',
    topics_title: '14 topics for you',
    t_quotes: 'Quotes', t_facts: 'Facts', t_ai: 'AI', t_coding: 'Coding',
    t_crypto: 'Crypto', t_startups: 'Startups', t_learning: 'Learning',
    t_english: 'English', t_sports: 'Sports', t_cooking: 'Cooking',
    t_coffee: 'Coffee', t_world: 'World', t_music: 'Music', t_exams: 'Exams',
    games_title: 'Brain games',
    games_subtitle: 'Play, learn, win',
    g1_title: 'Daily challenge', g1_desc: 'One question per day. Build streaks of correct answers.',
    g2_title: 'Guess who', g2_desc: 'Who said it? Choose the right author from 4 options.',
    g3_title: 'True or False', g3_desc: 'Determine if the fact is real. Train critical thinking.',
    g4_title: 'Complete the quote', g4_desc: 'Choose the correct ending of a famous quote.',
    g5_title: 'Anagram', g5_desc: 'Unscramble the letters and find the word.',
    g6_title: 'Categories', g6_desc: 'Quiz on a chosen topic. Test your knowledge.',
    how_title: 'How it works',
    s1_title: 'Download', s1_desc: 'Free from App Store or Google Play',
    s2_title: 'Choose topics', s2_desc: 'Select what interests you from 14 categories',
    s3_title: 'Get wisdom', s3_desc: 'Daily quotes, facts and games — right to your phone',
    stat_quotes: 'Quotes', stat_topics: 'Topics', stat_games: 'Mini-games', stat_platforms: 'Platforms',
    download_title: 'Ready for wisdom?',
    download_desc: 'Download Whyki for free and start your knowledge journey today.',
    store_available: 'Download on',
    store_get: 'Get it on',
    footer_rights: 'All rights reserved.',
    footer_credit: 'Design & development'
  }
};

let currentLang = localStorage.getItem('whyki-lang') || 'uk';

// --- DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initLenis();
  initAOS();
  initNavbar();
  initBurger();
  initTheme();
  initLang();
  initTypewriter();
  initScatter();
  initCounters();
});

// --- Preloader ---
function initPreloader() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader').classList.add('hidden');
    }, 1800);
  });
  // Fallback
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 3500);
}

// --- Lenis Smooth Scroll ---
function initLenis() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// --- AOS ---
function initAOS() {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic',
  });
}

// --- Navbar hide on scroll ---
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (current > lastScroll && current > 200) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }

    lastScroll = current;
  });
}

// --- Burger ---
function initBurger() {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      menu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// --- Theme ---
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('.toggle-icon');
  const saved = localStorage.getItem('whyki-theme');

  if (saved === 'dark') {
    document.body.classList.add('dark');
    icon.textContent = '◑';
  }

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    icon.textContent = isDark ? '◑' : '◐';
    localStorage.setItem('whyki-theme', isDark ? 'dark' : 'light');
    AOS.refresh();
  });
}

// --- Language ---
function initLang() {
  const toggle = document.getElementById('langToggle');
  applyLang(currentLang);
  toggle.textContent = currentLang.toUpperCase();

  toggle.addEventListener('click', () => {
    currentLang = currentLang === 'uk' ? 'en' : 'uk';
    localStorage.setItem('whyki-lang', currentLang);
    toggle.textContent = currentLang.toUpperCase();
    applyLang(currentLang);
    // Re-init scatter with new text
    initScatter();
  });
}

function applyLang(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });
}

// --- Typewriter ---
function initTypewriter() {
  const el = document.getElementById('heroTypewriter');
  const text = 'whyki';
  let i = 0;

  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 200);
    }
  }

  setTimeout(type, 1000);
}

// --- Scatter Text (horizontal reveal on scroll) ---
function initScatter() {
  const container = document.getElementById('scatterContainer');
  const section = document.getElementById('scatterSection');
  const t = translations[currentLang];
  const text = t.scatter_text;
  const words = text.split(' ');

  container.innerHTML = '';

  const wordEls = [];

  words.forEach((word) => {
    const span = document.createElement('span');
    span.className = 'scatter-word';
    span.textContent = word + ' ';
    container.appendChild(span);
    wordEls.push(span);
  });

  function updateReveal() {
    const rect = section.getBoundingClientRect();
    const sectionTop = -rect.top;
    const sectionHeight = section.offsetHeight - window.innerHeight;
    let progress = Math.max(0, Math.min(1, sectionTop / sectionHeight));

    const total = wordEls.length;

    wordEls.forEach((el, i) => {
      const wordThreshold = (i + 0.5) / total;
      el.style.opacity = progress >= wordThreshold ? 1 : 0;
    });

    requestAnimationFrame(updateReveal);
  }

  requestAnimationFrame(updateReveal);
}

// --- Counter animation ---
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observed = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !observed.has(entry.target)) {
        observed.add(entry.target);
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quad
    const eased = 1 - (1 - progress) * (1 - progress);
    el.textContent = Math.floor(eased * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(update);
}
