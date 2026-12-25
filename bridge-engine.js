export const DEFAULT_CONFIG = {
  Port: 3000,
  ToggleOverlayKey: 'O',
  ShowXpPopups: true,
  ShowSkillProgress: true,
  SyncToolsOnJoin: true,
  SyncSkillsOnJoin: true,
  SyncProfessions: false,
  SeasonalStarterSeeds: true,
  SpringSeedId: '(O)472',
  SummerSeedId: '(O)484',
  FallSeedId: '(O)491',
  WinterSeedId: '(O)PowdermelonSeeds',
};

export const RANDOM_ITEM_POOL = [
  { id: '330', name: 'Глина', weight: 10, min: 1, max: 5 },
  { id: '382', name: 'Вугілля', weight: 10, min: 1, max: 5 },
  { id: '378', name: 'Мідна руда', weight: 8, min: 1, max: 4 },
  { id: '380', name: 'Залізна руда', weight: 8, min: 1, max: 3 },
  { id: '390', name: 'Камінь', weight: 6, min: 5, max: 10 },
  { id: '388', name: 'Деревина', weight: 6, min: 5, max: 10 },
  { id: '80', name: 'Кварц', weight: 6, min: 1, max: 3 },
  { id: '771', name: 'Волокно', weight: 6, min: 3, max: 6 },
  { id: '535', name: 'Жеода', weight: 5, min: 1, max: 1 },
  { id: '536', name: 'Замерзла жеода', weight: 5, min: 1, max: 1 },
  { id: '537', name: 'Магмова жеода', weight: 4, min: 1, max: 1 },
  { id: '749', name: 'Омні-жеода', weight: 3, min: 1, max: 1 },
  { id: '60', name: 'Смарагд', weight: 2, min: 1, max: 1 },
  { id: '62', name: 'Аквамарин', weight: 2, min: 1, max: 1 },
  { id: '64', name: 'Рубін', weight: 2, min: 1, max: 1 },
  { id: '66', name: 'Аметист', weight: 2, min: 1, max: 1 },
  { id: '68', name: 'Топаз', weight: 2, min: 1, max: 1 },
  { id: '70', name: 'Нефрит', weight: 1, min: 1, max: 1 },
  { id: '72', name: 'Діамант', weight: 5, min: 1, max: 1 },
  { id: '788', name: 'Втрачена сокира', weight: 4, min: 1, max: 1 },
  { id: '337', name: 'Іридієвий злиток', weight: 4, min: 1, max: 1 },
  { id: '74', name: 'Призматичний осколок', weight: 2, min: 1, max: 1 },
];

export const ITEM_NAMES = new Map([
  ...RANDOM_ITEM_POOL.map((e) => [`(O)${e.id}`, e.name]),
  ['(O)116', 'Скриня з жеодами'],
  ['(O)142', 'Короп'],
  ['(O)286', 'Вишнева бомба'],
  ['(O)287', 'Бомба'],
  ['(O)288', 'Мегабомба'],
  ['(O)346', 'Пиво'],
  ['(O)384', 'Золота руда'],
  ['(O)386', 'Іридієва руда'],
  ['(O)472', 'Насіння пастернаку'],
  ['(O)484', 'Насіння редиски'],
  ['(O)491', 'Насіння бок-чой'],
  ['(O)791', 'Золотий кокос'],
  ['(O)PowdermelonSeeds', 'Насіння зимової дині'],
  ['(O)MysteryBox', 'Таємнича скринька'],
  ['(O)GoldenMysteryBox', 'Золота таємнича скринька'],
]);

export const GEODE_IDS = ['(O)535', '(O)536', '(O)537', '(O)749', '(O)116', '(O)791'];
export const BOX_IDS = ['(O)MysteryBox', '(O)GoldenMysteryBox'];
export const RARE_LOOT_IDS = new Set(['(O)74', '(O)72', '(O)386', '(O)384']);

export const CREEPY_SOUNDS = ['ghost', 'mummyGasp', 'owl', 'thunder', 'secret1'];

export const SOUNDS = [
  'Duck', 'cluck', 'rooster', 'cat', 'cow', 'pig', 'owl', 'crow',
  'ghost', 'parrot', 'slime', 'goat', 'dinosaur', 'mummyGasp',
  'thunder', 'gasp', 'stardrop', 'achievement', 'explosion', 'fireball',
  'wand', 'stairsdown', 'secret1', 'reward', 'yoba', 'portal', 'healSound',
  'levelUp', 'questcomplete', 'newArtifact', 'crystal', 'fairy', 'powerup',
  'hammer', 'coin', 'swordswipe', 'dirtyHit', 'discoverMineral',
  'axe', 'hoe', 'scissors', 'trashcan', 'openChest', 'shipment',
  'boulderBreak', 'clubhit', 'crit', 'slash', 'cast', 'pullItemFromWater',
  'dwop', 'boop', 'pluck', 'glug', 'sip', 'eating', 'gulp', 'grunt',
  'clack', 'purchase', 'sell', 'bubbles', 'furnace', 'woodWhack',
];

export const MONSTER_PROGRESSION = [
  { type: 'slime', minMineDepth: 0, needsSkullKey: false },
  { type: 'bat', minMineDepth: 0, needsSkullKey: false },
  { type: 'crab', minMineDepth: 0, needsSkullKey: false },
  { type: 'fly', minMineDepth: 0, needsSkullKey: false },
  { type: 'dust', minMineDepth: 40, needsSkullKey: false },
  { type: 'ghost', minMineDepth: 51, needsSkullKey: false },
  { type: 'skeleton', minMineDepth: 71, needsSkullKey: false },
  { type: 'serpent', minMineDepth: 0, needsSkullKey: true },
  { type: 'shadow', minMineDepth: 0, needsSkullKey: true },
];

export const SAFE_WARP_LOCATIONS = {
  AnimalShop: { x: 12, y: 15 },
  ArchaeologyHouse: { x: 3, y: 14 },
  Backwoods: { x: 14, y: 20 },
  Beach: { x: 38, y: 0 },
  Blacksmith: { x: 3, y: 19 },
  BusStop: { x: 22, y: 9 },
  CommunityCenter: { x: 32, y: 23 },
  ElliottHouse: { x: 3, y: 9 },
  Farm: { x: 64, y: 15 },
  FishShop: { x: 5, y: 9 },
  Forest: { x: 90, y: 16 },
  HaleyHouse: { x: 2, y: 24 },
  Hospital: { x: 10, y: 19 },
  JojaMart: { x: 13, y: 29 },
  LeahHouse: { x: 7, y: 9 },
  ManorHouse: { x: 4, y: 11 },
  Mountain: { x: 15, y: 31 },
  Saloon: { x: 14, y: 24 },
  SamHouse: { x: 4, y: 23 },
  ScienceHouse: { x: 6, y: 24 },
  SeedShop: { x: 6, y: 29 },
  Sunroom: { x: 5, y: 13 },
  Tent: { x: 2, y: 5 },
  Town: { x: 43, y: 57 },
  Tunnel: { x: 26, y: 9 },
  WizardHouse: { x: 8, y: 24 },
  IslandSouth: { x: 21, y: 43 },
  IslandNorth: { x: 38, y: 78 },
  IslandFarmHouse: { x: 14, y: 16 },
};

export const WARP_UNLOCK_QUERIES = {
  IslandSouth: 'PLAYER_HAS_MAIL Any Visited_Island',
  IslandNorth: 'IS_ISLAND_NORTH_BRIDGE_FIXED',
  IslandFarmHouse: 'PLAYER_HAS_MAIL Any Island_UpgradeHouse',
};

export const VILLAGERS = [
  'Абігейл', 'Алекс', 'Еліот', 'Емілі', 'Гейлі', 'Гарві',
  'Лія', 'Мару', 'Пенні', 'Сем', 'Себастіан', 'Шейн',
  'Льюїс', 'Робін', 'П’єр', 'Клінт', 'Гюнтер', 'Гас', 'Чарівник',
];

const WEATHER_LABELS = {
  Sun: 'Сонячно',
  Rain: 'Дощ',
  Storm: 'Гроза',
  Wind: 'Вітер',
  Snow: 'Сніг',
  GreenRain: 'Зелений дощ',
  Wedding: 'Весілля',
  Festival: 'Фестиваль',
};

const SKILL_NAMES = ['Фермерство', 'Шахтарство', 'Збиральство', 'Рибалка', 'Бійництво'];
const SKILL_ROW_XP_INDICES = [0, 3, 2, 1, 4];
const SKILL_XP_THRESHOLDS = [0, 100, 380, 770, 1300, 2150, 3300, 4800, 6900, 10000, 15000];

const GEODE_LABELS = {
  '(O)535': 'Зеода',
  '(O)536': 'Замерзла',
  '(O)537': 'Магмова',
  '(O)749': 'Omni',
  '(O)116': 'Скриня',
  '(O)791': 'Кокос',
};

const BOX_LABELS = {
  '(O)MysteryBox': 'Таємнича',
  '(O)GoldenMysteryBox': 'Золота',
};

const BUNDLE_TARGETS = new Map([
  ['(O)80', 1],
  ['(O)330', 2],
  ['(O)535', 1],
  ['(O)72', 1],
  ['(O)388', 99],
]);

const MUSEUM_UNSUBMITTED = new Set(['(O)60', '(O)64', '(O)70', '(O)74', '(O)80', '(O)72']);

function getLuckLabel(luck) {
  if (luck >= 0.07) return 'Чудова';
  if (luck >= 0.02) return 'Добра';
  if (luck > -0.02) return 'Нормальна';
  if (luck > -0.07) return 'Погана';
  return 'Жахлива';
}

function getField(obj, key, fallback) {
  const target = key.toLowerCase();
  for (const [k, v] of Object.entries(obj || {})) {
    if (k.toLowerCase() === target && v !== undefined && v !== null) {
      return v;
    }
  }
  return fallback;
}

export function normalizeCommand(raw) {
  return {
    Action: String(getField(raw, 'Action', '')).trim(),
    Target: String(getField(raw, 'Target', '')).trim(),
    Id: String(getField(raw, 'Id', '')).trim(),
    Amount: Number.parseInt(getField(raw, 'Amount', 0), 10) || 0,
    Duration: Number.parseInt(getField(raw, 'Duration', 0), 10) || 0,
    X: Number.isFinite(Number(getField(raw, 'X', -1))) ? Number.parseInt(getField(raw, 'X', -1), 10) : -1,
    Y: Number.isFinite(Number(getField(raw, 'Y', -1))) ? Number.parseInt(getField(raw, 'Y', -1), 10) : -1,
  };
}

function generateGlitchString(length) {
  const chars = '#@%&*!?01<>{}[]/\\|=+-_^~';
  let result = '';
  for (let i = 0; i < length; i += 1) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

function pickRandomItem() {
  const total = RANDOM_ITEM_POOL.reduce((acc, entry) => acc + entry.weight, 0);
  let roll = Math.floor(Math.random() * total);
  for (const entry of RANDOM_ITEM_POOL) {
    roll -= entry.weight;
    if (roll < 0) return entry;
  }
  return RANDOM_ITEM_POOL[RANDOM_ITEM_POOL.length - 1];
}

function resolveItemName(qualifiedId) {
  return ITEM_NAMES.get(qualifiedId) || qualifiedId;
}

function pseudoRandomPick(seed, list) {
  let x = (seed * 1103515245 + 12345) >>> 0;
  x = (x ^ (x >>> 16)) >>> 0;
  return list[x % list.length];
}

export class StardewBridgeEngine {
  constructor() {
    this.config = { ...DEFAULT_CONFIG };
    this.commandQueue = [];
    this.reset();
    this.startLoop();
  }

  reset() {
    this.commandQueue = [];
    this.showOverlay = true;
    this.dayOfMonth = 7;
    this.season = 'spring';
    this.weatherForTomorrow = 'Sun';
    this.dailyLuck = 0.045;
    this.birthdayVillager = 'Абігейл';
    this.geodesCracked = 4;
    this.mysteryBoxesOpened = 1;
    this.cachedMineDepth = 65;
    this.hasSkullKey = false;
    this.hasRustyKey = false;
    this.visitedIsland = false;
    this.islandBridgeFixed = false;
    this.islandUpgradeHouse = false;
    this.jojaMember = false;
    this.ccComplete = false;

    this.player = {
      name: 'Фермер',
      health: 100,
      maxHealth: 100,
      stamina: 270,
      maxStamina: 270,
      money: 2500,
      location: 'Farm',
      x: 64,
      y: 15,
      hat: null,
      buffs: [],
      controlsReversed: false,
      frozen: false,
      experiencePoints: [420, 180, 310, 620, 95, 0],
      levels: [2, 1, 1, 2, 0, 0],
      inventory: [
        { id: '(O)388', name: 'Деревина', stack: 25, quality: 0 },
        { id: '(O)390', name: 'Камінь', stack: 18, quality: 0 },
        { id: '(O)535', name: 'Жеода', stack: 2, quality: 0 },
        { id: '(O)80', name: 'Кварц', stack: 1, quality: 0 },
        { id: '(O)346', name: 'Пиво', stack: 1, quality: 0 },
      ],
    };

    this.toolUpgrade = {
      tool: 'pickaxe',
      tier: 'steel',
      daysLeft: 1,
      ready: false,
    };

    this.chests = [
      {
        id: 'chest-resources',
        name: 'Скриня: Ресурси',
        items: [
          { id: '(O)388', name: 'Деревина', stack: 50, quality: 0 },
          { id: '(O)60', name: 'Смарагд', stack: 1, quality: 0 },
          { id: '(O)80', name: 'Кварц', stack: 3, quality: 0 },
          { id: '(O)390', name: 'Камінь', stack: 40, quality: 0 },
        ],
      },
      {
        id: 'chest-minerals',
        name: 'Скриня: Мінерали',
        items: [
          { id: '(O)64', name: 'Рубін', stack: 1, quality: 0 },
          { id: '(O)330', name: 'Глина', stack: 5, quality: 0 },
          { id: '(O)72', name: 'Діамант', stack: 1, quality: 0 },
          { id: '(O)382', name: 'Вугілля', stack: 12, quality: 0 },
        ],
      },
    ];

    this.timers = {
      freezeMs: 0,
      reverseMs: 0,
      glitchMs: 0,
    };

    this.activeDialogue = null;
    this.activeFishing = null;
    this.spawnedMonsters = [];
    this.spawnedBombs = [];
    this.hudMessages = [];
    this.logs = [];
    this.lastTickAt = Date.now();

    this.addLog('Info', 'Симульований світ Stardew HTTP Bridge ініціалізовано (in-memory).');
  }

  startLoop() {
    this.timerHandle = setInterval(() => this.tick(), 250);
    if (this.timerHandle.unref) {
      this.timerHandle.unref();
    }
  }

  enqueue(rawPayload) {
    const cmd = normalizeCommand(rawPayload);
    if (!cmd.Action) {
      return { ok: false, error: 'Missing Action field' };
    }
    this.commandQueue.push(cmd);
    return { ok: true, queued: this.commandQueue.length };
  }

  tick() {
    const now = Date.now();
    const dt = Math.min(1000, now - this.lastTickAt);
    this.lastTickAt = now;

    if (this.timers.freezeMs > 0) {
      this.timers.freezeMs = Math.max(0, this.timers.freezeMs - dt);
      if (this.timers.freezeMs === 0) {
        this.player.frozen = false;
        this.pushHudMessage('Розморожено!', 'quest');
      }
    }

    if (this.timers.reverseMs > 0) {
      this.timers.reverseMs = Math.max(0, this.timers.reverseMs - dt);
      if (this.timers.reverseMs === 0) {
        this.player.controlsReversed = false;
        this.pushHudMessage('Керування відновлено.', 'quest');
      }
    }

    if (this.timers.glitchMs > 0) {
      this.timers.glitchMs = Math.max(0, this.timers.glitchMs - dt);
    }

    this.player.buffs = this.player.buffs
      .map((buff) => ({ ...buff, remainingMs: Math.max(0, buff.remainingMs - dt) }))
      .filter((buff) => buff.remainingMs > 0);

    while (this.commandQueue.length > 0) {
      const cmd = this.commandQueue.shift();
      this.executeCommand(cmd);
    }
  }

  addLog(level, message) {
    this.logs.unshift({
      time: new Date().toISOString().slice(11, 19),
      level,
      message,
    });
    if (this.logs.length > 50) this.logs.pop();
  }

  pushHudMessage(text, type = 'quest') {
    this.hudMessages.unshift({
      time: new Date().toISOString().slice(11, 19),
      text,
      type,
    });
    if (this.hudMessages.length > 15) this.hudMessages.pop();
  }

  getUnlockedMonsters() {
    return MONSTER_PROGRESSION
      .filter((m) => this.cachedMineDepth >= m.minMineDepth && (!m.needsSkullKey || this.hasSkullKey))
      .map((m) => m.type);
  }

  isWarpAllowed(name) {
    if (name === 'IslandSouth') return this.visitedIsland;
    if (name === 'IslandNorth') return this.islandBridgeFixed;
    if (name === 'IslandFarmHouse') return this.islandUpgradeHouse;
    return Boolean(SAFE_WARP_LOCATIONS[name]);
  }

  executeCommand(cmd) {
    const action = cmd.Action.toLowerCase();
    const amount = cmd.Amount;
    const duration = cmd.Duration > 0 ? cmd.Duration : 10;

    this.addLog('Info', `[Firebot] Виконання дії: ${cmd.Action} (ID: ${cmd.Id})`);

    switch (action) {
      case 'heal':
        this.player.health = this.player.maxHealth;
        this.player.stamina = this.player.maxStamina;
        this.pushHudMessage('HP та Енергію відновлено!', 'quest');
        break;

      case 'spawn_item': {
        if (!cmd.Id || cmd.Id.toLowerCase() === 'random') {
          const picked = pickRandomItem();
          const count = picked.min >= picked.max
            ? picked.min
            : picked.min + Math.floor(Math.random() * (picked.max - picked.min + 1));
          const qualifiedId = `(O)${picked.id}`;
          this.addItemToInventory(qualifiedId, picked.name, count);
          this.pushHudMessage(`Отримано: ${picked.name} x${count}`, 'quest');
        } else {
          const count = amount > 0 ? amount : 1;
          const qualifiedId = cmd.Id.startsWith('(') ? cmd.Id : `(O)${cmd.Id}`;
          const name = resolveItemName(qualifiedId);
          this.addItemToInventory(qualifiedId, name, count);
          this.pushHudMessage(`Отримано: ${name} x${count}`, 'quest');
        }
        break;
      }

      case 'drink':
      case 'eat': {
        const drinkId = cmd.Id || '(O)346';
        const drinkName = resolveItemName(drinkId);
        this.player.stamina = Math.min(this.player.maxStamina, this.player.stamina + 25);
        this.pushHudMessage(`Спожито: ${drinkName}`, 'quest');
        break;
      }

      case 'cash': {
        const gain = amount !== 0 ? amount : 500;
        this.player.money += gain;
        this.pushHudMessage(`+${gain}G`, 'quest');
        break;
      }

      case 'crash': {
        const loss = amount !== 0 ? amount : 1000;
        this.player.money = Math.max(0, this.player.money - loss);
        this.pushHudMessage(`-${loss}G`, 'error');
        break;
      }

      case 'health': {
        const hpChange = amount !== 0 ? amount : 15;
        this.player.health = Math.min(this.player.maxHealth, Math.max(1, this.player.health + hpChange));
        this.pushHudMessage(`HP: ${this.player.health}/${this.player.maxHealth}`, hpChange >= 0 ? 'quest' : 'error');
        break;
      }

      case 'energy': {
        const staminaChange = amount !== 0 ? amount : 15;
        this.player.stamina = Math.min(this.player.maxStamina, Math.max(-100, this.player.stamina + staminaChange));
        this.pushHudMessage(`Енергія: ${this.player.stamina}/${this.player.maxStamina}`, staminaChange >= 0 ? 'quest' : 'error');
        break;
      }

      case 'noise':
      case 'sound': {
        const sound = cmd.Id || SOUNDS[Math.floor(Math.random() * SOUNDS.length)];
        this.addLog('Info', `[Sound] Відтворено звук: ${sound}`);
        this.pushHudMessage(`Звук: ${sound}`, 'quest');
        break;
      }

      case 'bomb': {
        const bombCount = amount > 0 ? amount : 1;
        for (let i = 0; i < bombCount; i += 1) {
          let type = (cmd.Id || 'regular').toLowerCase();
          if (type === 'random') {
            const types = ['cherry', 'regular', 'mega'];
            type = types[Math.floor(Math.random() * types.length)];
          }
          const bombId =
            type === 'cherry' || type === '286' || type === '(o)286'
              ? '(O)286'
              : type === 'mega' || type === '288' || type === '(o)288'
                ? '(O)288'
                : '(O)287';
          const tx = this.player.x + Math.floor(Math.random() * 3) - 1;
          const ty = this.player.y + Math.floor(Math.random() * 3) - 1;
          this.spawnedBombs.unshift({ id: bombId, name: resolveItemName(bombId), x: tx, y: ty, time: new Date().toISOString().slice(11, 19) });
          if (this.spawnedBombs.length > 10) this.spawnedBombs.pop();
          this.addLog('Info', `[Bomb] Активовано бомбу ${bombId} на клітинці (${tx}, ${ty})`);
        }
        this.pushHudMessage(`Бомба ×${bombCount}!`, 'error');
        break;
      }

      case 'warp': {
        let dest = cmd.Target;
        if (!dest || dest.toLowerCase() === 'random') {
          const candidates = Object.keys(SAFE_WARP_LOCATIONS).filter((loc) => this.isWarpAllowed(loc));
          if (candidates.length === 0) {
            this.addLog('Warn', '[Warp] Немає безпечних локацій для телепорту.');
            break;
          }
          dest = candidates[Math.floor(Math.random() * candidates.length)];
        } else if (!SAFE_WARP_LOCATIONS[dest]) {
          this.addLog('Warn', `[Warp] Локацію '${dest}' не знайдено.`);
          break;
        }
        const defaultTile = SAFE_WARP_LOCATIONS[dest];
        this.player.location = dest;
        this.player.x = cmd.X >= 0 ? cmd.X : defaultTile.x;
        this.player.y = cmd.Y >= 0 ? cmd.Y : defaultTile.y;
        this.pushHudMessage(`Телепорт: ${dest} (${this.player.x}, ${this.player.y})`, 'quest');
        break;
      }

      case 'hat': {
        const hatId = cmd.Id || String(Math.floor(Math.random() * 90));
        this.player.hat = `#${hatId}`;
        this.pushHudMessage(`Одягнуто капелюх #${hatId}`, 'quest');
        break;
      }

      case 'shuffle': {
        for (let i = this.player.inventory.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [this.player.inventory[i], this.player.inventory[j]] = [this.player.inventory[j], this.player.inventory[i]];
        }
        this.pushHudMessage('Інвентар перемішано!', 'error');
        break;
      }

      case 'delete': {
        if (this.player.inventory.length === 0) {
          this.addLog('Warn', '[Delete] Інвентар порожній, нічого видаляти.');
          break;
        }
        const idx = Math.floor(Math.random() * this.player.inventory.length);
        const [removed] = this.player.inventory.splice(idx, 1);
        this.addLog('Info', `[Delete] Видалено предмет з інвентаря: ${removed.name}`);
        this.pushHudMessage(`Видалено предмет: ${removed.name}`, 'error');
        break;
      }

      case 'speed': {
        const speedVal = amount !== 0 ? amount : 3;
        this.applyBuff('firebot_speed', 'Speed Boost', speedVal, duration * 1000);
        this.pushHudMessage(`Швидкість +${speedVal} (${duration}с)`, 'quest');
        break;
      }

      case 'slug': {
        const slowVal = amount !== 0 ? -Math.abs(amount) : -3;
        this.applyBuff('firebot_slug', 'Slowness', slowVal, duration * 1000);
        this.pushHudMessage(`Сповільнення ${slowVal} (${duration}с)`, 'error');
        break;
      }

      case 'freeze': {
        const freezeSec = cmd.Duration > 0 ? cmd.Duration : 5;
        if (this.player.frozen) break;
        this.player.frozen = true;
        this.timers.freezeMs = freezeSec * 1000;
        this.pushHudMessage(`Заморожено на ${freezeSec} сек!`, 'error');
        break;
      }

      case 'reverse': {
        const reverseSec = cmd.Duration > 0 ? cmd.Duration : 10;
        if (this.player.controlsReversed) break;
        this.player.controlsReversed = true;
        this.timers.reverseMs = reverseSec * 1000;
        this.pushHudMessage(`Керування інвертовано на ${reverseSec} сек!`, 'error');
        break;
      }

      case 'npc': {
        const npc = VILLAGERS[Math.floor(Math.random() * VILLAGERS.length)];
        this.activeDialogue = { speaker: npc, text: 'Привіт від глядачів Твіча!' };
        this.pushHudMessage(`${npc}: Привіт від глядачів Твіча!`, 'quest');
        break;
      }

      case 'fish': {
        const fishId = cmd.Id || '(O)142';
        this.activeFishing = { id: fishId, name: resolveItemName(fishId), difficulty: 0.5 };
        this.pushHudMessage(`Міні-гра риболовлі: ${resolveItemName(fishId)}`, 'quest');
        break;
      }

      case 'monster':
      case 'spawn_monster': {
        const monsterCount = amount > 0 ? amount : 1;
        const pool = this.getUnlockedMonsters();
        for (let i = 0; i < monsterCount; i += 1) {
          const requested = (cmd.Id || 'random').toLowerCase();
          const type =
            requested === 'random' || requested === 'adaptive'
              ? (pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : 'slime')
              : requested;
          const x = this.player.x + Math.floor(Math.random() * 7) - 3;
          const y = this.player.y + Math.floor(Math.random() * 7) - 3;
          this.spawnedMonsters.unshift({ type, x, y, time: new Date().toISOString().slice(11, 19) });
          if (this.spawnedMonsters.length > 12) this.spawnedMonsters.pop();
          this.addLog('Info', `[Monster] Заспавнено монстра: ${type} (клітинка: ${x}, ${y})`);
        }
        this.pushHudMessage(`Заспавнено монстрів: ${monsterCount}`, 'error');
        break;
      }

      case 'glitch':
      case 'fake_crash': {
        const glitchDuration = cmd.Duration > 0 ? cmd.Duration : 3;
        this.timers.glitchMs = glitchDuration * 1000;
        const sound = CREEPY_SOUNDS[Math.floor(Math.random() * CREEPY_SOUNDS.length)];
        const npc = VILLAGERS[Math.floor(Math.random() * VILLAGERS.length)];
        const glitchText = generateGlitchString(30 + Math.floor(Math.random() * 40));
        this.activeDialogue = { speaker: npc, text: glitchText };
        this.addLog('Warn', `[Glitch] Ефект на ${glitchDuration}с, звук: ${sound}`);
        this.pushHudMessage(`Глітч на ${glitchDuration}с!`, 'error');
        break;
      }

      default:
        this.addLog('Warn', `Невідома дія: ${cmd.Action}`);
        break;
    }
  }

  addItemToInventory(id, name, stack) {
    const existing = this.player.inventory.find((item) => item.id === id && item.quality === 0);
    if (existing) {
      existing.stack += stack;
      return;
    }
    this.player.inventory.push({ id, name, stack, quality: 0 });
  }

  applyBuff(id, name, speed, durationMs) {
    this.player.buffs = this.player.buffs.filter((b) => b.id !== id);
    this.player.buffs.push({ id, name, speed, remainingMs: durationMs });
  }

  getBundleCount(id) {
    if (this.jojaMember || this.ccComplete) return 0;
    return BUNDLE_TARGETS.get(id) || 0;
  }

  isMuseumNeeded(id) {
    return MUSEUM_UNSUBMITTED.has(id);
  }

  isOwnedAnywhere(id) {
    if (this.player.inventory.some((item) => item.id === id && item.stack > 0)) {
      return true;
    }
    return this.chests.some((chest) =>
      chest.items.some((item) => item.id === id && item.stack > 0)
    );
  }

  enrichSlot(item) {
    return {
      ...item,
      bundleNeeded: this.getBundleCount(item.id),
      museumNeeded: this.isMuseumNeeded(item.id),
    };
  }

  buildForecast(ids, labels, counter) {
    const lootPool = RANDOM_ITEM_POOL.filter((i) => ['80', '60', '62', '64', '66', '68', '70', '72', '74', '330', '382', '378', '380', '337'].includes(i.id));
    return ids.map((id, idx) => {
      const steps = [1, 2].map((step) => {
        const picked = pseudoRandomPick(counter + step + idx * 17, lootPool);
        const qualifiedId = `(O)${picked.id}`;
        return {
          step: counter + step,
          itemId: qualifiedId,
          name: picked.name,
          rare: RARE_LOOT_IDS.has(qualifiedId),
          bundleCount: this.getBundleCount(qualifiedId),
          museum: this.isMuseumNeeded(qualifiedId) && !this.isOwnedAnywhere(qualifiedId),
        };
      });
      return { id, label: labels[id] || id, steps };
    });
  }

  updateConfig(partial) {
    if (partial.ToggleOverlayKey !== undefined) {
      this.config.ToggleOverlayKey = String(partial.ToggleOverlayKey);
    }
    for (const boolKey of ['ShowXpPopups', 'ShowSkillProgress', 'SyncToolsOnJoin', 'SyncSkillsOnJoin', 'SyncProfessions', 'SeasonalStarterSeeds']) {
      if (partial[boolKey] !== undefined) {
        this.config[boolKey] = Boolean(partial[boolKey]);
      }
    }
    for (const strKey of ['SpringSeedId', 'SummerSeedId', 'FallSeedId', 'WinterSeedId']) {
      if (partial[strKey] !== undefined) {
        this.config[strKey] = String(partial[strKey]);
      }
    }
    if (partial.Port !== undefined) {
      const parsed = Number.parseInt(partial.Port, 10);
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) {
        this.config.Port = parsed;
      }
    }
    return this.config;
  }

  getState() {
    const buffLuck = 0;
    const dayOfWeek = this.dayOfMonth % 7;
    const queenOfSauce = dayOfWeek === 0 || dayOfWeek === 3;
    const merchantVisit = dayOfWeek === 5 || dayOfWeek === 0;

    return {
      config: this.config,
      showOverlay: this.showOverlay,
      queuedCommands: this.commandQueue.length,
      player: {
        ...this.player,
        inventory: this.player.inventory.map((item) => this.enrichSlot(item)),
      },
      chests: this.chests.map((chest) => ({
        ...chest,
        items: chest.items.map((item) => this.enrichSlot(item)),
      })),
      toolUpgrade: this.toolUpgrade,
      timers: this.timers,
      hud: {
        tomorrowWeather: WEATHER_LABELS[this.weatherForTomorrow] || this.weatherForTomorrow,
        dailyLuck: this.dailyLuck,
        luckLabel: getLuckLabel(this.dailyLuck),
        buffLuck,
        birthday: this.birthdayVillager,
        queenOfSauce,
        merchantVisit,
      },
      skills: SKILL_NAMES.map((name, row) => {
        const idx = SKILL_ROW_XP_INDICES[row];
        const level = this.player.levels[idx] || 0;
        return {
          name,
          level,
          gained: this.player.experiencePoints[idx] || 0,
          needed: SKILL_XP_THRESHOLDS[Math.min(level + 1, 10)],
        };
      }),
      geodesCracked: this.geodesCracked,
      mysteryBoxesOpened: this.mysteryBoxesOpened,
      geodeForecast: this.buildForecast(GEODE_IDS, GEODE_LABELS, this.geodesCracked),
      boxForecast: this.buildForecast(BOX_IDS, BOX_LABELS, this.mysteryBoxesOpened),
      merchantStock: merchantVisit
        ? [
            { id: '(O)72', name: 'Діамант', price: 2250 },
            { id: '(O)337', name: 'Іридієвий злиток', price: 3000 },
            { id: '(O)749', name: 'Омні-жеода', price: 900 },
          ]
        : [],
      activeDialogue: this.activeDialogue,
      activeFishing: this.activeFishing,
      spawnedBombs: this.spawnedBombs,
      spawnedMonsters: this.spawnedMonsters,
      hudMessages: this.hudMessages,
      logs: this.logs,
    };
  }

  getCatalog() {
    return {
      randomItemPool: RANDOM_ITEM_POOL,
      safeWarpLocations: Object.keys(SAFE_WARP_LOCATIONS),
      warpUnlockQueries: WARP_UNLOCK_QUERIES,
      monsterProgression: MONSTER_PROGRESSION,
      sounds: SOUNDS,
      creepySounds: CREEPY_SOUNDS,
      bombIds: ['cherry', 'regular', 'mega', '286', '287', '288', 'random'],
      geodeIds: GEODE_IDS,
      boxIds: BOX_IDS,
    };
  }
}
