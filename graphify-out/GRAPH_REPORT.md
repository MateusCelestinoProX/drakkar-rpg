# Graph Report - drakhar-guia-de-bolso  (2026-12-18)

## Corpus Check
- 5 files · ~212,208 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 42 nodes · 68 edges · 5 communities
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc0bd27e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- render
- pages.js
- ficha.js
- manifest.json

## God Nodes (most connected - your core abstractions)
1. `renderCover()` - 8 edges
2. `render()` - 4 edges
3. `DRAKHAR_DATA` - 4 edges
4. `escapeHtml()` - 3 edges
5. `renderFicha()` - 3 edges
6. `renderInicio()` - 3 edges
7. `renderLore()` - 3 edges
8. `renderReinos()` - 3 edges
9. `renderCriacao()` - 3 edges
10. `renderSistema()` - 3 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (5 total, 0 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.17
Nodes (4): initialHash, PAGE_RENDERERS, SEARCH_INDEX, state

### Community 1 - "render"
Cohesion: 0.50
Nodes (4): navigateTo(), render(), renderDesktopNav(), renderPager()

### Community 2 - "pages.js"
Cohesion: 0.42
Nodes (8): renderAventura(), renderCover(), renderCriacao(), renderDragoes(), renderInicio(), renderLore(), renderReinos(), renderSistema()

### Community 3 - "ficha.js"
Cohesion: 0.32
Nodes (6): DRAKHAR_DATA, DEFAULT_SHEET, escapeHtml(), loadSheet(), renderFicha(), STORAGE_KEY

### Community 4 - "manifest.json"
Cohesion: 0.22
Nodes (8): background_color, description, display, icons, name, short_name, start_url, theme_color

## Knowledge Gaps
- **12 isolated node(s):** `PAGE_RENDERERS`, `initialHash`, `state`, `SEARCH_INDEX`, `name` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 19 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `renderInicio()` connect `pages.js` to `app.js`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Why does `renderLore()` connect `pages.js` to `app.js`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **What connects `PAGE_RENDERERS`, `initialHash`, `state` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._