// Script para la tarjeta de cumpleaños
(() => {
  const nameInput = document.getElementById('nameInput');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const playBtn = document.getElementById('playBtn');
  const resetBtn = document.getElementById('resetBtn');
  const reveal = document.getElementById('reveal');
  const revealedText = document.getElementById('revealedText');
  const customMessage = document.getElementById('customMessage');
  const messageInput = document.getElementById('messageInput');
  const confettiCanvas = document.getElementById('confetti');
  const imageInput = document.getElementById('imageInput');
  const imagePreview = document.getElementById('imagePreview');
  const audioInput = document.getElementById('audioInput');
  const audioPlayer = document.getElementById('audioPlayer');
  let customImageURL = null;
  let customAudioURL = null;
  let useCustomAudio = false;

  // Canvas confetti setup
  const ctx = confettiCanvas.getContext('2d');
  let ww = confettiCanvas.width = window.innerWidth;
  let wh = confettiCanvas.height = window.innerHeight;
  let particles = [];

  window.addEventListener('resize', () => {
    ww = confettiCanvas.width = window.innerWidth;
    wh = confettiCanvas.height = window.innerHeight;
  });

  function random(min, max){ return Math.random()*(max-min)+min }

  function spawnConfetti(count=120){
    particles = [];
    const colors = ['#FF6F91','#FF9A8B','#FFD166','#6EE7B7','#A78BFA'];
    for(let i=0;i<count;i++){
      particles.push({
        x: random(0, ww),
        y: random(-wh, 0),
        vx: random(-2,2),
        vy: random(2,7),
        size: Math.floor(random(6,14)),
        color: colors[Math.floor(Math.random()*colors.length)],
        rot: random(0,360),
        rotSpeed: random(-6,6)
      });
    }
  }

  let running = false;
  function renderConfetti(duration=4000){
    if(running) return; // prevent overlapping
    running = true;
    spawnConfetti(140);
    const t0 = performance.now();
    function frame(now){
      const dt = now - t0;
      ctx.clearRect(0,0,ww,wh);
      for(let p of particles){
        p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.rot += p.rotSpeed;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot*Math.PI/180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        ctx.restore();
      }
      // remove off-screen
      particles = particles.filter(p => p.y < wh + 50);
      if(dt < duration) requestAnimationFrame(frame);
      else{ ctx.clearRect(0,0,ww,wh); running=false }
    }
    requestAnimationFrame(frame);
  }

  // Simple melody (Happy Birthday pattern) using WebAudio
  function playMelody(){
    try{
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const seq = [
        [262,0.35],[262,0.35],[294,0.7],[262,0.7],[349,0.7],[330,1.05],
        [262,0.35],[262,0.35],[294,0.7],[262,0.7],[392,0.7],[349,1.05],
        [262,0.35],[262,0.35],[523,0.7],[440,0.7],[349,0.7],[330,0.7],[294,1.05],
        [466,0.35],[466,0.35],[440,0.7],[349,0.7],[392,0.7],[349,1.05]
      ];
      let t = now;
      for(const [freq,dur] of seq){
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.16, t+0.01);
        g.gain.linearRampToValueAtTime(0.0, t+dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t+dur+0.02);
        t += dur;
      }
    }catch(e){ console.warn('Audio no disponible', e) }
  }

  // Typing effect for custom message
  function typeMessage(text, targetEl, speed=28){
    targetEl.textContent = '';
    let i=0;
    return new Promise(resolve => {
      const id = setInterval(()=>{
        targetEl.textContent += text.charAt(i);
        i++;
        if(i>=text.length){ clearInterval(id); resolve() }
      }, speed);
    });
  }

  async function personalize(){
    const name = (nameInput.value || '').trim();
    const finalName = name ? name : 'mi amor';
    revealedText.textContent = `¡Feliz cumpleaños, ${finalName}!`;
    reveal.classList.remove('hidden');
    // animate: small scale effect
    reveal.style.transform = 'translateY(0) scale(1)';
    customMessage.textContent = '';
    await typeMessage(messageInput.value || '', customMessage, 24);
    // play custom audio if provided, otherwise melody
    if(useCustomAudio && audioPlayer.src){
      try{ audioPlayer.currentTime = 0; audioPlayer.play(); }catch(e){ console.warn('No se pudo reproducir audio:', e); playMelody() }
    }else{
      playMelody();
    }
    renderConfetti(4500);
  }

  surpriseBtn.addEventListener('click', ()=>{ personalize(); });
  playBtn.addEventListener('click', ()=>{
    if(useCustomAudio && audioPlayer.src){ try{ audioPlayer.currentTime = 0; audioPlayer.play(); }catch(e){ playMelody() } }
    else playMelody();
    renderConfetti(4500);
  });

  resetBtn.addEventListener('click', ()=>{
    nameInput.value = '';
    messageInput.value = '¡Que tu día esté lleno de abrazos, risas y amor!';
    reveal.classList.add('hidden');
    revealedText.textContent = '';
    customMessage.textContent = '';
    if(customImageURL){ URL.revokeObjectURL(customImageURL); customImageURL = null }
    if(customAudioURL){ URL.revokeObjectURL(customAudioURL); customAudioURL = null }
    imagePreview.src = '';
    imagePreview.classList.add('hidden');
    audioPlayer.pause(); audioPlayer.src = ''; audioPlayer.classList.add('hidden');
    useCustomAudio = false;
  });

  // allow Enter key on name input to trigger
  nameInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); personalize() } });

  // Prefill defaults for Erika (already set in HTML) and small helpers
  (function setDefaults(){
    if(!nameInput.value) nameInput.value = 'Erika';
    if(!messageInput.value) messageInput.value = 'Erika, cada día a tu lado es un regalo.';
  })();

  // GENERATE nice phrases
  const nicePhrases = [
    'Eres mi sonrisa en los días grises y mi calma en las tormentas.',
    'Contigo aprendí que el amor verdadero es sencillo y profundo.',
    'Tu risa es mi canción favorita; tu abrazo, mi hogar.',
    'Gracias por cada momento: eres mi mejor elección, siempre.',
    'A tu lado todo es más bonito; feliz cumpleaños, mi vida.'
  ];

  const niceBtn = document.getElementById('nicePhraseBtn');
  const editBtn = document.getElementById('editBtn');
  niceBtn.addEventListener('click', ()=>{
    const pick = nicePhrases[Math.floor(Math.random()*nicePhrases.length)];
    messageInput.value = pick;
    messageInput.focus();
  });
  editBtn.addEventListener('click', ()=>{ messageInput.focus(); });

  // IMAGE handling
  imageInput.addEventListener('change', (e)=>{
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    if(customImageURL) URL.revokeObjectURL(customImageURL);
    customImageURL = URL.createObjectURL(f);
    imagePreview.src = customImageURL;
    imagePreview.classList.remove('hidden');
    // show small top image too
    const imageTop = document.getElementById('imageTop');
    if(imageTop){ imageTop.src = customImageURL; imageTop.classList.remove('hidden'); }
  });

  // AUDIO handling
  audioInput.addEventListener('change', (e)=>{
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    if(customAudioURL) URL.revokeObjectURL(customAudioURL);
    customAudioURL = URL.createObjectURL(f);
    audioPlayer.src = customAudioURL;
    audioPlayer.classList.remove('hidden');
    useCustomAudio = true;
  });

  // Try to load a default photo named erika.* from the same folder (jpg/png/gif/webp)
  function tryLoadDefaultPhoto(){
    const candidates = ['erika.jpg','erika.png','erika.gif','erika.webp'];
    const imageTop = document.getElementById('imageTop');
    let found = false;
    for(const c of candidates){
      const img = new Image();
      img.onload = ()=>{
        if(found) return; found = true;
        // use this image both as top and preview
        const url = c;
        if(imageTop){ imageTop.src = url; imageTop.classList.remove('hidden'); }
        if(imagePreview){ imagePreview.src = url; imagePreview.classList.remove('hidden'); }
      };
      img.onerror = ()=>{/* try next */};
      img.src = c;
    }
  }

  // call on load
  tryLoadDefaultPhoto();

})();
