/* ========================================
   NOITE DO EMPADÃO & CONSPIRAÇÃO
   Themed Invitation Site — Scripts v2
   ======================================== */

// --- Typewriter Effect ---
const typewriterPhrases = [
  'A VERDADE ESTÁ LÁ FORA... E NO EMPADÃO TAMBÉM.',
  'ELES NÃO QUEREM QUE VOCÊ SAIBA DISSO.',
  'COINCIDÊNCIA? EU ACHO QUE NÃO.',
  'ABRA SUA MENTE. ABRA O EMPADÃO.',
  'NINGUÉM ESTÁ PREPARADO PARA ESSA NOITE.',
  'OS DADOS FORAM MANIPULADOS. MAS O EMPADÃO NÃO.',
  'ACREDITE NO EMPADÃO. QUESTIONE O RESTO.',
  'NÃO ACREDITE NELES. ACREDITE NO RECHEIO.',
  'O RECHEIO ESTÁ ESCONDIDO... ASSIM COMO A VERDADE.',
  'ACORDE. O FORNO JÁ PRÉ-AQUECEU.',
  'APROXIME-SE. TEMOS EMPADÕES E INFORMAÇÕES.',
  'TRUST NO ONE. EXCEPT THE EMPADÃO.',
  'I WANT TO BELIEVE... QUE ESSE EMPADÃO TÁ BOM.'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

function typeWriter() {
  const currentPhrase = typewriterPhrases[phraseIndex];

  if (!isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(typeWriter, 2500);
      return;
    }
    setTimeout(typeWriter, 55);
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typewriterPhrases.length;
      setTimeout(typeWriter, 400);
      return;
    }
    setTimeout(typeWriter, 25);
  }
}

// --- Floating Symbols ---
function createFloatingSymbols() {
  const container = document.getElementById('floatingSymbols');
  const symbols = [
    '🔺', '👁️', '🥧', '📡', '🦎', '👽', '🧀', '📊', '🐦', '🌙', '⚡',
    '🔑', '🗝️', '💀', '🛸', '🌀', '🃏', '🎭', '📜', '🔮', '🕳️'
  ];
  const count = 35;

  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'floating-symbol';
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.left = Math.random() * 100 + '%';
    span.style.animationDuration = (15 + Math.random() * 25) + 's';
    span.style.animationDelay = -(Math.random() * 30) + 's';
    span.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
    container.appendChild(span);
  }
}

// --- Scroll Reveal ---
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 120);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('[data-reveal]').forEach(el => {
    observer.observe(el);
  });
}

// --- Duplicate Ticker for seamless loop ---
function setupTicker() {
  const ticker = document.getElementById('ticker');
  const clone = ticker.innerHTML;
  ticker.innerHTML = clone + clone;
}

// --- Countdown Timer ---
function setupCountdown() {
  // Event: April 11, 2026, 18:30 BRT (UTC-3)
  const eventDate = new Date('2026-04-11T18:30:00-03:00');

  function update() {
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) {
      document.getElementById('countDays').textContent = '00';
      document.getElementById('countHours').textContent = '00';
      document.getElementById('countMinutes').textContent = '00';
      document.getElementById('countSeconds').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('countDays').textContent = String(days).padStart(2, '0');
    document.getElementById('countHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('countMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('countSeconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// --- RSVP Responses ---
const confirmMessages = [
  '🔺 MISSÃO ACEITA! O empadão agradece sua lealdade.',
  '👁️ Você está oficialmente recrutado(a). Não há volta.',
  '🥧 O empadão sabia que podia contar com você.',
  '📡 Sinal confirmado. Sua presença foi registrada nos arquivos secretos.',
  '✅ Agente confirmado! Prepare seu empadão e sua teoria. A verdade nos espera.',
  '🛸 Os aliens também confirmaram. Será uma noite estelar.',
  '🔮 A bola de cristal já previa — você é dos nossos.',
  '🗝️ Acesso concedido. Nível de segurança: EMPADÃO.'
];

const declineMessages = [
  '🤔 Hmm... suspeito. Será que você é um agente duplo?',
  '😢 O empadão ficará mais frio sem você...',
  '🦎 É exatamente o que um reptiliano diria.',
  '📂 Sua recusa foi arquivada. Estaremos observando.',
  '👁️ Tudo bem... mas saiba que estamos de olho.',
  '🛸 Os aliens estão decepcionados. Muito decepcionados.',
  '🔺 A Ordem do Empadão lamentará sua ausência.',
  '📡 Transmissão interceptada: "o agente recusou". Situação: PREOCUPANTE.'
];

function confirmPresence(isConfirmed) {
  const responseEl = document.getElementById('rsvpResponse');
  const messages = isConfirmed ? confirmMessages : declineMessages;
  const message = messages[Math.floor(Math.random() * messages.length)];
  const color = isConfirmed ? '#00ff41' : '#cc2222';

  responseEl.style.color = color;
  responseEl.textContent = message;
  responseEl.className = 'rsvp-response show';

  // Button visual feedback
  const btnConfirm = document.getElementById('btnConfirm');
  const btnDecline = document.getElementById('btnDecline');

  if (isConfirmed) {
    btnConfirm.style.background = 'rgba(0, 255, 65, 0.15)';
    btnConfirm.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.3)';
    btnDecline.style.opacity = '0.3';
  } else {
    btnDecline.style.background = 'rgba(204, 34, 34, 0.15)';
    btnDecline.style.boxShadow = '0 0 30px rgba(204, 34, 34, 0.3)';
    btnConfirm.style.opacity = '0.3';
  }
}

// --- Parallax subtle effect on hero eye ---
function setupParallax() {
  const eyeContainer = document.querySelector('.eye-container');
  if (!eyeContainer) return;

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    eyeContainer.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// =============================================
//  EASTER EGGS
// =============================================

// --- Easter Egg #1: Konami Code (↑↑↓↓←→←→BA) ---
function setupKonamiCode() {
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.code === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        konamiIndex = 0;
        activateKonamiEasterEgg();
      }
    } else {
      konamiIndex = 0;
    }
  });
}

function activateKonamiEasterEgg() {
  const overlay = document.getElementById('secretOverlay');
  overlay.classList.add('active');

  overlay.addEventListener('click', () => {
    overlay.classList.remove('active');
  }, { once: true });
}

// --- Easter Egg #2: Console Messages ---
function setupConsoleEasterEggs() {
  const styles = 'color: #d4af37; font-size: 14px; font-weight: bold; text-shadow: 1px 1px 2px #000;';
  const stylesSmall = 'color: #00ff41; font-size: 11px; font-family: monospace;';
  const stylesRed = 'color: #cc2222; font-size: 12px; font-family: monospace;';

  console.log('%c🔺 NOITE DO EMPADÃO & CONSPIRAÇÃO 🔺', styles);
  console.log('%c> Acesso ao terminal detectado.', stylesSmall);
  console.log('%c> Nível de ameaça: EMPADÃO', stylesSmall);
  console.log('%c> Se você está lendo isso, já sabe demais.', stylesSmall);
  console.log('%c> Dica: tente o Konami Code (↑↑↓↓←→←→BA)', stylesSmall);
  console.log('%c> "A verdade não está lá fora. Está no recheio."', stylesRed);
  console.log('%c> PS: Ctrl+Shift+I não vai revelar a receita secreta.', stylesSmall);
}

// --- Easter Egg #3: Page title changes when tab is hidden ---
function setupTabEasterEgg() {
  const originalTitle = document.title;
  const hiddenTitles = [
    '👁️ EU SEI QUE VOCÊ SAIU...',
    '🔺 VOLTE AQUI, AGENTE!',
    '🥧 O EMPADÃO ESFRIOU...',
    '📡 SINAL PERDIDO... VOLTE!',
    '🦎 OS REPTILIANOS NOTARAM SUA AUSÊNCIA'
  ];

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      document.title = hiddenTitles[Math.floor(Math.random() * hiddenTitles.length)];
    } else {
      document.title = originalTitle;
    }
  });
}

// --- Easter Egg #4: Random "glitch" flash every ~30s ---
function setupRandomGlitch() {
  function triggerGlitch() {
    const staticEl = document.createElement('div');
    staticEl.className = 'screen-static active';
    document.body.appendChild(staticEl);

    setTimeout(() => {
      staticEl.remove();
    }, 1500);

    // Schedule next glitch
    const nextDelay = 20000 + Math.random() * 40000; // 20-60s
    setTimeout(triggerGlitch, nextDelay);
  }

  // First glitch after 15-30s
  setTimeout(triggerGlitch, 15000 + Math.random() * 15000);
}

// --- Easter Egg #5: Triple click on eye = cursor changes ---
function setupEyeClickEasterEgg() {
  const eyeContainer = document.querySelector('.eye-container');
  let clickCount = 0;
  let clickTimer = null;

  eyeContainer.addEventListener('click', () => {
    clickCount++;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
      if (clickCount >= 3) {
        document.body.classList.toggle('tinfoil-cursor');
        console.log('%c>> Modo chapéu de alumínio ATIVADO <<', 'color: #d4af37; font-size: 16px;');
      }
      clickCount = 0;
    }, 400);
  });
}

// --- Easter Egg #6: Secret message in page source (HTML comment) ---
// Already in HTML via <!--  --> comments

// --- Easter Egg #7: Right click shows custom message ---
function setupRightClickEasterEgg() {
  let rightClickCount = 0;
  document.addEventListener('contextmenu', (e) => {
    rightClickCount++;
    if (rightClickCount >= 3) {
      e.preventDefault();
      const msg = document.createElement('div');
      msg.style.cssText = `
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.95); border: 1px solid #d4af37; padding: 2rem;
        font-family: 'Space Mono', monospace; color: #00ff41; font-size: 0.9rem;
        z-index: 99999; text-align: center; border-radius: 8px;
        animation: fadeInUp 0.3s ease;
      `;
      msg.textContent = '🔺 Inspecionar elemento? Isso é exatamente o que um agente do governo faria...';
      document.body.appendChild(msg);
      setTimeout(() => msg.remove(), 3000);
      rightClickCount = 0;
    }
  });
}

// --- Easter Egg #8: Scroll to very bottom reveals hidden message ---
function setupScrollBottomEasterEgg() {
  let hasTriggered = false;

  window.addEventListener('scroll', () => {
    if (hasTriggered) return;

    const scrolledToBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 10);
    if (scrolledToBottom) {
      hasTriggered = true;
      const hint = document.querySelector('.easter-egg-hint');
      if (hint) {
        hint.style.opacity = '0.8';
        hint.style.color = '#d4af37';
        hint.textContent = '🗝️ Dica secreta: ↑↑↓↓←→←→BA — Os antigos conheciam este código...';
      }
    }
  });
}

// --- Easter Egg #9: Type "empadao" anywhere on page ---
function setupSecretWordEasterEgg() {
  const secretWord = 'empadao';
  let typed = '';

  document.addEventListener('keypress', (e) => {
    typed += e.key.toLowerCase();
    if (typed.length > secretWord.length) {
      typed = typed.slice(-secretWord.length);
    }
    if (typed === secretWord) {
      typed = '';
      // Rain empadão emojis
      for (let i = 0; i < 30; i++) {
        const emoji = document.createElement('div');
        emoji.textContent = '🥧';
        emoji.style.cssText = `
          position: fixed; top: -50px; left: ${Math.random() * 100}vw;
          font-size: ${1.5 + Math.random() * 2}rem; z-index: 99998;
          pointer-events: none; animation: empadaoRain ${2 + Math.random() * 3}s linear forwards;
        `;
        document.body.appendChild(emoji);
        setTimeout(() => emoji.remove(), 5000);
      }

      // Add the animation if not already
      if (!document.getElementById('empadaoRainStyle')) {
        const style = document.createElement('style');
        style.id = 'empadaoRainStyle';
        style.textContent = `
          @keyframes empadaoRain {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }

      console.log('%c🥧 CHUVA DE EMPADÃO ATIVADA! 🥧', 'color: #f0d060; font-size: 20px;');
    }
  });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  // Core
  typeWriter();
  createFloatingSymbols();
  setupScrollReveal();
  setupParallax();
  setupCountdown();
  setupTicker();

  // Easter Eggs
  setupKonamiCode();
  setupConsoleEasterEggs();
  setupTabEasterEgg();
  setupRandomGlitch();
  setupEyeClickEasterEgg();
  setupRightClickEasterEgg();
  setupScrollBottomEasterEgg();
  setupSecretWordEasterEgg();
});

// --- Seamless Ticker ---
function setupTicker() {
  const ticker = document.getElementById('ticker');
  if (!ticker) return;

  // Duplicate content for seamless loop
  const originalHTML = ticker.innerHTML;
  ticker.innerHTML = originalHTML + originalHTML;

  let offset = 0;
  const speed = 1.5; // pixels per frame

  function getHalfWidth() {
    // Half width = width of original content (first set of spans)
    const spans = ticker.querySelectorAll('span');
    const halfCount = spans.length / 2;
    let w = 0;
    for (let i = 0; i < halfCount; i++) {
      w += spans[i].offsetWidth;
    }
    // Add gaps (4rem ~ 64px per gap between spans)
    w += halfCount * 64;
    return w;
  }

  let halfWidth = getHalfWidth();
  window.addEventListener('resize', () => { halfWidth = getHalfWidth(); });

  function animate() {
    offset += speed;
    if (offset >= halfWidth) {
      offset = 0;
    }
    ticker.style.transform = `translateX(-${offset}px)`;
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
