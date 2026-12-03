(() => {
  // 6 Karakter Kartun SVG Original (Bukan Emoji Sistem)
  const CHARACTERS = [
    {
      id: 'astro',
      bg: 'linear-gradient(135deg,#fde047,#f97316)',
      svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#1e293b" stroke="#fff" stroke-width="3"/><rect x="16" y="22" width="32" height="22" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/><path d="M23 33 Q26 28 29 33" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M35 33 Q38 28 41 33" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="10" r="4" fill="#ef4444"/></svg>`
    },
    {
      id: 'melon',
      bg: 'linear-gradient(135deg,#86efac,#22c55e)',
      svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#16a34a" stroke="#14532d" stroke-width="3"/><path d="M22 14 C16 26 16 42 22 54" stroke="#14532d" stroke-width="3.5" fill="none"/><path d="M32 12 V56" stroke="#14532d" stroke-width="3.5"/><path d="M42 14 C48 26 48 42 42 54" stroke="#14532d" stroke-width="3.5" fill="none"/><path d="M32 12 C34 6 42 6 40 12" fill="none" stroke="#84cc16" stroke-width="3.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'tycoon',
      bg: 'linear-gradient(135deg,#93c5fd,#2563eb)',
      svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="38" r="18" fill="#fed7aa" stroke="#7c2d12" stroke-width="2.5"/><rect x="18" y="8" width="28" height="17" rx="3" fill="#1e293b"/><rect x="12" y="23" width="40" height="5" rx="2.5" fill="#0f172a"/><rect x="18" y="20" width="28" height="3.5" fill="#ef4444"/><circle cx="25" cy="37" r="2.8" fill="#0f172a"/><circle cx="39" cy="37" r="2.8" fill="#0f172a"/><path d="M24 46 Q32 51 40 46" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
    },
    {
      id: 'cat',
      bg: 'linear-gradient(135deg,#f9a8d4,#ec4899)',
      svg: `<svg viewBox="0 0 64 64"><polygon points="14,14 26,22 16,32" fill="#fb923c" stroke="#7c2d12" stroke-width="2.5"/><polygon points="50,14 38,22 48,32" fill="#fb923c" stroke="#7c2d12" stroke-width="2.5"/><circle cx="32" cy="36" r="19" fill="#fdba74" stroke="#7c2d12" stroke-width="2.5"/><circle cx="25" cy="35" r="3" fill="#0f172a"/><circle cx="39" cy="35" r="3" fill="#0f172a"/><polygon points="32,40 28,37 36,37" fill="#ec4899"/><path d="M26 44 Q32 48 38 44" stroke="#7c2d12" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`
    },
    {
      id: 'crown',
      bg: 'linear-gradient(135deg,#c4b5fd,#7c3aed)',
      svg: `<svg viewBox="0 0 64 64"><path d="M12 46 L16 20 L27 32 L32 16 L37 32 L48 20 L52 46 Z" fill="#facc15" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="46" width="40" height="7" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><circle cx="32" cy="38" r="3.5" fill="#ef4444"/></svg>`
    },
    {
      id: 'bot',
      bg: 'linear-gradient(135deg,#67e8f9,#0284c7)',
      svg: `<svg viewBox="0 0 64 64"><rect x="14" y="18" width="36" height="32" rx="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/><rect x="20" y="25" width="24" height="14" rx="5" fill="#0f172a"/><circle cx="27" cy="32" r="3.5" fill="#38bdf8"/><circle cx="37" cy="32" r="3.5" fill="#38bdf8"/><line x1="32" y1="18" x2="32" y2="10" stroke="#0f172a" stroke-width="3"/><circle cx="32" cy="9" r="3.5" fill="#f43f5e"/></svg>`
    }
  ];

  const EMPTY_SILHOUETTE = `<svg viewBox="0 0 64 64"><circle cx="32" cy="24" r="11" fill="#1e6f7d" opacity="0.55"/><path d="M14 54 C16 39 48 39 50 54" fill="#1e6f7d" opacity="0.55"/></svg>`;
  const TIPS = [
    'Jangan lupa kuasai satu set warna kota agar sewa berlipat ganda!',
    'Tips: Bangun rumah secara merata untuk menekan keuangan lawan.',
    'Tips: Mode Hotspot bisa dimainkan 2–4 HP tanpa kuota internet.',
    'Tips: Gunakan fitur Hipotek jika uang tunai mulai menipis.'
  ];
  const MODE_INFO = {
    classic: { label: 'KLASIK • VS BOT', title: 'Siapkan Meja Klasik' },
    fast: { label: 'MODE CEPAT • BOT PRO', title: 'Siapkan Duel Cepat' },
    passplay: { label: 'PASS & PLAY • 1 HP', title: 'Atur Pemain di 1 HP' },
    hotspot: { label: 'MEJA HOTSPOT • OFFLINE', title: 'Menunggu Pemain Hotspot...' }
  };

  const state = {
    profile: {
      name: localStorage.getItem('mk_name') || 'Pemain 1',
      charId: localStorage.getItem('mk_char') || 'astro'
    },
    settings: {
      music: localStorage.getItem('mk_music') !== 'false',
      sfx: localStorage.getItem('mk_sfx') !== 'false',
      vibe: localStorage.getItem('mk_vibe') !== 'false'
    },
    mode: 'classic',
    playerCount: 4,
    hotspotRole: 'host',
    slots: []
  };

  SoundEngine.setConfig(state.settings);

  // Unlock audio otomatis pada sentuhan pertama
  document.addEventListener('pointerdown', () => SoundEngine.unlock(), { once: true });

  const getChar = id => CHARACTERS.find(c => c.id === id) || CHARACTERS[0];

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  let toastTimer = null;
  function showToast(text) {
    const t = document.getElementById('toast');
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function syncProfileAndAudioUI() {
    const ch = getChar(state.profile.charId);
    const box = document.getElementById('home-avatar-box');
    box.style.background = ch.bg;
    box.innerHTML = ch.svg;
    document.getElementById('home-player-name').textContent = state.profile.name;

    document.getElementById('sw-music').classList.toggle('on', state.settings.music);
    document.getElementById('sw-sfx').classList.toggle('on', state.settings.sfx);
    document.getElementById('sw-vibe').classList.toggle('on', state.settings.vibe);

    document.getElementById('music-slash').style.display = state.settings.music ? 'none' : 'block';
    document.getElementById('sfx-slash').style.display = state.settings.sfx ? 'none' : 'block';
    document.getElementById('dock-music-label').textContent = state.settings.music ? 'MUSIK ON' : 'MUSIK OFF';
    document.getElementById('dock-sfx-label').textContent = state.settings.sfx ? 'SFX ON' : 'SFX OFF';
  }

  // ==================== 1. SPLASH ANIMATION ====================
  function runSplash() {
    const bar = document.getElementById('splash-progress');
    const tip = document.getElementById('splash-tip');
    tip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];

    let p = 0;
    const timer = setInterval(() => {
      p += Math.floor(Math.random() * 18) + 14;
      if (p >= 100) {
        p = 100;
        bar.style.width = '100%';
        clearInterval(timer);
        setTimeout(() => showScreen('screen-home'), 320);
      } else {
        bar.style.width = p + '%';
      }
    }, 240);
  }

  // ==================== 2. LOBBY MEJA HIJAU ====================
  function buildLobbySlots() {
    const botNames = ['William', 'Timothy', 'Steven'];
    const botChars = ['melon', 'tycoon', 'cat'];
    state.slots = [
      { active: true, name: state.profile.name, charId: state.profile.charId, plate: 'plate-red', isBot: false }
    ];

    const plates = ['plate-red', 'plate-blue', 'plate-green', 'plate-purple'];
    for (let i = 1; i < 4; i++) {
      const active = i < state.playerCount;
      const isHotspot = state.mode === 'hotspot';
      const isPP = state.mode === 'passplay';
      state.slots.push({
        active,
        name: !active ? 'Kosong' : isHotspot ? 'Menunggu...' : isPP ? `Pemain ${i + 1}` : botNames[i - 1],
        charId: isHotspot ? null : botChars[i - 1],
        plate: active ? plates[i] : 'plate-empty',
        isBot: !isPP && !isHotspot
      });
    }
    renderLobbySlots();
  }

  function renderLobbySlots() {
    state.slots.forEach((slot, idx) => {
      const container = document.getElementById('slot-' + idx);
      const hasChar = slot.active && slot.charId;
      const ch = hasChar ? getChar(slot.charId) : null;

      container.innerHTML = `
        <div class="slot-avatar ${hasChar ? '' : 'empty'}" style="${ch ? 'background:' + ch.bg : ''}">
          ${ch ? ch.svg : EMPTY_SILHOUETTE}
        </div>
        <div class="slot-plate ${slot.plate}">${slot.name}</div>
      `;
    });
  }

  function openLobby(mode) {
    SoundEngine.cardTap();
    state.mode = mode;
    const info = MODE_INFO[mode];
    document.getElementById('lobby-mode-label').textContent = info.label;
    document.getElementById('lobby-status-title').textContent = info.title;
    document.getElementById('lobby-tip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    document.getElementById('hotspot-inline-panel').style.display = mode === 'hotspot' ? 'block' : 'none';
    buildLobbySlots();
    showScreen('screen-lobby');
  }

  // ==================== 3. TRANSISI LAYAR VS ====================
  function launchMatchWithVS() {
    SoundEngine.vsImpact();
    const activePlayers = state.slots.filter(s => s.active);
    const leftEl = document.getElementById('vs-left-team');
    const rightEl = document.getElementById('vs-right-team');
    leftEl.innerHTML = '';
    rightEl.innerHTML = '';

    activePlayers.forEach((p, i) => {
      const ch = getChar(p.charId || CHARACTERS[(i + 1) % CHARACTERS.length].id);
      const card = document.createElement('div');
      card.className = 'player-slot';
      card.innerHTML = `
        <div class="slot-avatar" style="background:${ch.bg}">${ch.svg}</div>
        <div class="slot-plate ${i < Math.ceil(activePlayers.length / 2) ? 'plate-red' : 'plate-blue'}">${p.name}</div>
      `;
      if (i < Math.ceil(activePlayers.length / 2)) leftEl.appendChild(card);
      else rightEl.appendChild(card);
    });

    showScreen('screen-vs');

    setTimeout(() => {
      showScreen('screen-table-preview');
    }, 1850);
  }

  // ==================== EVENT LISTENERS ====================
  document.querySelectorAll('.game-card').forEach(btn => {
    btn.addEventListener('click', () => openLobby(btn.dataset.launch));
  });

  document.getElementById('btn-lobby-back').addEventListener('click', () => {
    SoundEngine.back();
    showScreen('screen-home');
  });

  document.querySelectorAll('.cpill').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundEngine.uiClick();
      document.querySelectorAll('.cpill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.playerCount = Number(btn.dataset.pcount);
      buildLobbySlots();
    });
  });

  document.querySelectorAll('.hs-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      SoundEngine.uiClick();
      document.querySelectorAll('.hs-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.hotspotRole = tab.dataset.hs;
      document.getElementById('hs-host-info').style.display = state.hotspotRole === 'host' ? 'block' : 'none';
      document.getElementById('hs-join-input').style.display = state.hotspotRole === 'join' ? 'inline-block' : 'none';
    });
  });

  document.getElementById('btn-launch-match').addEventListener('click', launchMatchWithVS);

  document.getElementById('btn-exit-preview').addEventListener('click', () => {
    SoundEngine.back();
    showScreen('screen-home');
  });

  document.getElementById('btn-demo-roll').addEventListener('click', () => {
    SoundEngine.diceShake();
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    showToast(`Dadu Uji Coba: ${d1} + ${d2} = ${d1 + d2}`);
  });

  // Modal Profil & Karakter
  function openProfileModal() {
    SoundEngine.uiClick();
    document.getElementById('input-player-name').value = state.profile.name;
    const grid = document.getElementById('char-grid');
    grid.innerHTML = '';
    CHARACTERS.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'char-opt' + (c.id === state.profile.charId ? ' selected' : '');
      b.style.background = c.bg;
      b.innerHTML = c.svg;
      b.addEventListener('click', () => {
        SoundEngine.uiClick();
        grid.querySelectorAll('.char-opt').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected');
        b.dataset.cid = c.id;
      });
      b.dataset.cid = c.id;
      grid.appendChild(b);
    });
    document.getElementById('modal-profile').classList.add('open');
  }

  document.getElementById('btn-open-profile').addEventListener('click', openProfileModal);
  document.getElementById('btn-open-avatars').addEventListener('click', openProfileModal);

  document.getElementById('btn-save-profile').addEventListener('click', () => {
    const sel = document.querySelector('#char-grid .char-opt.selected');
    state.profile.name = document.getElementById('input-player-name').value.trim() || 'Pemain 1';
    if (sel) state.profile.charId = sel.dataset.cid;
    localStorage.setItem('mk_name', state.profile.name);
    localStorage.setItem('mk_char', state.profile.charId);
    syncProfileAndAudioUI();
    SoundEngine.cardTap();
    document.getElementById('modal-profile').classList.remove('open');
    showToast('Profil & karakter diperbarui!');
  });

  document.getElementById('btn-open-settings').addEventListener('click', () => {
    SoundEngine.uiClick();
    document.getElementById('modal-settings').classList.add('open');
  });

  document.getElementById('btn-open-rules').addEventListener('click', () => {
    SoundEngine.uiClick();
    document.getElementById('modal-rules').classList.add('open');
  });

  function toggleSetting(key) {
    state.settings[key] = !state.settings[key];
    localStorage.setItem('mk_' + key, state.settings[key]);
    SoundEngine.setConfig(state.settings);
    SoundEngine.uiClick();
    syncProfileAndAudioUI();
  }

  document.getElementById('sw-music').addEventListener('click', () => toggleSetting('music'));
  document.getElementById('sw-sfx').addEventListener('click', () => toggleSetting('sfx'));
  document.getElementById('sw-vibe').addEventListener('click', () => toggleSetting('vibe'));
  document.getElementById('btn-toggle-music-dock').addEventListener('click', () => toggleSetting('music'));
  document.getElementById('btn-toggle-sfx-dock').addEventListener('click', () => toggleSetting('sfx'));

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundEngine.back();
      document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    });
  });

  syncProfileAndAudioUI();
  runSplash();
})();
