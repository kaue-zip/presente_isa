/* =========================================
   CONFIGURAÇÕES — personalize aqui
   ========================================= */

// Data em que vocês começaram a namorar (ano-mês-dia).
// Deixe null para não mostrar o contador de dias.
const DATA_INICIO = null; // exemplo: "2023-05-14"

// Coloque os arquivos de foto dentro da pasta "imagens" e liste os
// nomes aqui. Fotos que não existirem são ignoradas automaticamente,
// e a tela de galeria só aparece se pelo menos uma foto carregar.
const FOTOS = [
  'imagens/foto1.jpg',
  'imagens/foto2.jpg',
  'imagens/foto3.jpg',
  'imagens/foto4.jpg',
  'imagens/foto5.jpg',
  'imagens/foto6.jpg'
];

/* =========================================
   ELEMENTOS
   ========================================= */

const screens = document.querySelectorAll('.screen');
const stars = document.getElementById('stars');
const lanterns = document.getElementById('lanterns');
const heartsLayer = document.getElementById('hearts');
const music = document.getElementById('music');
const musicButton = document.getElementById('musicButton');
const dots = document.querySelectorAll('.dot');

let galleryAvailable = false;

/* =========================================
   NAVEGAÇÃO ENTRE TELAS
   ========================================= */

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle('active', screen.id === id);
  });

  updateDots(id);

  if (id === 'final') {
    revealLetter();
  }
}

function updateDots(activeId) {
  let passed = true;
  dots.forEach(dot => {
    const screenId = dot.dataset.screen;
    dot.classList.toggle('active', screenId === activeId);
    if (screenId === activeId) passed = false;
    else if (passed) dot.classList.add('visited');
  });
}

/* =========================================
   ESTRELAS DE FUNDO
   ========================================= */

function createStars(amount = 150) {
  for (let i = 0; i < amount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.opacity = (Math.random() * .7 + .2).toFixed(2);
    stars.appendChild(star);
  }
}

/* =========================================
   LANTERNAS
   ========================================= */

function createLantern() {
  const lantern = document.createElement('div');
  lantern.className = 'lantern';
  lantern.style.left = Math.random() * 100 + '%';
  lantern.style.setProperty('--drift', (Math.random() * 260 - 130) + 'px');
  lantern.style.setProperty('--rotate', (Math.random() * 20 - 10) + 'deg');
  lantern.style.animationDuration = (Math.random() * 5 + 7) + 's';
  lantern.style.transform = `scale(${Math.random() * .7 + .6})`;
  lanterns.appendChild(lantern);

  setTimeout(() => lantern.remove(), 13000);
}

function launchLanterns(amount = 35) {
  for (let i = 0; i < amount; i++) {
    setTimeout(createLantern, i * 180);
  }
}

/* =========================================
   CORAÇÕES (efeito extra da revelação final)
   ========================================= */

const HEART_EMOJIS = ['💜', '🤍', '✨', '♥'];

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.setProperty('--size', (14 + Math.random() * 18) + 'px');
  heart.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
  heart.style.setProperty('--rotate', (Math.random() * 40 - 20) + 'deg');
  heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
  heartsLayer.appendChild(heart);

  setTimeout(() => heart.remove(), 11000);
}

function launchHearts(amount = 40) {
  for (let i = 0; i < amount; i++) {
    setTimeout(createHeart, i * 90);
  }
}

/* =========================================
   CONTADOR DE DIAS JUNTOS
   ========================================= */

function initDayCounter() {
  const el = document.getElementById('dayCounter');
  if (!DATA_INICIO) {
    el.remove();
    return;
  }

  const start = new Date(DATA_INICIO + 'T00:00:00');
  if (isNaN(start.getTime())) {
    el.remove();
    return;
  }

  const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
  const label = days === 1 ? 'dia' : 'dias';
  el.textContent = `já são ${days} ${label} iluminando minhas noites 💜`;
}

/* =========================================
   GALERIA DE FOTOS (automática, só aparece se houver fotos)
   ========================================= */

function initGallery() {
  const strip = document.getElementById('galleryStrip');
  const gallerySection = document.getElementById('gallery');
  const tests = FOTOS.map(src => new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve(null);
    img.src = src;
  }));

  Promise.all(tests).then(results => {
    const valid = results.filter(Boolean);

    if (valid.length === 0) {
      gallerySection.remove();
      document.querySelector('.dot[data-screen="gallery"]')?.remove();
      galleryAvailable = false;
      return;
    }

    valid.forEach(src => {
      const frame = document.createElement('div');
      frame.className = 'polaroid';
      frame.style.setProperty('--tilt', (Math.random() * 8 - 4) + 'deg');

      const img = document.createElement('img');
      img.src = src;
      img.alt = 'uma lembrança nossa';
      frame.appendChild(img);

      strip.appendChild(frame);
    });

    galleryAvailable = true;
  });
}

/* =========================================
   REVELAÇÃO PROGRESSIVA DA CARTA FINAL
   ========================================= */

function revealLetter() {
  const paragraphs = document.querySelectorAll('.final-letter p');
  paragraphs.forEach(p => p.classList.remove('reveal'));

  requestAnimationFrame(() => {
    paragraphs.forEach((p, index) => {
      setTimeout(() => p.classList.add('reveal'), index * 260);
    });
  });
}

/* =========================================
   INICIALIZAÇÃO
   ========================================= */

createStars();
initDayCounter();
initGallery();

document.getElementById('startButton').addEventListener('click', () => {
  showScreen('letter');
  launchLanterns(18);

  music.play().then(() => {
    musicButton.textContent = '🔊 Música';
  }).catch(() => {});
});

document.querySelectorAll('.next-button[data-next]').forEach(button => {
  button.addEventListener('click', () => {
    showScreen(button.dataset.next);
  });
});

const memories = document.querySelectorAll('.memory');
const memoryMessage = document.getElementById('memoryMessage');
const lanternButton = document.getElementById('lanternButton');

memories.forEach(memory => {
  memory.addEventListener('click', () => {
    memories.forEach(item => item.classList.remove('opened'));
    memory.classList.add('opened');

    memoryMessage.textContent = memory.dataset.message;
    memoryMessage.classList.add('show');

    // Permite avançar depois que a pessoa explorar as três estrelas.
    // Como cada clique remove a classe das outras, liberamos após 3 interações.
    memory.dataset.clicked = 'true';

    const clicks = [...memories].filter(item => item.dataset.clicked === 'true').length;
    if (clicks >= 3) {
      lanternButton.classList.remove('hidden');
    }
  });
});

lanternButton.addEventListener('click', () => {
  launchLanterns(65);
  showScreen(galleryAvailable ? 'gallery' : 'wish');
});

document.getElementById('revealButton').addEventListener('click', () => {
  launchLanterns(100);
  launchHearts(45);
  setTimeout(() => showScreen('final'), 1400);
});

musicButton.addEventListener('click', () => {
  if (music.paused) {
    music.play().then(() => {
      musicButton.textContent = '🔊 Música';
    }).catch(() => {
      alert('Coloque um arquivo chamado musica.mp3 dentro da pasta "musica".');
    });
  } else {
    music.pause();
    musicButton.textContent = '🎵 Música';
  }
});

document.getElementById('restartButton').addEventListener('click', () => {
  memoryMessage.classList.remove('show');
  memories.forEach(item => {
    item.classList.remove('opened');
    delete item.dataset.clicked;
  });

  lanternButton.classList.add('hidden');
  showScreen('intro');
});

document.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(() => {});
  }
}, { once: true });
