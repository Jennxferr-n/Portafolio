
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const btnHamburger = document.getElementById('btn-hamburger');
  const nav = document.getElementById('nav');
  const yearEl = document.getElementById('year');
  const links = document.querySelectorAll('[data-link]');
  const typeEl = document.getElementById('typewriter');
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-card, .reveal-zoom');

  
  yearEl.textContent = new Date().getFullYear();

  
  btnHamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    btnHamburger.classList.toggle('open');
    // aria
    const expanded = btnHamburger.getAttribute('aria-expanded') === 'true';
    btnHamburger.setAttribute('aria-expanded', String(!expanded));
  });

 
  links.forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    if (nav.classList.contains('open')) {
      nav.classList.remove('open');
      btnHamburger.classList.remove('open');
    }
  }));

 
  const phrases = [
   
    'Diseñadora UX',
    'Cofundadora de Dexpert',

  ];
  let pi = 0, ci = 0, forward = true;
  function tick(){
    const current = phrases[pi];
    if (forward) {
      ci++;
      typeEl.textContent = current.slice(0,ci);
      if (ci === current.length) {
        forward = false;
        setTimeout(tick, 900);
        return;
      }
    } else {
      ci--;
      typeEl.textContent = current.slice(0,ci);
      if (ci === 0) {
        forward = true;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(tick, forward ? 70 : 30);
  }
  tick();

  
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => obs.observe(el));

 
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    // Simula envío
    setTimeout(() => {
      btn.textContent = 'Enviado ✅';
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = 'Enviar';
        btn.disabled = false;
      }, 1800);
    }, 900);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-inner')) {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        btnHamburger.classList.remove('open');
      }
    }
  });

 
  btnHamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') btnHamburger.click();
  });
});
