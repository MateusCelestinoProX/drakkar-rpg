import { DRAKHAR_DATA } from "./data.js";
import {
  renderInicio,
  renderLore,
  renderReinos,
  renderCriacao,
  renderSistema,
  renderDragoes,
  renderAventura,
} from "./pages.js";
import {
  STORAGE_KEY,
  DEFAULT_SHEET,
  loadSheet,
  escapeHtml,
  renderFicha,
} from "./ficha.js";

const PAGE_RENDERERS = {
  inicio: renderInicio,
  lore: renderLore,
  reinos: renderReinos,
  criacao: renderCriacao,
  sistema: renderSistema,
  dragoes: renderDragoes,
  aventura: renderAventura,
  ficha: () => renderFicha(state.sheet),
};

const initialHash = location.hash.replace("#", "");
const state = {
  page: PAGE_RENDERERS[initialHash] ? initialHash : "inicio",
  sheet: loadSheet(),
  diceMod: 0,
  diceHistory: [],
};

function saveSheet() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.sheet));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2200);
}

function navigateTo(pageId) {
  if (!PAGE_RENDERERS[pageId]) return;
  state.page = pageId;
  if (location.hash !== `#${pageId}`) {
    history.replaceState(null, "", `#${pageId}`);
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPager() {
  const pages = DRAKHAR_DATA.pages;
  const idx = pages.findIndex((p) => p.id === state.page);
  const prev = idx > 0 ? pages[idx - 1] : null;
  const next = idx < pages.length - 1 ? pages[idx + 1] : null;
  if (!prev && !next) return "";

  return `
    <div class="page-pager">
      ${prev ? `<button class="pager-btn" data-goto="${prev.id}"><span>← ${prev.short}</span></button>` : `<div style="flex:1"></div>`}
      ${next ? `<button class="pager-btn next" data-goto="${next.id}"><span>${next.short} →</span></button>` : `<div style="flex:1"></div>`}
    </div>
  `;
}

function renderChapterMenu() {
  const list = document.getElementById("chapter-menu-list");
  list.innerHTML = DRAKHAR_DATA.pages
    .map(
      (p) => `
    <button class="chapter-menu-item ${p.id === state.page ? "active" : ""}" data-goto="${p.id}">
      <span style="font-size:20px">${p.icon}</span>
      <div>
        <div style="font-weight:700;color:#fff;font-size:14.5px">${p.title}</div>
        <div class="muted" style="font-size:12px">${p.desc}</div>
      </div>
    </button>
  `
    )
    .join("");
}

function renderDesktopNav() {
  const nav = document.getElementById("desktop-nav");
  if (!nav) return;
  nav.innerHTML = DRAKHAR_DATA.pages
    .map(
      (p, i) => `
    <button class="desktop-nav-item ${p.id === state.page ? "active" : ""}" data-goto="${p.id}" ${p.id === state.page ? 'aria-current="page"' : ""}>
      <span>${p.icon}</span>
      <span>${p.title}</span>
      <span class="desktop-nav-num">${i + 1}</span>
    </button>
  `
    )
    .join("");
}

function render() {
  const container = document.getElementById("app-content");
  const pages = DRAKHAR_DATA.pages;
  const idx = pages.findIndex((p) => p.id === state.page);
  const currentMeta = pages[idx];
  document.getElementById("topbar-page-label").textContent = currentMeta?.title || "Guia de Bolso";

  const bc = document.getElementById("desktop-breadcrumb");
  if (bc && currentMeta) {
    bc.innerHTML = `<span>Drakhar</span> <span>›</span> <strong>${currentMeta.icon} ${currentMeta.title}</strong> <span>(${idx + 1}/${pages.length})</span>`;
  }

  renderDesktopNav();
  container.innerHTML = PAGE_RENDERERS[state.page]() + renderPager();

  document.querySelectorAll(".nav-item").forEach((btn) => {
    const active = btn.dataset.page === state.page;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
}

// ============================================================
// NAVEGAÇÃO & EVENTOS
// ============================================================

window.addEventListener("hashchange", () => {
  const h = location.hash.replace("#", "");
  if (PAGE_RENDERERS[h] && h !== state.page) {
    state.page = h;
    render();
  }
});

document.querySelector(".bottom-nav").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-page]");
  if (btn) navigateTo(btn.dataset.page);
});

document.getElementById("brand-home").addEventListener("click", () => navigateTo("inicio"));

document.getElementById("desktop-nav")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-goto]");
  if (btn) navigateTo(btn.dataset.goto);
});

document.getElementById("btn-menu").addEventListener("click", () => {
  renderChapterMenu();
  toggleModal("menu-modal", true);
});

document.getElementById("chapter-menu-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-goto]");
  if (!btn) return;
  toggleModal("menu-modal", false);
  navigateTo(btn.dataset.goto);
});

document.getElementById("app-content").addEventListener("click", (e) => {
  const gotoBtn = e.target.closest("[data-goto]");
  if (gotoBtn) {
    navigateTo(gotoBtn.dataset.goto);
    return;
  }

  if (state.page !== "ficha") return;
  const s = state.sheet;

  const hpBtn = e.target.closest("[data-hp]");
  if (hpBtn) {
    const hpMax = 10 + s.attrs.VIT * 2;
    s.hpCurrent = Math.max(0, Math.min(hpMax + 20, s.hpCurrent + Number(hpBtn.dataset.hp)));
    saveSheet();
    render();
    return;
  }

  const enBtn = e.target.closest("[data-en]");
  if (enBtn) {
    const enMax = 5 + s.attrs.ESP;
    s.energyCurrent = Math.max(0, Math.min(enMax + 20, s.energyCurrent + Number(enBtn.dataset.en)));
    saveSheet();
    render();
    return;
  }

  const attrBtn = e.target.closest("[data-attr]");
  if (attrBtn) {
    const key = attrBtn.dataset.attr;
    s.attrs[key] = Math.max(0, Math.min(10, s.attrs[key] + Number(attrBtn.dataset.delta)));
    saveSheet();
    render();
    return;
  }

  const dattrBtn = e.target.closest("[data-dattr]");
  if (dattrBtn) {
    const key = dattrBtn.dataset.dattr;
    s.dragon.attrs[key] = Math.max(0, Math.min(10, s.dragon.attrs[key] + Number(dattrBtn.dataset.delta)));
    saveSheet();
    render();
    return;
  }

  const relBtn = e.target.closest("[data-rel]");
  if (relBtn) {
    const key = relBtn.dataset.rel;
    const min = key === "pactLevel" ? 1 : 0;
    s.relation[key] = Math.max(min, Math.min(10, s.relation[key] + Number(relBtn.dataset.delta)));
    saveSheet();
    render();
    return;
  }

  const condBtn = e.target.closest("[data-cond]");
  if (condBtn) {
    const id = condBtn.dataset.cond;
    s.conditions = s.conditions.includes(id)
      ? s.conditions.filter((x) => x !== id)
      : [...s.conditions, id];
    saveSheet();
    render();
    return;
  }

  const skillBtn = e.target.closest("[data-skill]");
  if (skillBtn) {
    const sk = skillBtn.dataset.skill;
    s.skills = s.skills.includes(sk) ? s.skills.filter((x) => x !== sk) : [...s.skills, sk];
    saveSheet();
    render();
    return;
  }

  if (e.target.id === "btn-copy-sheet") {
    const hpMax = 10 + s.attrs.VIT * 2;
    const enMax = 5 + s.attrs.ESP;
    const originName = DRAKHAR_DATA.origins.find((o) => o.id === s.origin)?.name || s.origin;
    const kingdomName = DRAKHAR_DATA.world.kingdoms.find((k) => k.id === s.kingdom)?.name || s.kingdom;
    const className = DRAKHAR_DATA.classes.find((c) => c.id === s.charClass)?.name || s.charClass;
    const text = [
      `🐉 *DRAKHAR — FICHA DE BOLSO*`,
      `*Draconiano:* ${s.name || "Sem nome"}`,
      `*Origem:* ${originName} | *Reino:* ${kingdomName} | *Classe:* ${className}`,
      `*Vida:* ${s.hpCurrent}/${hpMax} | *Energia:* ${s.energyCurrent}/${enMax} | *Defesa:* ${10 + s.attrs.AGI}`,
      `*Atributos:* FOR ${s.attrs.FOR} | AGI ${s.attrs.AGI} | VIT ${s.attrs.VIT} | INT ${s.attrs.INT} | ESP ${s.attrs.ESP} | PRE ${s.attrs.PRE}`,
      `*Perícias:* ${s.skills.join(", ") || "Nenhuma"}`,
      `*Dragão:* ${s.dragon.name || "Sem nome"} (${s.dragon.type} - ${s.dragon.stage})`,
      `*Pacto Nível ${s.relation.pactLevel}* | Conf ${s.relation.confianca} | Sinc ${s.relation.sincronia} | Afeto ${s.relation.afeto} | Conflito ${s.relation.conflito}`,
    ].join("\n");
    navigator.clipboard?.writeText(text).then(() => showToast("Ficha copiada para o WhatsApp!"));
    return;
  }

  if (e.target.id === "btn-reset-sheet") {
    if (confirm("Resetar toda a ficha para os valores iniciais?")) {
      state.sheet = structuredClone(DEFAULT_SHEET);
      saveSheet();
      render();
      showToast("Ficha resetada!");
    }
  }
});

document.getElementById("app-content").addEventListener("input", (e) => {
  if (state.page !== "ficha") return;
  const s = state.sheet;
  if (e.target.dataset.field) {
    s[e.target.dataset.field] = e.target.value;
    saveSheet();
  } else if (e.target.dataset.dragon) {
    s.dragon[e.target.dataset.dragon] = e.target.value;
    saveSheet();
  }
});

document.getElementById("app-content").addEventListener("change", (e) => {
  if (state.page === "ficha" && e.target.id === "toggle-epic") {
    state.sheet.epicMode = e.target.checked;
    saveSheet();
    render();
  }
});

// ============================================================
// MODAIS (ROLADOR D20 & BUSCA RÁPIDA)
// ============================================================

function toggleModal(id, open) {
  document.getElementById(id).classList.toggle("hidden", !open);
}

document.getElementById("btn-dice").addEventListener("click", () => toggleModal("dice-modal", true));
document.getElementById("btn-search").addEventListener("click", () => {
  toggleModal("search-modal", true);
  setTimeout(() => document.getElementById("search-input").focus(), 50);
});

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => toggleModal(el.dataset.close, false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    ["menu-modal", "dice-modal", "search-modal"].forEach((id) => toggleModal(id, false));
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    toggleModal("search-modal", true);
    setTimeout(() => document.getElementById("search-input").focus(), 50);
    return;
  }
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  const num = Number(e.key);
  if (num >= 1 && num <= DRAKHAR_DATA.pages.length) {
    navigateTo(DRAKHAR_DATA.pages[num - 1].id);
  }
});

function updateModUI() {
  const val = state.diceMod >= 0 ? `+${state.diceMod}` : `${state.diceMod}`;
  document.querySelectorAll(".mod-val-display").forEach((el) => {
    el.textContent = val;
  });
}

document.querySelectorAll(".mod-inc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.diceMod = Math.min(20, state.diceMod + 1);
    updateModUI();
  });
});
document.querySelectorAll(".mod-dec-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.diceMod = Math.max(-10, state.diceMod - 1);
    updateModUI();
  });
});

function rollDice(spec) {
  const [countStr, sidesStr] = spec.split("d");
  const count = Number(countStr);
  const sides = Number(sidesStr);
  const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1);
  const sum = rolls.reduce((a, b) => a + b, 0);
  const total = sum + state.diceMod;

  let critClass = "";
  let critNote = "";
  if (count === 1 && sides === 20) {
    if (rolls[0] === 20) {
      critClass = "crit";
      critNote = " • SUCESSO CRÍTICO!";
    } else if (rolls[0] === 1) {
      critClass = "fumble";
      critNote = " • FALHA CRÍTICA!";
    }
  }

  const modStr = state.diceMod === 0 ? "" : state.diceMod > 0 ? ` + ${state.diceMod}` : ` - ${Math.abs(state.diceMod)}`;
  const detailText = `${spec.toUpperCase()}: [${rolls.join(", ")}]${modStr}${critNote}`;

  ["dice-result-main", "dock-dice-main"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `dice-result-main ${critClass}`.trim();
    el.textContent = total;
  });

  ["dice-result-detail", "dock-dice-detail"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = detailText;
  });

  state.diceHistory.unshift(`${spec.toUpperCase()}=${total}`);
  state.diceHistory = state.diceHistory.slice(0, 6);
  const histHtml = state.diceHistory.map((h) => `<span class="pill">${h}</span>`).join("");
  document.getElementById("dice-history").innerHTML = histHtml;
  const dockHist = document.querySelector(".dock-dice-history");
  if (dockHist) dockHist.innerHTML = histHtml;
}

document.querySelectorAll(".dice-grid").forEach((grid) => {
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-die]");
    if (btn) rollDice(btn.dataset.die);
  });
});

function buildSearchIndex() {
  const items = [];
  DRAKHAR_DATA.world.kingdoms.forEach((k) =>
    items.push({ page: "reinos", tag: "Reino", title: k.name, text: `${k.epithet} — ${k.creature}. ${k.description}` })
  );
  DRAKHAR_DATA.origins.forEach((o) =>
    items.push({ page: "criacao", tag: "Origem", title: o.name, text: o.bonus })
  );
  DRAKHAR_DATA.classes.forEach((c) =>
    items.push({ page: "criacao", tag: "Classe", title: c.name, text: `${c.role} ${c.abilityName}: ${c.abilityDesc}` })
  );
  DRAKHAR_DATA.system.conditions.forEach((c) =>
    items.push({ page: "sistema", tag: "Condição", title: c.name, text: c.effect })
  );
  DRAKHAR_DATA.system.weapons.forEach((w) =>
    items.push({ page: "sistema", tag: "Arma", title: w.name, text: `Dano: ${w.damage}` })
  );
  DRAKHAR_DATA.dragons.types.forEach((t) =>
    items.push({ page: "dragoes", tag: "Dragão", title: t.name, text: t.role })
  );
  DRAKHAR_DATA.dragons.pactTechniques.forEach((p) =>
    items.push({ page: "dragoes", tag: "Técnica de Pacto", title: p.name, text: `${p.desc} (${p.effect})` })
  );
  DRAKHAR_DATA.world.startingAdventure.winds.forEach((w) =>
    items.push({ page: "aventura", tag: "Aventura", title: `${w.name} (${w.aspect})`, text: w.desc })
  );
  return items;
}

const SEARCH_INDEX = buildSearchIndex();

document.getElementById("search-input").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const resEl = document.getElementById("search-results");
  if (!q) {
    resEl.innerHTML = `<div class="muted">Digite para buscar reinos, classes, origens, armas, condições, dragões ou aventura...</div>`;
    return;
  }
  const hits = SEARCH_INDEX.filter(
    (it) => it.title.toLowerCase().includes(q) || it.text.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q)
  ).slice(0, 12);

  if (!hits.length) {
    resEl.innerHTML = `<div class="muted">Nenhum resultado encontrado para "${escapeHtml(q)}".</div>`;
    return;
  }

  resEl.innerHTML = hits
    .map(
      (h) => `
    <button class="search-hit">
      <div class="search-hit-tag">${h.tag}</div>
      <div style="font-weight:700;color:#fff">${h.title}</div>
      <div class="muted" style="font-size:12.5px">${h.text}</div>
    </button>
  `
    )
    .join("");

  resEl.querySelectorAll(".search-hit").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      toggleModal("search-modal", false);
      navigateTo(hits[i].page);
    });
  });
});

render();
