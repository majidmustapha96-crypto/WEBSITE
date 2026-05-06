// ===== Hearts (Page 1) =====
const heartEmojis = ['🌸','💗','🌷','💕','🎀','💖'];
const heartsContainer = document.getElementById('heartsContainer');
for (let i = 0; i < 18; i++) {
  const h = document.createElement('div');
  h.classList.add('heart');
  h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.animationDuration = (4 + Math.random() * 6) + 's';
  h.style.animationDelay = (Math.random() * 5) + 's';
  h.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
  heartsContainer.appendChild(h);
}

// ===== Stars (Page 2) =====
const starsContainer = document.getElementById('starsContainer');
for (let i = 0; i < 60; i++) {
  const s = document.createElement('div');
  s.classList.add('star');
  const size = 1 + Math.random() * 3;
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.top = Math.random() * 100 + 'vh';
  s.style.animationDuration = (2 + Math.random() * 4) + 's';
  s.style.animationDelay = (Math.random() * 4) + 's';
  starsContainer.appendChild(s);
}

// ===== Candles =====
const colors = ['#ff6eb4','#c77dff','#74c0fc','#ffd43b','#69db7c'];
const candlesRow = document.getElementById('candlesRow');
for (let i = 0; i < 5; i++) {
  const candle = document.createElement('div');
  candle.classList.add('candle');
  candle.innerHTML = `
    <div class="flame" id="flame${i}"></div>
    <div class="candle-body" style="background:linear-gradient(to bottom,#fff,${colors[i]})"></div>
  `;
  candlesRow.appendChild(candle);
}

// ===== Background Flowers (Page 3) =====
const flowerEmojis = ['🌸','🌷','🌺','🌼','💮','🏵️'];
const bgFlowers = document.getElementById('bgFlowers');
for (let i = 0; i < 22; i++) {
  const f = document.createElement('div');
  f.classList.add('bg-flower');
  f.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
  f.style.left = Math.random() * 100 + 'vw';
  f.style.animationDuration = (7 + Math.random() * 7) + 's';
  f.style.animationDelay = (Math.random() * 8) + 's';
  f.style.fontSize = (1.2 + Math.random() * 1.4) + 'rem';
  bgFlowers.appendChild(f);
}

// ===== Navigation =====
function goToPage2() {
  document.getElementById('page1').style.opacity = '0';
  document.getElementById('page1').style.pointerEvents = 'none';
  setTimeout(() => document.getElementById('page2').classList.add('active'), 400);
}

function goBack() {
  document.getElementById('page3').classList.remove('active');
  setTimeout(() => document.getElementById('page2').classList.add('active'), 100);
}

// ===== Show message button (always works) =====
function showMsgBtn() {
  const btn = document.getElementById('msgBtn');
  btn.style.display = 'inline-block';
  btn.style.opacity = '0';
  btn.style.transform = 'translateY(20px)';
  // force reflow
  btn.offsetHeight;
  btn.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  btn.style.opacity = '1';
  btn.style.transform = 'translateY(0)';
}

// ===== Blow Candles =====
let blown = false;
function blowCandles() {
  if (blown) return;
  blown = true;
  document.querySelectorAll('.flame').forEach((f, i) => {
    setTimeout(() => {
      f.style.opacity = '0';
      f.style.transform = 'scaleY(0)';
    }, i * 150);
  });
  setTimeout(() => {
    document.getElementById('blowBtn').style.display = 'none';
    const msg = document.getElementById('hbMsg');
    msg.style.display = 'block';
    requestAnimationFrame(() => requestAnimationFrame(() => msg.classList.add('show')));
    launchConfetti();
    // Show cat after 1s, then msg button after cat (2.6s) + buffer
    setTimeout(showCat, 1000);
  }, 1000);
}

// ===== Cat Scene =====
function showCat() {
  const scene = document.getElementById('catScene');
  if (!scene) {
    // fallback: show button directly if cat element missing
    showMsgBtn();
    return;
  }
  scene.style.display = 'block';
  scene.style.animation = 'none';
  // force reflow to restart animation
  scene.offsetHeight;
  scene.style.animation = 'catAppear 2.6s ease forwards';

  // After animation ends, hide cat and show button
  setTimeout(() => {
    scene.style.display = 'none';
    showMsgBtn();
  }, 2700);
}

// ===== Confetti =====
function launchConfetti() {
  const confettiColors = ['#ff69b4','#fff','#ffe000','#c77dff','#74c0fc','#ff8787','#69db7c'];
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.classList.add('confetti-piece');
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      c.style.width = (6 + Math.random() * 10) + 'px';
      c.style.height = (6 + Math.random() * 10) + 'px';
      c.style.animationDuration = (2 + Math.random() * 3) + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }, i * 30);
  }
}

// ===== Typewriter (Page 3) =====
const fullMessage = `في مثل هذا اليوم ازدادت فتاة اسمها أمال 🌸\nواليوم تكمل 22 عامًا 🎂\n\nأتمنى لكِ كل السرور،\nوأن تحققي جميع أهدافكِ وأحلامكِ ✨💖`;

function goToPage3() {
  document.getElementById('page2').classList.remove('active');
  setTimeout(() => {
    document.getElementById('page3').classList.add('active');
    setTimeout(startTyping, 600);
  }, 400);
}

let typingDone = false;
function startTyping() {
  if (typingDone) return;
  typingDone = true;
  const textEl = document.getElementById('msgText');
  const cursor = document.getElementById('typingCursor');
  textEl.innerHTML = '';
  textEl.appendChild(cursor);
  let i = 0;
  const chars = fullMessage.split('');
  function typeNext() {
    if (i >= chars.length) {
      setTimeout(() => document.getElementById('backBtn').classList.add('show'), 400);
      return;
    }
    const ch = chars[i];
    if (ch === '\n') {
      textEl.insertBefore(document.createElement('br'), cursor);
    } else {
      const span = document.createElement('span');
      span.textContent = ch;
      textEl.insertBefore(span, cursor);
    }
    i++;
    setTimeout(typeNext, ch === '\n' ? 320 : 45);
  }
  typeNext();
}