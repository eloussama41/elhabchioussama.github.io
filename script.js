(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Navbar, lien actif et bouton retour en haut */
  const navbar = $('#navbar'), topBtn = $('#scrollTopBtn'), toggle = $('.nav-toggle');
  function onScroll() {
    navbar.classList.toggle('scrolled', scrollY > 60);
    topBtn.classList.toggle('visible', scrollY > 400);
    let current = '';
    $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top <= 120) current = s.id; });
    $$('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topBtn.addEventListener('click', () => scrollTo({ top: 0 }));

  /* Menu mobile */
  function setMenu(open) {
    navbar.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  }
  toggle.addEventListener('click', () => setMenu(!navbar.classList.contains('open')));
  $$('.nav-menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* Apparition au défilement */
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), { threshold: 0.05 });
    $$('.reveal').forEach(el => io.observe(el));
  }

  /* Animations */
  if (!reduced && 'IntersectionObserver' in window) {
    /* Cartes en cascade */
    const pop = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); pop.unobserve(e.target); }
    }), { threshold: 0.1 });
    $$('.skill-card, .about-card, .contact-detail').forEach(el => {
      el.classList.add('pop');
      el.style.setProperty('--d', [...el.parentElement.children].indexOf(el) % 3 * 0.12 + 's');
      pop.observe(el);
    });

    /* Compteurs du haut de page */
    $$('.stat-num').forEach(el => {
      const node = el.firstChild, end = parseInt(node.textContent, 10), suffix = node.textContent.replace(/^\d+/, '');
      let start;
      node.textContent = '0' + suffix;
      requestAnimationFrame(function step(t) {
        start = start || t;
        const k = Math.min((t - start) / 1600, 1);
        node.textContent = Math.round(end * k) + suffix;
        if (k < 1) requestAnimationFrame(step);
      });
    });
  }

  /* Barre de progression et frise qui se trace */
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'progress' }));
  const timeline = $('.timeline');
  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    const box = timeline.getBoundingClientRect();
    timeline.style.setProperty('--line', Math.max(0, Math.min((innerHeight * 0.75 - box.top) / box.height, 1)));
  }
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();

  /* La photo et les étiquettes suivent la souris */
  const hero = $('.hero');
  const layers = [['.avatar-wrap', 18], ['.b1', 30], ['.b2', -26], ['.b3', 40]];
  function shift(x, y) {
    layers.forEach(([sel, d]) => { $(sel).style.translate = `${x * d}px ${y * d}px`; });
  }
  hero.addEventListener('mousemove', e => shift(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
  hero.addEventListener('mouseleave', () => shift(0, 0));

  /* Effet machine à écrire */
  const roles = [
    'Élève ingénieur en Génie Électrique',
    'Systèmes Embarqués & Informatique Industrielle',
    'Automobile & ADAS',
    'VHDL / FPGA & CMOS'
  ];
  const typed = $('#typed-text');
  let r = 0, c = 0, deleting = false;
  function type() {
    c += deleting ? -1 : 1;
    typed.textContent = roles[r].slice(0, c);
    let delay = deleting ? 40 : 80;
    if (!deleting && c === roles[r].length) { deleting = true; delay = 1800; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
    setTimeout(type, delay);
  }
  if (!reduced) type();

  /* Bandeau défilant : contenu doublé pour une boucle continue */
  const track = $('#tech-track');
  if (!reduced) track.innerHTML += track.innerHTML;

  /* Filtres des projets */
  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    const f = btn.dataset.filter;
    $$('.project-card').forEach(card => {
      const show = f === 'all' || card.dataset.cat.split(' ').includes(f);
      card.classList.toggle('hidden', !show);
    });
  }));

  /* Zoom sur les photos */
  const modal = $('#zoomModal');
  $$('.zoomable').forEach(img => img.addEventListener('click', () => {
    $('#zoomImg').src = img.src;
    modal.classList.add('open');
  }));
  modal.addEventListener('click', () => modal.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });

  /* Formulaire : ouvre la messagerie du visiteur */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $(id).value.trim();
    const subject = v('#contactSubject') || 'Contact depuis le portfolio';
    const body = `${v('#contactMessage')}\n\n${v('#contactName')}\n${v('#contactEmail')}`;
    location.href = `mailto:oussamaelhabchi30@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();