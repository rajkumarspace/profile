
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('.dropdown-button').forEach(function(btn){
    btn.addEventListener('click', function(){
      const parent = btn.closest('.dropdown');
      const open = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  const counters = document.querySelectorAll('[data-count]');
  function animateCounters(){
    counters.forEach(function(el){
      if(el.dataset.started) return;
      el.dataset.started = '1';
      const target = Number(el.dataset.count);
      const duration = 1500;
      const start = performance.now();
      function frame(now){
        const p = Math.min((now-start)/duration,1);
        const eased = 1-Math.pow(1-p,3);
        el.textContent = Math.floor(target*eased);
        if(p<1) requestAnimationFrame(frame);
        else el.textContent = target;
      }
      requestAnimationFrame(frame);
    });
  }
  if ('IntersectionObserver' in window && counters.length) {
    const observer = new IntersectionObserver(entries => {
      if(entries.some(e=>e.isIntersecting)){ animateCounters(); observer.disconnect(); }
    }, {threshold:.25});
    const target = document.querySelector('#milestones');
    if(target) observer.observe(target); else animateCounters();
  } else animateCounters();
});
