/* 江城漫游 · 全站交互 */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  var bar = document.getElementById('progress');
  function onScroll() {
    if (!bar) return;
    var h = document.documentElement;
    var pct = h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100;
    bar.style.width = pct + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  document.querySelectorAll('[data-tab-group]').forEach(function (group) {
    var buttons = group.querySelectorAll('[data-tab-btn]');
    var panels = group.querySelectorAll('[data-tab-panel]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-tab-btn');
        buttons.forEach(function (b) { b.classList.toggle('active', b === btn); });
        panels.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-tab-panel') === key); });
      });
    });
  });

  document.querySelectorAll('.flip').forEach(function (card) {
    function flip() { card.classList.toggle('flipped'); }
    card.addEventListener('click', flip);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
  });

  document.querySelectorAll('[data-image-swap]').forEach(function (group) {
    var buttons = group.querySelectorAll('[data-swap-btn]');
    var img = group.querySelector('[data-swap-img]');
    var title = group.querySelector('[data-swap-title]');
    var desc = group.querySelector('[data-swap-desc]');
    var facts = group.querySelector('[data-swap-facts]');
    var num = group.querySelector('[data-swap-num]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.toggle('active', b === btn); });
        if (img) { img.src = btn.dataset.img; img.alt = btn.dataset.title || ''; }
        if (title) title.textContent = btn.dataset.title || '';
        if (desc) desc.textContent = btn.dataset.desc || '';
        if (num) num.textContent = btn.dataset.num || '';
        if (facts) facts.innerHTML = (btn.dataset.facts || '').split('|').filter(Boolean).map(function (t) { return '<li>' + t + '</li>'; }).join('');
      });
    });
  });
})();
