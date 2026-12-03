const MKStore = (() => {
  const SAVE_KEY = 'monopoliku_save_v1';

  const DEFAULT_DATA = {
    profile: {
      name: '4SHKiNG',
      level: 1,
      xp: 0,
      avatarId: 'av-default',
      borderId: 'none',
      pieceId: 'classic-car',
      diceId: 'classic'
    },
    economy: {
      coins: 5000,
      diamonds: 50
    },
    pass: {
      level: 1,
      points: 100,
      isPremium: false,
      claimedFree: [],
      claimedPremium: []
    },
    inventory: {
      avatars: ['av-default'],
      borders: ['none'],
      pieces: ['classic-car'],
      dice: ['classic']
    },
    inbox: [
      {
        id: 'welcome_gift',
        title: 'Hadiah Selamat Datang!',
        desc: 'Modal awal pemain baru MonopoliKu Edisi Kota Dunia.',
        coins: 2500,
        diamonds: 25,
        claimed: false
      }
    ],
    settings: {
      bgm: true,
      sfx: true,
      vibe: true,
      graphics: 'high',
      language: 'id'
    },
    stats: {
      played: 0,
      wins: 0,
      bestNetWorth: 0
    }
  };

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_DATA),
        ...parsed,
        profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) },
        economy: { ...DEFAULT_DATA.economy, ...(parsed.economy || {}) },
        pass: { ...DEFAULT_DATA.pass, ...(parsed.pass || {}) },
        inventory: { ...DEFAULT_DATA.inventory, ...(parsed.inventory || {}) },
        settings: { ...DEFAULT_DATA.settings, ...(parsed.settings || {}) },
        stats: { ...DEFAULT_DATA.stats, ...(parsed.stats || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_DATA);
    }
  }

  function save() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  }

  function xpNeededForLevel(lvl) {
    return 100 + (lvl - 1) * 40;
  }

  function addXP(amount) {
    data.profile.xp += amount;
    while (data.profile.xp >= xpNeededForLevel(data.profile.level)) {
      data.profile.xp -= xpNeededForLevel(data.profile.level);
      data.profile.level++;
    }
    data.pass.points += Math.round(amount * 1.2);
    while (data.pass.points >= 500 && data.pass.level < 30) {
      data.pass.points -= 500;
      data.pass.level++;
    }
    save();
  }

  // Rumus hadiah akhir pertandingan (Dollar netWorth -> Coin & Diamond)
  function calculateMatchReward({ won, netWorthDollar, difficulty = 'normal', isHotspot = false, playerCount = 4 }) {
    const multMap = { easy: 1.0, normal: 1.35, hard: 1.75, expert: 2.25 };
    const mult = isHotspot ? 2.0 : (multMap[difficulty] || 1.35);
    const playerBonus = 1 + (playerCount - 2) * 0.15;

    const baseCoins = won ? 1800 : 650;
    const wealthCoins = Math.min(8000, Math.floor(Math.max(0, netWorthDollar) * 1.1));
    const coins = Math.round((baseCoins + wealthCoins) * mult * playerBonus);

    let diamonds = 0;
    if (won) {
      const baseDia = isHotspot ? 95 : ({ easy: 15, normal: 35, hard: 70, expert: 120 }[difficulty] || 35);
      const wealthDia = Math.min(80, Math.floor(Math.max(0, netWorthDollar) / 120));
      diamonds = Math.round((baseDia + wealthDia) * playerBonus);
    }

    const xp = Math.round((won ? 90 : 40) * mult);
    return { coins, diamonds, xp };
  }

  return {
    get: () => data,
    save,
    xpNeededForLevel,
    addXP,
    calculateMatchReward,
    formatNum(n) {
      return Number(n || 0).toLocaleString('id-ID');
    },
    claimMail(id) {
      const mail = data.inbox.find(m => m.id === id);
      if (!mail || mail.claimed) return null;
      mail.claimed = true;
      data.economy.coins += mail.coins || 0;
      data.economy.diamonds += mail.diamonds || 0;
      save();
      return mail;
    },
    exportCode() {
      return btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    },
    importCode(code) {
      const decoded = decodeURIComponent(escape(atob(code.trim())));
      const parsed = JSON.parse(decoded);
      if (!parsed.profile || !parsed.economy) throw new Error('Format tidak valid');
      data = { ...structuredClone(DEFAULT_DATA), ...parsed };
      save();
      return data;
    }
  };
})();
