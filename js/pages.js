import { DRAKHAR_DATA } from "./data.js";

function renderCover(image, badge, title, subtitle, epigraph = "") {
  return `
    <section class="cover-hero">
      <img class="cover-img" src="${image}" alt="${title}" loading="eager" />
      <div class="cover-overlay">
        <span class="hero-badge">${badge}</span>
        <h1>${title}</h1>
        <div class="hero-subtitle">${subtitle}</div>
        ${epigraph ? `<blockquote class="epigraph">"${epigraph}"</blockquote>` : ""}
      </div>
    </section>
  `;
}

export function renderInicio() {
  const m = DRAKHAR_DATA.meta;
  const chapters = DRAKHAR_DATA.pages.filter((p) => p.id !== "inicio");

  return `
    ${renderCover(m.heroImage, m.edition, m.title, m.subtitle, m.epigraph)}

    <div class="card">
      <div class="card-title">🌍 Bem-vindo a Drakhar</div>
      ${DRAKHAR_DATA.world.overview.map((p) => `<p class="muted" style="margin:6px 0">${p}</p>`).join("")}
    </div>

    <div class="section-header">
      <h2 class="section-title">📖 Capítulos do Guia</h2>
      <span class="muted" style="font-size:12px">Toque para abrir</span>
    </div>

    <div class="chapter-grid">
      ${chapters
        .map(
          (ch) => `
        <button class="chapter-card" data-goto="${ch.id}">
          ${ch.image ? `<img class="chapter-thumb" src="${ch.image}" alt="${ch.title}" loading="lazy" />` : ""}
          <div class="chapter-body">
            <div class="chapter-title">${ch.icon} ${ch.title}</div>
            <div class="chapter-desc">${ch.desc}</div>
          </div>
        </button>
      `
        )
        .join("")}
    </div>
  `;
}

export function renderLore() {
  const w = DRAKHAR_DATA.world;
  return `
    ${renderCover(
      w.thePact.image,
      "Parte I — O Mundo",
      "A Era dos Dragões & O Pacto",
      "Da Primeira Aurora à nova geração de Draconianos"
    )}

    <div class="bento-2">
      <div class="card card-gold">
        <div class="card-title">⏳ Linha do Tempo de Drakhar</div>
        <div class="timeline">
          ${w.timeline
            .map(
              (t) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-era">${t.era}</div>
              <div class="timeline-title">${t.title}</div>
              <div class="muted">${t.desc}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-title">🔗 O Ciclo do Pacto (Como Funciona)</div>
        <div class="flow-grid">
          ${w.pactCycle
            .map(
              (c, i) => `
            <div class="flow-box">
              <div style="font-weight:700;color:#fff;font-size:13.5px;margin-bottom:4px">
                <span class="flow-num">${i + 1}</span>${c.step.replace(/^\d+\.\s*/, "")}
              </div>
              <div class="muted" style="font-size:12.5px">${c.detail}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>

    <div class="bento-2" style="margin-top:14px">
      <div class="card">
        <div class="card-title">🥚 ${w.draconians.title}</div>
        <p class="muted" style="margin:0 0 6px">Todo Draconiano nasce junto de seu dragão destinado, mesmo sem saber onde ele está:</p>
        <div class="pill-list">
          ${w.draconians.birthplaces.map((b) => `<span class="pill">${b}</span>`).join("")}
        </div>
      </div>

      <div class="card card-gold">
        <div class="card-title">✨ O Que o Pacto Concede</div>
        <p class="muted" style="margin:0 0 6px">${w.thePact.description}</p>
        <div class="pill-list">
          ${w.thePact.benefits.map((b) => `<span class="pill pill-gold">${b}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="card card-crimson" style="margin-top:14px">
      <div class="card-title">💔 ${w.thePact.scarTitle}</div>
      <p class="muted" style="color:#ffd1cc;margin:0">${w.thePact.scarText}</p>
    </div>
  `;
}

export function renderReinos() {
  return `
    ${renderCover(
      "assets/reino-foug.jpg",
      "Capítulo 5 — Geopolítica",
      "Os Reinos de Drakhar",
      "Cada grande reino possui seus próprios Pactuados e cultura"
    )}

    <div class="kingdoms-grid">
    ${DRAKHAR_DATA.world.kingdoms
      .map(
        (k) => `
      <article class="kingdom-card">
        ${k.image ? `<img class="kingdom-img" src="${k.image}" alt="${k.name}" loading="lazy" />` : ""}
        <div class="kingdom-body">
          <div class="card-title">
            <span>${k.icon} ${k.name}</span>
            <span class="pill pill-gold" style="margin-left:auto">${k.epithet}</span>
          </div>
          <p class="muted" style="margin:6px 0 10px">${k.description}</p>
          <div class="grid-2">
            <div class="stat-mini">
              <div class="stat-mini-label">${k.pactName}</div>
              <div style="font-weight:700;color:#fff;font-size:13.5px;margin-top:2px">${k.creature}</div>
            </div>
            <div class="stat-mini">
              <div class="stat-mini-label">Especialidade</div>
              <div style="font-weight:600;color:var(--gold);font-size:13px;margin-top:2px">${k.specialty}</div>
            </div>
          </div>
          <div class="pill-list">
            ${k.values.map((v) => `<span class="pill">${v}</span>`).join("")}
          </div>
        </div>
      </article>
    `
      )
      .join("")}
    </div>
  `;
}

export function renderCriacao() {
  return `
    ${renderCover(
      "assets/criacao-heroi.jpg",
      "Parte II — Capítulos 6 a 10",
      "Criação de Draconiano",
      "Passo a passo visual para montar seu herói e entrar em campanha"
    )}

    <div class="card card-gold">
      <div class="card-title">🧭 Os 10 Passos da Criação</div>
      <div class="flow-grid">
        ${DRAKHAR_DATA.creationSteps
          .map(
            (st, i) => `
          <div class="flow-box">
            <span class="flow-num">${i + 1}</span>
            <span style="font-size:13px;color:#fff">${st}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-title">⚡ Os 6 Atributos (10 pts • Máx 4 inicial)</div>
      <p class="muted" style="margin:0 0 8px">Modo épico opcional do Mestre: 14 pontos iniciais.</p>
      <div class="grid-2">
        ${DRAKHAR_DATA.attributes
          .map(
            (a) => `
          <div class="stat-mini">
            <div style="font-weight:700;color:var(--gold)">${a.icon} ${a.id} — ${a.name}</div>
            <div class="muted" style="font-size:12px;margin-top:3px">${a.desc}</div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="grid-2" style="margin-top:10px">
        <div class="stat-mini" style="border-color:rgba(224,82,69,0.35)">
          <div class="stat-mini-label">❤️ Vida Inicial</div>
          <div class="stat-mini-value">10 + VIT × 2</div>
        </div>
        <div class="stat-mini" style="border-color:var(--border-gold)">
          <div class="stat-mini-label">✨ Energia Inicial</div>
          <div class="stat-mini-value">5 + ESP</div>
        </div>
      </div>
    </div>

    <div class="section-header"><h2 class="section-title">🏡 Origens</h2></div>
    <div class="grid-2">
      ${DRAKHAR_DATA.origins
        .map(
          (o) => `
        <div class="card" style="margin-bottom:0">
          <div class="card-title" style="font-size:14.5px">${o.icon} ${o.name}</div>
          <div class="muted" style="font-size:12.5px">${o.bonus}</div>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="section-header"><h2 class="section-title">⚔️ Classes & Habilidades</h2></div>
    ${DRAKHAR_DATA.classes
      .map(
        (c) => `
      <div class="card card-gold">
        <div class="card-title">${c.icon} ${c.name} <span class="pill" style="margin-left:auto">${c.role}</span></div>
        <div class="stat-mini" style="margin-top:8px">
          <div class="stat-mini-label">Habilidade — ${c.abilityName}</div>
          <div style="font-size:13.5px;color:#fff;margin-top:2px">${c.abilityDesc}</div>
        </div>
      </div>
    `
      )
      .join("")}

    <div class="card">
      <div class="card-title">🎯 Perícias (D20 + Atributo + Bônus)</div>
      <div class="pill-list">
        ${DRAKHAR_DATA.skills.map((s) => `<span class="pill">${s}</span>`).join("")}
      </div>
    </div>
  `;
}

export function renderSistema() {
  const sys = DRAKHAR_DATA.system;
  const ex = sys.techniqueExample;
  return `
    ${renderCover(
      "assets/sistema-combate.jpg",
      "Parte III — Capítulos 13 a 18",
      "Sistema D20 & Combate",
      "Testes de risco, fluxo de rodada, armas, condições e evolução"
    )}

    <div class="bento-2">
      <div class="card card-gold">
        <div class="card-title">🎲 Escala de Dificuldade (1D20 + Atributo)</div>
        <div class="diff-bar">
          ${sys.difficulties
            .map(
              (d) => `
            <div class="diff-row">
              <span>${d.label}</span>
              <div class="diff-track">
                <div class="diff-fill" style="width:${(d.value / 25) * 100}%;background:${d.color}"></div>
              </div>
              <strong style="text-align:right">${d.value}</strong>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="pill-list" style="margin-top:12px">
          <span class="pill pill-gold">🌟 ${sys.criticals.nat20}</span>
          <span class="pill pill-crimson">💀 ${sys.criticals.nat1}</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">⏱️ Fluxo da Rodada de Combate</div>
        <div class="flow-grid">
          ${sys.combatPhases
            .map(
              (p) => `
            <div class="flow-box">
              <div style="font-weight:700;color:#fff;font-size:13.5px"><span class="flow-num">${p.step}</span>${p.name}</div>
              <div class="muted" style="font-size:12px;margin-top:3px">${p.detail}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>

    <div class="bento-2" style="margin-top:14px">
      <div class="card">
        <div class="card-title">⚔️ Fórmulas de Ataque vs Defesa</div>
        <table class="data-table">
          <tbody>
            ${sys.attackRules.map((r) => `<tr><td>${r.type}</td><td><strong style="color:var(--gold)">${r.formula}</strong></td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title">🗡️ Arsenal & Dano Base</div>
        <table class="data-table">
          <thead><tr><th>Arma</th><th>Dano</th></tr></thead>
          <tbody>
            ${sys.weapons.map((w) => `<tr><td>${w.icon} ${w.name}</td><td><strong>${w.damage}</strong></td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card card-crimson" style="margin-top:14px">
      <div class="card-title">⚠️ Condições de Combate</div>
      <div class="grid-2">
        ${sys.conditions
          .map(
            (c) => `
          <div class="stat-mini" style="border-color:rgba(224,82,69,0.3)">
            <div style="font-weight:700;color:#ff9c94">${c.icon} ${c.name}</div>
            <div class="muted" style="font-size:12px;margin-top:2px">${c.effect}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card card-gold">
      <div class="card-title">🔥 Evolução & Anatomia de Técnica</div>
      <p class="muted" style="margin:0 0 8px">A cada aventura importante, o Mestre concede <strong>1 Ponto de Evolução</strong>:</p>
      <div class="pill-list" style="margin-bottom:12px">
        ${sys.evolutionUses.map((u) => `<span class="pill">${u}</span>`).join("")}
      </div>
      <div class="stat-mini">
        <div class="stat-mini-label">Exemplo: ${ex.name} • Custo: ${ex.cost}</div>
        <div style="font-size:13.5px;margin-top:4px">${ex.effect}</div>
        <div style="font-weight:700;color:var(--gold);margin-top:4px">Dano: ${ex.damage}</div>
        <div class="muted" style="font-size:12px">${ex.special}</div>
      </div>
    </div>
  `;
}

export function renderDragoes() {
  const d = DRAKHAR_DATA.dragons;
  return `
    ${renderCover(
      "assets/dragoes-elementos.jpg",
      "Parte IV — Capítulos 11, 12 e 19–22",
      "Dragões, Elementos & Sincronia",
      "Os 10 tipos de dragão, fusões elementais, estágios e Técnicas de Pacto"
    )}

    <div class="card">
      <div class="card-title">🐲 Os 10 Tipos de Dragão</div>
      <div class="grid-2">
        ${d.types
          .map(
            (t) => `
          <div class="stat-mini" style="border-left:3px solid ${t.color}">
            <div style="font-weight:700;color:#fff;font-size:13.5px">${t.icon} ${t.name}</div>
            <div class="muted" style="font-size:12px;margin-top:2px">${t.role}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card card-gold">
      <div class="card-title">⚡ Combinações Elementais</div>
      ${d.elementCombos
        .map(
          (c) => `
        <div class="combo-row">
          <span>${c.a} + ${c.b}</span>
          <span style="color:var(--gold)">➔</span>
          <strong style="color:var(--gold)">${c.result}</strong>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="card">
      <div class="card-title">📈 Crescimento do Dragão (4 Estágios)</div>
      <div class="flow-grid">
        ${d.growthStages
          .map(
            (g, i) => `
          <div class="flow-box">
            <div style="font-weight:700;color:var(--gold);font-size:13.5px"><span class="flow-num">${i + 1}</span>${g.stage}</div>
            <div class="muted" style="font-size:12px;margin-top:3px">${g.desc}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-title">🔮 Escala de Sincronia</div>
      <table class="data-table">
        <thead><tr><th>Sincronia</th><th>Desbloqueio</th></tr></thead>
        <tbody>
          ${d.synchronyTiers.map((s) => `<tr><td><strong style="color:var(--gold)">${s.range}</strong></td><td>${s.unlock}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="card-title">🏆 Nível do Pacto (1 ao 10)</div>
      <div class="pill-list">
        ${d.pactLevels.map((p) => `<span class="pill ${p.level === 10 ? "pill-gold" : ""}"><strong>Nv ${p.level}:</strong> ${p.state}</span>`).join("")}
      </div>
    </div>

    <div class="section-header"><h2 class="section-title">🔥 Técnicas de Pacto</h2></div>
    ${d.pactTechniques
      .map(
        (t) => `
      <div class="card card-gold">
        <div class="card-title">🐉 ${t.name}</div>
        <p class="muted" style="margin:4px 0 8px">${t.desc}</p>
        <span class="pill pill-gold">${t.effect}</span>
      </div>
    `
      )
      .join("")}
  `;
}

export function renderAventura() {
  const adv = DRAKHAR_DATA.world.startingAdventure;
  return `
    ${renderCover(
      adv.image,
      "Parte V — Aventura Inicial",
      adv.title,
      "Onde jovens Draconianos de 10 anos iniciam sua jornada"
    )}

    <div class="card">
      <div class="card-title">📜 A Convocação</div>
      <p class="muted" style="margin:0">${adv.summary}</p>
    </div>

    <div class="section-header"><h2 class="section-title">⛰️ As Quatro Montanhas dos Ventos</h2></div>
    <div class="grid-2">
      ${adv.winds
        .map(
          (w) => `
        <div class="card" style="margin-bottom:0">
          <div class="card-title">${w.icon} ${w.name}</div>
          <span class="pill pill-gold">${w.aspect}</span>
          <p class="muted" style="font-size:12.5px;margin:8px 0 0">${w.desc}</p>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="card card-gold" style="margin-top:14px">
      <div class="card-title">📖 Roteiro dos Capítulos</div>
      <div class="timeline">
        ${adv.chapters
          .map(
            (c) => `
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-era">${c.num}</div>
            <div class="timeline-title">${c.title}</div>
            <div class="muted">${c.desc}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;
}
