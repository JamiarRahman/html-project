const container = document.querySelector('.slides-container');
const dots = document.querySelectorAll('.dot');

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    container.style.transform = `translateX(-${index * 100}vw)`;
    document.querySelector('.dot.active').classList.remove('active');
    dot.classList.add('active');
  });
});

// Auto update dots on scroll (optional advanced)
window.addEventListener('wheel', (e) => {
  if (e.deltaY > 0) {
    // scroll down logic if you want
  }
});