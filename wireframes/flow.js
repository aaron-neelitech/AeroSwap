/* Wireframe Flow Navigation Controller */
document.addEventListener('DOMContentLoaded', function() {
  const screens = document.querySelectorAll('.screen');
  const stepsContainer = document.querySelector('.flow-steps');
  const prevBtn = document.querySelector('.flow-btn-prev');
  const nextBtn = document.querySelector('.flow-btn-next');
  const counterEl = document.querySelector('.flow-counter');
  let current = 0;

  // Build step dots
  screens.forEach((s, i) => {
    const dot = document.createElement('div');
    dot.className = 'flow-step' + (i === 0 ? ' active' : '');
    dot.title = s.getAttribute('data-title') || ('Screen ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    stepsContainer.appendChild(dot);
  });

  function goTo(index) {
    if (index < 0 || index >= screens.length) return;
    screens[current].classList.remove('active');
    current = index;
    screens[current].classList.add('active');
    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateUI() {
    const dots = stepsContainer.querySelectorAll('.flow-step');
    dots.forEach((d, i) => {
      d.className = 'flow-step';
      if (i === current) d.classList.add('active');
      else if (i < current) d.classList.add('visited');
    });
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === screens.length - 1;
    if (counterEl) counterEl.textContent = (current + 1) + ' / ' + screens.length;
    nextBtn.textContent = current === screens.length - 1 ? 'End' : 'Next →';
    prevBtn.textContent = current === 0 ? '' : '← Prev';
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
  });

  updateUI();
});
