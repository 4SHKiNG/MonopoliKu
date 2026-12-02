(() => {
  const AVATARS = ['🎩', '🚗', '🚢', '✈️', '👑', '🚀'];
  const PLAYER_COLORS = ['#ef4444', '#2563eb', '#22c55e', '#f59e0b'];

  const state = {
    profile: {
      name: localStorage.getItem('mk_name') || 'Pemain 1',
      avatar: localStorage.getItem('mk_avatar') || '🎩'
    },
    settings: {
      sfx: localStorage.getItem('mk_sfx') !== 'false',
      vibe: localStorage.getItem('mk_vibe') !== 'false'
    },
    matchConfig: {
      aiCount: 4,
      aiLevel: 'medium',
      startCash: 1500,
      ppCount: 2,
      hotspotRole: 'host'
    }
  };

  SoundEngine.setConfig(state.settings.sfx, state.settings.vibe);

  // Elemen DOM
  const el = {
    profileName: document.getElementById('profile-name-display'),
    profileAvatar: document.getElementById('profile-avatar-display'),
    soundIcon: document.getElementById('sound-icon'),
    toggleSfx: document.getElementById('toggle-sfx'),
    toggleVibe: document.getElementById('toggle-vibe'),
    inputName: document.getElementById('input-profile-name'),
    avatarPicker: document.getElementById('avatar-picker'),
    ppList: document.getElementById('pp-players-list'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2500);
  }

  function openModal(id) {
    SoundEngine.pop();
    document.getElementById(id).classList.add('open');
  }

  function closeAllModals() {
    SoundEngine.back();
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
  }

  function syncUI() {
    el.profileName.textContent = state.profile.name;
    el.profileAvatar.textContent = state.profile.avatar;
    el.soundIcon.textContent = state.settings.sfx ? '🔊' : '🔇';
    el.toggleSfx.classList.toggle('on', state.settings.sfx);
    el.toggleVibe.classList.toggle('on', state.settings.vibe);
  }

  function renderAvatarPicker(selected) {
    el.avatarPicker.innerHTML = '';
    AVATARS.forEach(emoji => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-opt' + (emoji === selected ? ' selected' : '');
      btn.textContent = emoji;
      btn.addEventListener('click', () => {
        SoundEngine.click();
        el.avatarPicker.querySelectorAll('.avatar-opt').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
      el.avatarPicker.appendChild(btn);
    });
  }

  function renderPassPlayInputs(count) {
    el.ppList.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'pp-item';
      wrap.innerHTML = `
        <div class="pp-badge" style="background:${PLAYER_COLORS[i]}">${AVATARS[i]}</div>
        <input class="pp-input" type="text" maxlength="12" value="${i === 0 ? state.profile.name : 'Pemain ' + (i + 1)}" />
      `;
      el.ppList.appendChild(wrap);
    }
  }

  // Event tombol mode utama
  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      const mode = card.dataset.mode;
      if (mode === 'ai') openModal('modal-ai');
      if (mode === 'passplay') {
        renderPassPlayInputs(state.matchConfig.ppCount);
        openModal('modal-passplay');
      }
      if (mode === 'hotspot') openModal('modal-hotspot');
    });
  });

  // Event tombol bar atas
  document.getElementById('btn-profile').addEventListener('click', () => {
    el.inputName.value = state.profile.name;
    renderAvatarPicker(state.profile.avatar);
    openModal('modal-profile');
  });

  document.getElementById('btn-rules').addEventListener('click', () => openModal('modal-rules'));
  document.getElementById('btn-settings').addEventListener('click', () => openModal('modal-settings'));

  document.getElementById('btn-sound-quick').addEventListener('click', () => {
    state.settings.sfx = !state.settings.sfx;
    localStorage.setItem('mk_sfx', state.settings.sfx);
    SoundEngine.setConfig(state.settings.sfx, state.settings.vibe);
    SoundEngine.toggle(state.settings.sfx);
    syncUI();
    showToast(state.settings.sfx ? 'Suara aktif' : 'Suara dimatikan');
  });

  // Tutup modal
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  // Chip selector
  document.querySelectorAll('.chip-group').forEach(group => {
    const key = group.dataset.group;
    group.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        SoundEngine.click();
        group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const val = isNaN(chip.dataset.val) ? chip.dataset.val : Number(chip.dataset.val);
        state.matchConfig[key] = val;
        if (key === 'ppCount') renderPassPlayInputs(val);
      });
    });
  });

  // Tab Hotspot
  document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      SoundEngine.click();
      document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      state.matchConfig.hotspotRole = tab.dataset.tab;
      document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
    });
  });

  // Simpan Profil
  document.getElementById('btn-save-profile').addEventListener('click', () => {
    const chosenAvatar = el.avatarPicker.querySelector('.avatar-opt.selected')?.textContent || '🎩';
    const cleanName = el.inputName.value.trim() || 'Pemain 1';
    state.profile.name = cleanName;
    state.profile.avatar = chosenAvatar;
    localStorage.setItem('mk_name', cleanName);
    localStorage.setItem('mk_avatar', chosenAvatar);
    syncUI();
    SoundEngine.confirm();
    document.getElementById('modal-profile').classList.remove('open');
    showToast('Profil berhasil disimpan!');
  });

  // Toggle Pengaturan
  el.toggleSfx.addEventListener('click', () => {
    state.settings.sfx = !state.settings.sfx;
    localStorage.setItem('mk_sfx', state.settings.sfx);
    SoundEngine.setConfig(state.settings.sfx, state.settings.vibe);
    SoundEngine.toggle(state.settings.sfx);
    syncUI();
  });

  el.toggleVibe.addEventListener('click', () => {
    state.settings.vibe = !state.settings.vibe;
    localStorage.setItem('mk_vibe', state.settings.vibe);
    SoundEngine.setConfig(state.settings.sfx, state.settings.vibe);
    SoundEngine.toggle(state.settings.vibe);
    syncUI();
  });

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    SoundEngine.click();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      showToast('Mode layar penuh diaktifkan');
    } else {
      document.exitFullscreen?.();
    }
  });

  // Aksi Mulai (siap disambungkan ke Papan di Tahap 2)
  document.getElementById('btn-start-ai').addEventListener('click', () => {
    SoundEngine.confirm();
    localStorage.setItem('mk_last_setup', JSON.stringify({ mode: 'ai', ...state.matchConfig }));
    document.getElementById('modal-ai').classList.remove('open');
    showToast(`Setup ${state.matchConfig.aiCount} Pemain (Bot ${state.matchConfig.aiLevel.toUpperCase()}) siap! Lanjut Tahap 2 untuk papan.`);
  });

  document.getElementById('btn-start-pp').addEventListener('click', () => {
    SoundEngine.confirm();
    const names = [...el.ppList.querySelectorAll('.pp-input')].map(i => i.value.trim() || 'Pemain');
    localStorage.setItem('mk_last_setup', JSON.stringify({ mode: 'passplay', players: names }));
    document.getElementById('modal-passplay').classList.remove('open');
    showToast(`Setup Pass & Play (${names.length} pemain) siap! Lanjut Tahap 2 untuk papan.`);
  });

  document.getElementById('btn-start-hotspot').addEventListener('click', () => {
    SoundEngine.confirm();
    document.getElementById('modal-hotspot').classList.remove('open');
    const msg = state.matchConfig.hotspotRole === 'host'
      ? 'UI Host Room siap! Koneksi server lokal akan diaktifkan di Tahap 5.'
      : 'UI Join Room siap! Koneksi WebSocket lokal akan diaktifkan di Tahap 5.';
    showToast(msg);
  });

  syncUI();
})();
