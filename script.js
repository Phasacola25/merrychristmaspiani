const openLetterBtn = document.getElementById('openLetter');
const closeLetterBtn = document.getElementById('closeLetter');
const letterOverlay = document.getElementById('letterOverlay');
const snowContainer = document.getElementById('snow-container');

// Buka surat
openLetterBtn.addEventListener('click', () => {
  letterOverlay.classList.add('active');
  letterOverlay.setAttribute('aria-hidden', 'false');
});

// Tutup surat lewat tombol silang
closeLetterBtn.addEventListener('click', () => {
  closeLetter();
});

// Tutup surat saat klik area luar kartu
letterOverlay.addEventListener('click', (event) => {
  if (event.target === letterOverlay) {
    closeLetter();
  }
});

// Tutup surat lewat tombol Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && letterOverlay.classList.contains('active')) {
    closeLetter();
  }
});

function closeLetter() {
  letterOverlay.classList.remove('active');
  letterOverlay.setAttribute('aria-hidden', 'true');
}

// Generate efek salju
function createSnowflakes(count = 150) {
  for (let i = 0; i < count; i++) {
    const snowflake = document.createElement('span');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';

    const size = Math.random() * 18 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 7;
    const delay = Math.random() * 10;
    const opacity = Math.random() * 0.5 + 0.4;

    snowflake.style.fontSize = `${size}px`;
    snowflake.style.left = `${left}%`;
    snowflake.style.animationDuration = `${duration}s`;
    snowflake.style.animationDelay = `-${delay}s`;
    snowflake.style.opacity = opacity;

    snowContainer.appendChild(snowflake);
  }
}

createSnowflakes();