/* 다컴 - 공통 JS */

// Header scroll
(function () {
  const header = document.querySelector('.header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Mobile nav toggle
(function () {
  const btn = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if (!btn || !nav) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); }
  });
  // 화면을 넓히면 열려 있던 메뉴를 닫는다
  window.matchMedia('(min-width: 961px)').addEventListener('change', () => set(false));
})();

// Scroll to top
(function () {
  const top = document.querySelector('.floating .top');
  if (!top) return;
  const onScroll = () => {
    if (window.scrollY > 400) top.classList.add('show');
    else top.classList.remove('show');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  top.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// Reveal on scroll
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// Hero slider
(function () {
  const slider = document.querySelector('[data-slider]');
  if (!slider) return;
  const slides = slider.querySelectorAll('.slide');
  const dots = slider.querySelectorAll('.slider-dot');
  const prev = slider.querySelector('.slider-prev');
  const next = slider.querySelector('.slider-next');
  let idx = 0;
  let timer;

  function go(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.classList.toggle('active', k === idx);
      s.setAttribute('aria-hidden', k !== idx);
    });
    dots.forEach((d, k) => {
      d.classList.toggle('active', k === idx);
      if (k === idx) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (document.hidden) return;
    timer = setInterval(() => go(idx + 1), 5500);
  }

  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));
  if (prev) prev.addEventListener('click', () => { go(idx - 1); start(); });
  if (next) next.addEventListener('click', () => { go(idx + 1); start(); });
  document.addEventListener('visibilitychange', start); // 다른 탭을 보는 동안은 멈춤

  // 손가락으로 좌우 넘기기
  let x0 = null, y0 = null;
  slider.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; stop(); }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(idx + (dx < 0 ? 1 : -1));
    x0 = null;
    start();
  }, { passive: true });

  go(0);
  start();
})();

// 주소 복사 (찾아오시는 길)
(function () {
  const b = document.querySelector('[data-copy]');
  if (!b) return;
  const label = b.textContent;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = '복사했습니다'; }
    catch (e) { b.textContent = '주소를 길게 눌러 복사해 주세요'; }
    setTimeout(() => { b.textContent = label; }, 2000);
  });
})();
