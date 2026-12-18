/* extras.js — Deck the Halls music box for the game (made with code) + Spotify player for the song card */
{
  /* ---------- styles ---------- */
  const st = document.createElement('style');
  st.textContent = `
    #musicBtn{position:fixed;right:18px;bottom:18px;z-index:50;width:52px;height:52px;border-radius:50%;border:1px solid #4A3F6B;background:#2A2440;color:#CDB8F5;display:none;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}
    #musicBtn.on{display:flex}
    #musicBtn:hover{background:#352D52}
    #musicBtn:focus-visible{outline:3px solid #AEDCF5;outline-offset:3px}
    #musicBtn .bars span{display:inline-block;width:3px;margin:0 1px;background:#CDB8F5;border-radius:2px;height:6px;animation:eq 1s ease-in-out infinite}
    #musicBtn .bars span:nth-child(2){animation-delay:.2s}#musicBtn .bars span:nth-child(3){animation-delay:.4s}
    #musicBtn.muted .bars span{animation:none;height:3px;opacity:.5}
    @keyframes eq{50%{height:16px}}
    .spotify{border:0;border-radius:12px;width:100%;height:152px;display:block}
    @media (prefers-reduced-motion:reduce){#musicBtn .bars span{animation:none;height:10px}}
  `;
  document.head.appendChild(st);

  /* ---------- Spotify player in the song card ---------- */
  const lyric = document.getElementById('lyric');
  const card = lyric && lyric.closest('.card');
  let spot = null;
  if (card) {
    spot = document.createElement('iframe');
    spot.className = 'spotify';
    spot.title = 'Blinding Lights on Spotify';
    spot.src = 'https://open.spotify.com/embed/track/0VjIjW4GlUZAMYd2vXMi3b?utm_source=generator&theme=0';
    spot.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    spot.loading = 'lazy';
    const credit = [...card.querySelectorAll('p')].find(p => p.textContent.includes('Blinding Lights'));
    (credit || lyric).after(spot);
  }


  /* ---------- fonts for the diary ---------- */
  const fl = document.createElement('link');
  fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap';
  document.head.appendChild(fl);

  const st2 = document.createElement('style');
  st2.textContent = `
    .karaoke{background:#2A2440;border:1px solid #4A3F6B;border-radius:24px;padding:clamp(24px,4vw,40px);display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center}
    .karaoke h2{font-size:30px;color:#CDB8F5;line-height:1.15}
    .karaoke .ded{color:#A9A3BD;max-width:560px}
    .kl{display:flex;flex-direction:column;gap:6px;font-size:clamp(18px,2.6vw,24px);font-weight:600;line-height:1.4}
    .kl .part{display:flex;flex-direction:column;gap:2px;padding:6px 0;transition:opacity .4s}
    .kl .part.dim{opacity:.35}
    .kl span{color:#8C86A3;transition:color .15s,text-shadow .15s}
    .kl span.sung{color:#CDB8F5}
    .kl span.now{color:#F6D98B;text-shadow:0 0 12px rgba(246,217,139,.7)}
    .khint{font-size:14px;color:#A9A3BD}
    .vid{width:100%;max-width:760px;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#110F18}
    .vid iframe,.vid #jbr{width:100%;height:100%;display:block;border:0}
    .diary{display:flex;flex-direction:column;gap:16px}
    .diary h2{font-family:Caveat,cursive;font-size:44px;color:#CDB8F5;text-align:center;line-height:1}
    .diary .sub{text-align:center;color:#A9A3BD;font-size:15px}
    .strip{display:flex;gap:28px;overflow-x:auto;scroll-snap-type:x mandatory;padding:18px 8px 26px;scrollbar-color:#4A3F6B transparent}
    .pol{flex:none;scroll-snap-align:center;background:#F3E9D2;padding:12px 12px 14px;border-radius:6px;box-shadow:0 10px 28px rgba(0,0,0,.4);width:min(320px,78vw);border:0;cursor:zoom-in;transition:transform .25s;text-align:center}
    .pol:nth-child(odd){transform:rotate(-2deg)}.pol:nth-child(even){transform:rotate(2deg)}
    .pol:hover{transform:rotate(0) scale(1.03)}
    .pol img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:2px;background:#ddd}
    .pol b{display:block;font-family:Caveat,cursive;font-size:22px;line-height:1.15;font-weight:700;color:#4A3428;padding-top:8px;min-height:36px}
    .navrow{display:flex;justify-content:center;gap:12px}
    .navrow button,.lb button{width:48px;height:48px;border-radius:50%;border:1px solid #4A3F6B;background:#2A2440;color:#CDB8F5;font-size:20px}
    .navrow button:hover,.lb button:hover{background:#352D52}
    .lb{border:0;padding:0;background:transparent;width:min(94vw,1100px);max-width:94vw;max-height:94vh;overflow:auto}
    .lb::backdrop{background:rgba(10,9,15,.88)}
    .lb figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:10px}
    .lb img{max-width:100%;max-height:78vh;height:auto;border-radius:10px;display:block}
    .lb figcaption{font-family:Caveat,cursive;font-size:28px;color:#F3E9D2;min-height:34px}
    .lb #lbDate{color:#AEDCF5;font-size:14px;margin:0}
    .lb #lbDate:empty{display:none}
    .lb #lbStory{color:#EDE9F7;max-width:640px;text-align:center;font-size:17px;line-height:1.55;margin:0 12px}
    .lb img{max-height:62vh!important}
    .lb .row{display:flex;gap:12px;justify-content:center}
    @media (prefers-reduced-motion:reduce){.pol,.pol:nth-child(n){transform:none}}
  `;
  document.head.appendChild(st2);

  /* ---------- Jingle Bell Rock: official lyric video (YouTube) ---------- */
  const gift = document.getElementById('gift');
  const kar = document.createElement('section');
  kar.className = 'karaoke';
  kar.innerHTML = '<p class="lab">KARAOKE NIGHT</p><h2>Jingle Bell Rock</h2>' +
    '<p class="ded">For the boy who sang this for me on my birthday, even though singing in front of people isn&#39;t his thing</p>' +
    '<div class="vid"><div id="jbr"></div></div><p class="khint">Turn your volume up and sing along with me</p>';
  const firstGrid = gift && gift.querySelector('.grid');
  if (firstGrid) firstGrid.after(kar);

  let yt = null, ytReady = false, wantPlay = false;
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player('jbr', {
      host: 'https://www.youtube-nocookie.com',
      videoId: 'Gqwk7uR1BI8',
      playerVars: { rel: 0, playsinline: 1, modestbranding: 1 },
      events: {
        onReady: () => { ytReady = true; if (wantPlay) yt.playVideo(); },
        onStateChange: e => { if (e.data === 1 && started && !muted) setMuted(true); }
      }
    });
  };
  const ys = document.createElement('script'); ys.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(ys);
  function playRock() {
    wantPlay = true;
    if (ytReady) yt.playVideo();
  }
  const ob = document.getElementById('openBtn'), sb = document.getElementById('skipBtn');
  [ob, sb].forEach(b => b && b.addEventListener('click', () => {
    if (typeof stopCarol === 'function') stopCarol();
    playRock();
  }));

  /* ---------- Our shared diary ---------- */
  const photos = [
    ['photo-04.jpg', 'Our Japanese beach day', 'Sept 4, 2026', 'You took me to the beach again, this time in a world that felt like Japan.'],
    ['photo-05.jpg', 'Two butterflies', 'Sept 6, 2026', 'Exploring a white palace and trying to take pictures in the mirror, when two butterflies showed up: a blue one and an orange one. One for each of us.'],
    ['photo-06.jpg', 'Holding hands at the beach', 'Sept 13, 2026', 'You took me to the beach because you know I love it. It was the first time my face and body tracking worked, and we held hands.'],
    ['photo-07.jpg', 'I love you, Chan', 'Oct 4, 2026', 'Exploring a new world and drawing together.'],
    ['photo-03.jpg', 'Antarctica expedition', 'Nov 29, 2026', 'Climbing a mountain in Antarctica with all our gear. I kept falling and we had to restart so many times, and you were always so patient with me.'],
    ['photo-02.jpg', 'Dancing into the sunset', 'Dec 6, 2026', 'We went dancing and watched the sunset together.'],
    ['photo-01.jpg', 'Bingo date with Rose & Reyna', 'Dec 12, 2026', 'Our bingo date at the lighthouse, with our matching little ducks: mine is Rose and yours is Reyna.']
  ];
  const diary = document.createElement('section');
  diary.className = 'diary card';
  diary.innerHTML = '<h2>Our adventures</h2><p class="sub">Every world we have explored together</p><div class="strip" id="strip"></div>' +
    '<div class="navrow"><button id="dPrev" aria-label="Previous photo">‹</button><button id="dNext" aria-label="Next photo">›</button></div>';
  const strip = diary.querySelector('#strip');
  photos.forEach(([src, cap, date], k) => {
    const b = document.createElement('button'); b.className = 'pol'; b.setAttribute('aria-label', 'Open photo ' + (k + 1));
    const im = document.createElement('img'); im.src = src; im.alt = cap; im.loading = 'lazy';
    const c = document.createElement('b'); c.textContent = cap;
    b.append(im, c); b.addEventListener('click', () => openLb(k)); strip.appendChild(b);
  });
  const letter = document.querySelector('.letter');
  if (letter) letter.before(diary); else if (gift) gift.appendChild(diary);
  const step = dir => strip.scrollBy({ left: dir * (strip.firstElementChild.offsetWidth + 28), behavior: 'smooth' });
  diary.querySelector('#dPrev').addEventListener('click', () => step(-1));
  diary.querySelector('#dNext').addEventListener('click', () => step(1));

  const lb = document.createElement('dialog'); lb.className = 'lb';
  lb.innerHTML = '<figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption><p id="lbDate"></p><p id="lbStory"></p><div class="row"><button id="lbP" aria-label="Previous">‹</button><button id="lbX" aria-label="Close">×</button><button id="lbN" aria-label="Next">›</button></div></figure>';
  document.body.appendChild(lb);
  let cur = 0;
  function showLb() { const [src, cap, date, story] = photos[cur]; const im = lb.querySelector('#lbImg'); im.src = src; im.alt = cap; lb.querySelector('#lbCap').textContent = cap; lb.querySelector('#lbDate').textContent = date; lb.querySelector('#lbStory').textContent = story; }
  function openLb(k) { cur = k; showLb(); try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); } }
  lb.querySelector('#lbP').addEventListener('click', () => { cur = (cur + photos.length - 1) % photos.length; showLb(); });
  lb.querySelector('#lbN').addEventListener('click', () => { cur = (cur + 1) % photos.length; showLb(); });
  lb.querySelector('#lbX').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') lb.querySelector('#lbP').click();
    if (e.key === 'ArrowRight') lb.querySelector('#lbN').click();
  });

  /* ---------- Music box for the game ---------- */
  /* Deck the Halls (traditional, public domain) */
  const N = { C3:130.81, F3:174.61, G3:196.00, B4:493.88, C5:523.25, D5:587.33, E5:659.25, F5:698.46, G5:783.99, A5:880.00, B5:987.77, C6:1046.50 };
  const P1 = [['G5',1.5],['F5',.5],['E5',1],['D5',1], ['C5',1],['D5',1],['E5',1],['C5',1], ['D5',.5],['E5',.5],['F5',.5],['D5',.5],['E5',1.5],['D5',.5], ['C5',1],['B4',1],['C5',2]];
  const P2 = [['D5',1.5],['E5',.5],['F5',1],['D5',1], ['E5',1.5],['F5',.5],['G5',1],['D5',1], ['E5',.5],['F5',.5],['G5',1],['A5',.5],['B5',.5],['C6',1], ['B5',1],['A5',1],['G5',2]];
  const P3 = [['G5',1.5],['F5',.5],['E5',1],['D5',1], ['C5',1],['D5',1],['E5',1],['C5',1], ['A5',.5],['A5',.5],['A5',.5],['A5',.5],['G5',1.5],['F5',.5], ['E5',1],['D5',1],['C5',2]];
  const melody = [...P1, ...P1, ...P2, ...P3];
  const bass = ['C3','F3','G3','C3','C3','F3','G3','C3','G3','C3','C3','G3','C3','F3','F3','C3'];
  const BEAT = 60 / 150;

  let ctx = null, master = null, timer = null, muted = false, started = false;
  let i = 0, songStart = 0, noteTime = 0;

  function bell(f, t, vol, len, type) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    o2.type = 'sine'; o2.frequency.value = f * 2;
    const g2 = ctx.createGain(); g2.gain.value = .25;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.start(t); o2.start(t); o.stop(t + len + .05); o2.stop(t + len + .05);
  }

  function schedule() {
    while (noteTime < ctx.currentTime + 0.25) {
      if (i === 0) {
        songStart = noteTime;
        bass.forEach((b, bar) => {
          bell(N[b], songStart + bar * 4 * BEAT, .16, 1.1, 'triangle');
          bell(N[b], songStart + (bar * 4 + 2) * BEAT, .11, .9, 'triangle');
        });
      }
      const [n, d] = melody[i];
      bell(N[n], noteTime, .2, Math.max(.6, d * BEAT * 1.6), 'sine');
      noteTime += d * BEAT;
      i++;
      if (i >= melody.length) { i = 0; noteTime += 2 * BEAT; }
    }
  }

  const btn = document.createElement('button');
  btn.id = 'musicBtn';
  btn.innerHTML = '<span class="bars" aria-hidden="true"><span></span><span></span><span></span></span>';
  document.body.appendChild(btn);

  function setMuted(m) {
    muted = m;
    btn.classList.toggle('muted', m);
    btn.setAttribute('aria-label', m ? 'Play music' : 'Pause music');
    btn.title = m ? 'Play music' : 'Pause music';
    if (!ctx) return;
    if (m) ctx.suspend(); else ctx.resume();
  }

  function startMusic() {
    if (started) return;
    started = true;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination);
      noteTime = ctx.currentTime + .15; i = 0;
      timer = setInterval(schedule, 60);
      btn.classList.add('on');
      setMuted(false);
    } catch (e) { /* no audio available: the page still works */ }
  }

  btn.addEventListener('click', () => setMuted(!muted));
  function stopCarol() {
    if (started && !muted) setMuted(true);
    btn.classList.remove('on');
  }
  const sBtn = document.getElementById('startBtn');
  if (sBtn) sBtn.addEventListener('click', startMusic);

  /* pause the music box when he presses play on Spotify */
  addEventListener('blur', () => {
    setTimeout(() => { if (spot && document.activeElement === spot && started && !muted) setMuted(true); }, 0);
  });
}
