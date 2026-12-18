import { DRAKHAR_DATA } from "./data.js";

export const STORAGE_KEY = "drakhar_ficha_v1";

export const DEFAULT_SHEET = {
  name: "",
  origin: "guerreiro",
  kingdom: "foug",
  charClass: "guerreiro",
  epicMode: false,
  attrs: { FOR: 2, AGI: 2, VIT: 2, INT: 1, ESP: 2, PRE: 1 },
  hpCurrent: 14,
  energyCurrent: 7,
  skills: [],
  conditions: [],
  techniques: "",
  notes: "",
  dragon: {
    name: "",
    type: "Dragão de Fogo",
    stage: "Filhote",
    power: "",
    weakness: "",
    attrs: { FOR: 3, AGI: 2, VIT: 3, INT: 2, ESP: 2 },
  },
  relation: {
    confianca: 5,
    sincronia: 5,
    afeto: 5,
    conflito: 5,
    pactLevel: 1,
  },
};

export function loadSheet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SHEET);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_SHEET),
      ...parsed,
      attrs: { ...DEFAULT_SHEET.attrs, ...(parsed.attrs || {}) },
      dragon: {
        ...DEFAULT_SHEET.dragon,
        ...(parsed.dragon || {}),
        attrs: { ...DEFAULT_SHEET.dragon.attrs, ...(parsed.dragon?.attrs || {}) },
      },
      relation: { ...DEFAULT_SHEET.relation, ...(parsed.relation || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_SHEET);
  }
}

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderFicha(s) {
  const maxPoints = s.epicMode ? 14 : 10;
  const usedPoints = Object.values(s.attrs).reduce((a, b) => a + b, 0);
  const remaining = maxPoints - usedPoints;

  const hpMax = 10 + s.attrs.VIT * 2;
  const energyMax = 5 + s.attrs.ESP;
  const defense = 10 + s.attrs.AGI;

  const dragonUsed = Object.values(s.dragon.attrs).reduce((a, b) => a + b, 0);
  const dragonRemaining = 12 - dragonUsed;
  const pactState =
    DRAKHAR_DATA.dragons.pactLevels.find((p) => p.level === s.relation.pactLevel)?.state || "Desconhecidos";

  return `
    <div class="card card-gold">
      <div class="card-title">📜 Ficha de Bolso (Salva no Celular)</div>
      <div class="grid-2">
        <div class="stat-mini">
          <div class="stat-mini-label">Vida (${s.hpCurrent}/${hpMax})</div>
          <div class="stepper" style="margin-top:6px">
            <button data-hp="-1">-</button>
            <span>${s.hpCurrent}</span>
            <button data-hp="1">+</button>
          </div>
        </div>
        <div class="stat-mini">
          <div class="stat-mini-label">Energia (${s.energyCurrent}/${energyMax})</div>
          <div class="stepper" style="margin-top:6px">
            <button data-en="-1">-</button>
            <span>${s.energyCurrent}</span>
            <button data-en="1">+</button>
          </div>
        </div>
        <div class="stat-mini">
          <div class="stat-mini-label">Defesa Padrão</div>
          <div class="stat-mini-value">${defense}</div>
        </div>
        <div class="stat-mini">
          <div class="stat-mini-label">Iniciativa</div>
          <div class="stat-mini-value">D20 + ${s.attrs.AGI}</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">🧑 Identidade do Draconiano</div>
      <div class="form-group">
        <label class="form-label">Nome</label>
        <input class="input" data-field="name" value="${escapeHtml(s.name)}" placeholder="Ex: Kael de Foug" />
      </div>
      <div class="grid-2">
        <div class="form-group">
          <label class="form-label">Origem</label>
          <select class="select" data-field="origin">
            ${DRAKHAR_DATA.origins.map((o) => `<option value="${o.id}" ${s.origin === o.id ? "selected" : ""}>${o.name}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Reino</label>
          <select class="select" data-field="kingdom">
            ${DRAKHAR_DATA.world.kingdoms.map((k) => `<option value="${k.id}" ${s.kingdom === k.id ? "selected" : ""}>${k.name}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Classe</label>
        <select class="select" data-field="charClass">
          ${DRAKHAR_DATA.classes.map((c) => `<option value="${c.id}" ${s.charClass === c.id ? "selected" : ""}>${c.name} — ${c.abilityName}</option>`).join("")}
        </select>
      </div>
    </div>

    <div class="card">
      <div class="card-title" style="justify-content:space-between">
        <span>⚡ Atributos</span>
        <span class="pill ${remaining < 0 ? "pill-crimson" : "pill-gold"}">Restantes: ${remaining}</span>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-muted);margin-bottom:8px;cursor:pointer">
        <input type="checkbox" id="toggle-epic" ${s.epicMode ? "checked" : ""} /> Modo Épico (14 pontos ao invés de 10)
      </label>
      ${DRAKHAR_DATA.attributes
        .map(
          (a) => `
        <div class="attr-row">
          <div><strong>${a.id}</strong> <span class="muted">${a.name}</span></div>
          <div class="stepper">
            <button data-attr="${a.id}" data-delta="-1">-</button>
            <span>${s.attrs[a.id]}</span>
            <button data-attr="${a.id}" data-delta="1">+</button>
          </div>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="card">
      <div class="card-title">⚠️ Condições Ativas</div>
      <div class="pill-list">
        ${DRAKHAR_DATA.system.conditions
          .map(
            (c) => `
          <button class="cond-btn ${s.conditions.includes(c.id) ? "active" : ""}" data-cond="${c.id}">${c.name}</button>
        `
          )
          .join("")}
      </div>
    </div>

    <details class="card">
      <summary>🎯 Perícias (${s.skills.length} selecionadas)</summary>
      <div class="details-body pill-list">
        ${DRAKHAR_DATA.skills
          .map(
            (sk) => `
          <button class="cond-btn ${s.skills.includes(sk) ? "active" : ""}" data-skill="${sk}">${sk}</button>
        `
          )
          .join("")}
      </div>
    </details>

    <details class="card" open>
      <summary>🐉 Dragão Destinado & Pacto</summary>
      <div class="details-body">
        <div class="form-group">
          <label class="form-label">Nome do Dragão</label>
          <input class="input" data-dragon="name" value="${escapeHtml(s.dragon.name)}" placeholder="Ex: Ignis" />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Tipo / Elemento</label>
            <select class="select" data-dragon="type">
              ${DRAKHAR_DATA.dragons.types.map((t) => `<option value="${t.name}" ${s.dragon.type === t.name ? "selected" : ""}>${t.name}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Estágio</label>
            <select class="select" data-dragon="stage">
              ${DRAKHAR_DATA.dragons.growthStages.map((g) => `<option value="${g.stage}" ${s.dragon.stage === g.stage ? "selected" : ""}>${g.stage}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Poder Principal</label>
            <input class="input" data-dragon="power" value="${escapeHtml(s.dragon.power)}" placeholder="Ex: Sopro de Brasas" />
          </div>
          <div class="form-group">
            <label class="form-label">Fraqueza</label>
            <input class="input" data-dragon="weakness" value="${escapeHtml(s.dragon.weakness)}" placeholder="Ex: Chuva intensa" />
          </div>
        </div>
        <div class="card-title" style="justify-content:space-between;margin-top:8px">
          <span style="font-size:14px">Atributos do Dragão</span>
          <span class="pill ${dragonRemaining < 0 ? "pill-crimson" : "pill-gold"}">Restantes: ${dragonRemaining}</span>
        </div>
        ${DRAKHAR_DATA.dragons.dragonAttributes
          .map(
            (da) => `
          <div class="attr-row">
            <strong>${da}</strong>
            <div class="stepper">
              <button data-dattr="${da}" data-delta="-1">-</button>
              <span>${s.dragon.attrs[da]}</span>
              <button data-dattr="${da}" data-delta="1">+</button>
            </div>
          </div>
        `
          )
          .join("")}

        <div class="card-title" style="margin-top:14px;font-size:14px">💞 Relação & Nível do Pacto</div>
        <div class="attr-row">
          <div><strong>Nível do Pacto</strong><div class="muted" style="font-size:12px">${pactState}</div></div>
          <div class="stepper">
            <button data-rel="pactLevel" data-delta="-1">-</button>
            <span>${s.relation.pactLevel}</span>
            <button data-rel="pactLevel" data-delta="1">+</button>
          </div>
        </div>
        ${DRAKHAR_DATA.dragons.relationMetrics
          .map(
            (m) => `
          <div class="attr-row">
            <span>${m.name}</span>
            <div class="stepper">
              <button data-rel="${m.id}" data-delta="-1">-</button>
              <span>${s.relation[m.id]}/10</span>
              <button data-rel="${m.id}" data-delta="1">+</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </details>

    <div class="card">
      <div class="card-title">📝 Técnicas & Anotações</div>
      <div class="form-group">
        <label class="form-label">Técnicas Próprias</label>
        <textarea class="textarea" data-field="techniques" placeholder="Ex: Presa do Dragão (3 Energia, 2D8+ESP)...">${escapeHtml(s.techniques)}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">História / Anotações de Sessão</label>
        <textarea class="textarea" data-field="notes" placeholder="Sonhos compartilhados, pistas, itens...">${escapeHtml(s.notes)}</textarea>
      </div>
    </div>

    <div class="grid-2" style="margin-top:12px">
      <button class="btn btn-gold" id="btn-copy-sheet">📋 Copiar p/ WhatsApp</button>
      <button class="btn btn-danger" id="btn-reset-sheet">🗑️ Resetar Ficha</button>
    </div>
  `;
}
