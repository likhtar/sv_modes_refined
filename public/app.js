const els = {
  cmdForm: document.getElementById('cmdForm'),
  actionInput: document.getElementById('actionInput'),
  idInput: document.getElementById('idInput'),
  targetInput: document.getElementById('targetInput'),
  amountInput: document.getElementById('amountInput'),
  durationInput: document.getElementById('durationInput'),
  xInput: document.getElementById('xInput'),
  yInput: document.getElementById('yInput'),
  cmdResponse: document.getElementById('cmdResponse'),
  toggleOverlayBtn: document.getElementById('toggleOverlayBtn'),
  resetBtn: document.getElementById('resetBtn'),
  glitchBanner: document.getElementById('glitchBanner'),
  overlayPanel: document.getElementById('overlayPanel'),
  playerStats: document.getElementById('playerStats'),
  buffsList: document.getElementById('buffsList'),
  inventoryList: document.getElementById('inventoryList'),
  chestsList: document.getElementById('chestsList'),
  dialogueBox: document.getElementById('dialogueBox'),
  hudBox: document.getElementById('hudBox'),
  hudToolRow: document.getElementById('hudToolRow'),
  geodeForecast: document.getElementById('geodeForecast'),
  boxForecast: document.getElementById('boxForecast'),
  merchantList: document.getElementById('merchantList'),
  skillsList: document.getElementById('skillsList'),
  hudMessages: document.getElementById('hudMessages'),
  logsList: document.getElementById('logsList'),
  configForm: document.getElementById('configForm'),
  cfgShowXpPopups: document.getElementById('cfgShowXpPopups'),
  cfgShowSkillProgress: document.getElementById('cfgShowSkillProgress'),
  cfgSyncToolsOnJoin: document.getElementById('cfgSyncToolsOnJoin'),
  cfgSyncSkillsOnJoin: document.getElementById('cfgSyncSkillsOnJoin'),
  cfgSeasonalStarterSeeds: document.getElementById('cfgSeasonalStarterSeeds'),
};

let configInitialized = false;

const SVG_NS = 'http://www.w3.org/2000/svg';

const TIER_COLORS = {
  copper: '#e08a4c',
  steel: '#cbd5e1',
  gold: '#ffd166',
  iridium: '#c084fc',
};

const TOOL_LABELS = {
  pickaxe: 'Кайло',
  axe: 'Сокира',
  hoe: 'Мотика',
  wateringCan: 'Лійка',
  trashCan: 'Смітник',
};

const TIER_LABELS = {
  copper: 'Мідь',
  steel: 'Залізо',
  gold: 'Золото',
  iridium: 'Іридій',
};

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function createToolSvg(tool, tier) {
  const color = TIER_COLORS[tier] || '#cbd5e1';
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'tool-svg', 'aria-hidden': 'true' });

  if (tool === 'axe') {
    svg.append(
      svgEl('line', { x1: 6, y1: 19, x2: 17, y2: 8, stroke: '#9c6b3f', 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
      svgEl('path', { d: 'M13 5c3.5 0 6 2.5 6 6l-5-1.5-2.5-2.5z', fill: color }),
    );
  } else if (tool === 'hoe') {
    svg.append(
      svgEl('line', { x1: 5, y1: 19, x2: 17, y2: 7, stroke: '#9c6b3f', 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
      svgEl('path', { d: 'M14 4l6 6-2 2-6-6z', fill: color }),
    );
  } else if (tool === 'wateringCan') {
    svg.append(
      svgEl('rect', { x: 6, y: 10, width: 10, height: 8, rx: 1.5, fill: color }),
      svgEl('path', { d: 'M16 12l4-3v3l-4 3z', fill: color }),
      svgEl('path', { d: 'M8 10V7a3 3 0 0 1 6 0v3', fill: 'none', stroke: color, 'stroke-width': 2 }),
    );
  } else if (tool === 'trashCan') {
    svg.append(
      svgEl('rect', { x: 7, y: 8, width: 10, height: 12, rx: 1, fill: color }),
      svgEl('line', { x1: 5, y1: 7, x2: 19, y2: 7, stroke: color, 'stroke-width': 2.2, 'stroke-linecap': 'round' }),
      svgEl('line', { x1: 10, y1: 4.5, x2: 14, y2: 4.5, stroke: color, 'stroke-width': 2, 'stroke-linecap': 'round' }),
    );
  } else {
    svg.append(
      svgEl('line', { x1: 6, y1: 19, x2: 16, y2: 9, stroke: '#9c6b3f', 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
      svgEl('path', { d: 'M9 5c4.5 0 8.5 2.5 10 7l-2.5 1c-1.2-3-4-4.8-7.5-5.2z', fill: color }),
    );
  }
  return svg;
}

function createStatusSvg(ready) {
  const svg = svgEl('svg', {
    viewBox: '0 0 24 24',
    class: `status-svg ${ready ? 'status-ready' : 'status-pending'}`,
    'aria-hidden': 'true',
  });
  if (ready) {
    svg.append(
      svgEl('path', {
        d: 'M5 13l4.5 4.5L19 7',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    );
  } else {
    svg.append(
      svgEl('circle', { cx: 12, cy: 12, r: 8.5, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2 }),
      svgEl('path', {
        d: 'M12 7.5V12l3 2',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2.2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    );
  }
  return svg;
}

function createSlotElement(item) {
  const needBundle = item.bundleNeeded > 0;
  const needMuseum = Boolean(item.museumNeeded);
  const highlightClass = needBundle && needMuseum
    ? ' both-highlight'
    : needBundle
      ? ' bundle-highlight'
      : needMuseum
        ? ' museum-highlight'
        : '';

  const slot = el('div', `slot${highlightClass}`);
  slot.appendChild(el('div', '', `${item.name} ×${item.stack}`));
  const meta = el('div', 'muted', item.id);
  if (needBundle) {
    meta.appendChild(el('span', 'badge bundle', `Б×${item.bundleNeeded}`));
  }
  if (needMuseum) {
    meta.appendChild(el('span', 'badge museum', 'Г'));
  }
  slot.appendChild(meta);
  return slot;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function sendCommand(payload) {
  const res = await fetch('/stardew/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  els.cmdResponse.textContent = `Відповідь: ${JSON.stringify(data)}`;
  setTimeout(fetchState, 300);
}

function renderForecast(container, rows) {
  container.replaceChildren();
  for (const row of rows) {
    for (const step of row.steps) {
      const item = el('div', 'list-item');
      const left = el('span', step.rare ? 'rare' : '', `${row.label} #${step.step}: ${step.name}`);
      const right = el('span');
      if (step.bundleCount > 0) {
        right.appendChild(el('span', 'badge bundle', `Б×${step.bundleCount}`));
      }
      if (step.museum) {
        right.appendChild(el('span', 'badge museum', 'Г'));
      }
      item.append(left, right);
      container.appendChild(item);
    }
  }
}

function renderState(state) {
  const { player, hud, timers, config } = state;

  els.toggleOverlayBtn.textContent = `Оверлей (${config.ToggleOverlayKey}): ${state.showOverlay ? 'Увімк' : 'Вимк'}`;
  els.overlayPanel.classList.toggle('hidden', !state.showOverlay);
  els.glitchBanner.classList.toggle('hidden', timers.glitchMs <= 0);

  if (!configInitialized) {
    els.cfgShowXpPopups.checked = config.ShowXpPopups;
    els.cfgShowSkillProgress.checked = config.ShowSkillProgress;
    els.cfgSyncToolsOnJoin.checked = config.SyncToolsOnJoin;
    els.cfgSyncSkillsOnJoin.checked = config.SyncSkillsOnJoin;
    els.cfgSeasonalStarterSeeds.checked = config.SeasonalStarterSeeds;
    configInitialized = true;
  }

  els.playerStats.replaceChildren(
    el('div', 'stat', `HP: ${player.health}/${player.maxHealth}`),
    el('div', 'stat', `Енергія: ${player.stamina}/${player.maxStamina}`),
    el('div', 'stat', `Золото: ${player.money}G`),
    el('div', 'stat', `Локація: ${player.location} (${player.x}, ${player.y})`),
    el('div', 'stat', `Капелюх: ${player.hat || '—'}`),
    el('div', 'stat', `Черга команд: ${state.queuedCommands}`),
  );

  els.buffsList.replaceChildren();
  const activeFlags = [];
  if (player.frozen) activeFlags.push(`Заморожено (${Math.ceil(timers.freezeMs / 1000)}с)`);
  if (player.controlsReversed) activeFlags.push(`Реверс керування (${Math.ceil(timers.reverseMs / 1000)}с)`);
  for (const buff of player.buffs) {
    activeFlags.push(`${buff.name} (Speed ${buff.speed > 0 ? `+${buff.speed}` : buff.speed}, ${Math.ceil(buff.remainingMs / 1000)}с)`);
  }
  if (activeFlags.length === 0) {
    els.buffsList.appendChild(el('div', 'list-item', 'Немає активних ефектів'));
  } else {
    for (const flag of activeFlags) {
      els.buffsList.appendChild(el('div', 'list-item', flag));
    }
  }

  els.inventoryList.replaceChildren();
  if (player.inventory.length === 0) {
    els.inventoryList.appendChild(el('div', 'slot', 'Порожньо'));
  } else {
    for (const item of player.inventory) {
      els.inventoryList.appendChild(createSlotElement(item));
    }
  }

  els.chestsList.replaceChildren();
  for (const chest of state.chests || []) {
    const block = el('div', 'chest-block');
    block.appendChild(el('div', 'chest-title', chest.name));
    const grid = el('div', 'inventory');
    if (chest.items.length === 0) {
      grid.appendChild(el('div', 'slot', 'Порожньо'));
    } else {
      for (const item of chest.items) {
        grid.appendChild(createSlotElement(item));
      }
    }
    block.appendChild(grid);
    els.chestsList.appendChild(block);
  }

  const dialogueParts = [];
  if (state.activeDialogue) {
    dialogueParts.push(`${state.activeDialogue.speaker}: ${state.activeDialogue.text}`);
  }
  if (state.activeFishing) {
    dialogueParts.push(`Риболовля: ${state.activeFishing.name} (${state.activeFishing.id})`);
  }
  if (dialogueParts.length > 0) {
    els.dialogueBox.classList.remove('hidden');
    els.dialogueBox.textContent = dialogueParts.join(' | ');
  } else {
    els.dialogueBox.classList.add('hidden');
  }

  els.hudBox.replaceChildren(
    el('div', '', `Завтра: ${hud.tomorrowWeather}`),
    el('div', '', `Удача: ${hud.dailyLuck >= 0 ? `+${hud.dailyLuck}` : hud.dailyLuck} (${hud.luckLabel})`),
    el('div', '', `Баф удачі: ${hud.buffLuck}`),
    el('div', '', `ДН: ${hud.birthday}`),
  );
  const badgeRow = el('div');
  if (hud.queenOfSauce) badgeRow.appendChild(el('span', 'badge bundle', 'КС'));
  if (hud.merchantVisit) badgeRow.appendChild(el('span', 'badge merchant', 'МТ'));
  els.hudBox.appendChild(badgeRow);

  els.hudToolRow.replaceChildren();
  if (state.toolUpgrade) {
    const { tool, tier, ready, daysLeft } = state.toolUpgrade;
    const chip = el('div', 'tool-chip');
    const toolLabel = TOOL_LABELS[tool] || tool;
    const tierLabel = TIER_LABELS[tier] || tier;
    chip.title = ready
      ? `${toolLabel} (${tierLabel}) — готово`
      : `${toolLabel} (${tierLabel}) — у роботі (${daysLeft} дн.)`;
    chip.append(createToolSvg(tool, tier), createStatusSvg(ready));
    els.hudToolRow.appendChild(chip);
    els.hudToolRow.classList.remove('hidden');
  } else {
    els.hudToolRow.classList.add('hidden');
  }

  renderForecast(els.geodeForecast, state.geodeForecast);
  renderForecast(els.boxForecast, state.boxForecast);

  els.merchantList.replaceChildren();
  if (state.merchantStock.length === 0) {
    els.merchantList.appendChild(el('div', 'list-item', 'Торговець сьогодні відсутній'));
  } else {
    for (const entry of state.merchantStock) {
      const row = el('div', 'list-item');
      row.append(el('span', '', entry.name), el('span', 'rare', `${entry.price}G`));
      els.merchantList.appendChild(row);
    }
  }

  els.skillsList.replaceChildren();
  for (const skill of state.skills) {
    const row = el('div', 'list-item');
    const rightText = config.ShowSkillProgress ? `рівень ${skill.level} (${skill.gained}/${skill.needed})` : `рівень ${skill.level}`;
    row.append(el('span', '', skill.name), el('span', 'muted', rightText));
    els.skillsList.appendChild(row);
  }

  els.hudMessages.replaceChildren();
  for (const msg of state.hudMessages) {
    els.hudMessages.appendChild(el('li', msg.type, `[${msg.time}] ${msg.text}`));
  }

  els.logsList.replaceChildren();
  for (const log of state.logs) {
    els.logsList.appendChild(el('li', log.level === 'Warn' ? 'error' : '', `[${log.time}] [${log.level}] ${log.message}`));
  }
}

async function fetchState() {
  try {
    const res = await fetch('/api/state');
    const state = await res.json();
    renderState(state);
  } catch (err) {
    els.cmdResponse.textContent = `Помилка оновлення стану: ${err.message}`;
  }
}

els.cmdForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await sendCommand({
    Action: els.actionInput.value,
    Id: els.idInput.value.trim(),
    Target: els.targetInput.value.trim(),
    Amount: Number.parseInt(els.amountInput.value, 10) || 0,
    Duration: Number.parseInt(els.durationInput.value, 10) || 0,
    X: Number.parseInt(els.xInput.value, 10),
    Y: Number.parseInt(els.yInput.value, 10),
  });
});

for (const btn of document.querySelectorAll('[data-quick]')) {
  btn.addEventListener('click', () => {
    const payload = JSON.parse(btn.getAttribute('data-quick'));
    sendCommand(payload);
  });
}

els.toggleOverlayBtn.addEventListener('click', async () => {
  await fetch('/api/overlay/toggle', { method: 'POST' });
  await fetchState();
});

els.resetBtn.addEventListener('click', async () => {
  await fetch('/api/reset', { method: 'POST' });
  await fetchState();
});

els.configForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await fetch('/api/config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ShowXpPopups: els.cfgShowXpPopups.checked,
      ShowSkillProgress: els.cfgShowSkillProgress.checked,
      SyncToolsOnJoin: els.cfgSyncToolsOnJoin.checked,
      SyncSkillsOnJoin: els.cfgSyncSkillsOnJoin.checked,
      SeasonalStarterSeeds: els.cfgSeasonalStarterSeeds.checked,
    }),
  });
  await fetchState();
});

document.addEventListener('keydown', (event) => {
  if (event.target.tagName === 'INPUT' || event.target.tagName === 'SELECT') return;
  if (event.key.toLowerCase() === 'o') {
    fetch('/api/overlay/toggle', { method: 'POST' }).then(fetchState);
  }
});

fetchState();
setInterval(fetchState, 1000);
