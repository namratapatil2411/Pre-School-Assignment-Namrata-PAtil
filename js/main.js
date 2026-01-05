document.querySelectorAll('.image-column').forEach(col => {
  col.addEventListener('mouseenter', () => {
    col.style.animationPlayState = 'paused';
  });
  col.addEventListener('mouseleave', () => {
    col.style.animationPlayState = 'running';
  });
});

const header = document.getElementById("expoHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("expo-header--scrolled");
  } else {
    header.classList.remove("expo-header--scrolled");
  }
});

const track = document.querySelector('.features__track');
  const next = document.querySelector('.control-btn--next');
  const prev = document.querySelector('.control-btn--prev');

  next.addEventListener('click', () => {
    track.scrollBy({ left: 320, behavior: 'smooth' });
  });

  prev.addEventListener('click', () => {
    track.scrollBy({ left: -320, behavior: 'smooth' });
  });

