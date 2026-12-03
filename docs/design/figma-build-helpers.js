// MobTrack Figma build helpers. Embed verbatim at the top of every use_figma
// script, replacing <PAGE_ID> with the target page id.
// fileKey: BgZRR0Lhhc43Az1VNUKjlF
// sessionId: 4086cec1-b3c9-4842-a426-cf4a2656eb43
// Always pass skillNames: "resource:figma-use,resource:figma-generate-design"

const pg = await figma.getNodeByIdAsync("<PAGE_ID>");
await figma.setCurrentPageAsync(pg);
pg.backgrounds = [{ type: "SOLID", color: { r: 0.043, g: 0.047, b: 0.059 } }];
const V = {}, S = {};
(await figma.variables.getLocalVariablesAsync()).forEach(v => (V[v.name] = v));
(await figma.getLocalTextStylesAsync()).forEach(st => (S[st.name] = st));
await Promise.all([
  figma.loadFontAsync({ family: "Geist", style: "Regular" }),
  figma.loadFontAsync({ family: "Geist", style: "Medium" }),
  figma.loadFontAsync({ family: "Geist", style: "SemiBold" }),
  figma.loadFontAsync({ family: "Geist Mono", style: "Regular" }),
]);
const fill = (n) => [figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", V[n])];
// CRITICAL: auto-layout frames default to a white fill. Always clear fills.
const AL = (dir, props = {}) => { const f = figma.createAutoLayout(dir, props); f.fills = []; return f; };
const t = (str, style, color) => { const n = figma.createText(); n.textStyleId = S[style].id; n.characters = str; n.fills = fill(color); return n; };
const icon = (body, size, cv) => {
  const f = figma.createNodeFromSvg('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>');
  f.resize(size, size); f.name = "icon";
  for (const v of f.findAll(n => "strokes" in n)) if (v.strokes && v.strokes.length) v.strokes = [figma.variables.setBoundVariableForPaint(v.strokes[0], "color", V[cv])];
  return f;
};
const P = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  dots: '<circle cx="12" cy="12" r="1.4" fill="#FFF" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="#FFF" stroke="none"/><circle cx="5" cy="12" r="1.4" fill="#FFF" stroke="none"/>',
  cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  log: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  clip: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  down: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  grip: '<circle cx="9" cy="6" r="1.3" fill="#FFF" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="#FFF" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="#FFF" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="#FFF" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="#FFF" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="#FFF" stroke="none"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
  box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
};
// component set ids (page 02 Components)
const SET = {
  button: "8:76", iconButton: "8:137", input: "8:146", textarea: "8:151", select: "8:164",
  checkbox: "8:181", searchInput: "8:202", segmented: "8:217",
  statusLabel: "9:59", statusChip: "9:90", deadline: "9:107", progress: "9:120",
  metricStrip: "9:121", breadcrumb: "9:134", empty: "9:154", skeleton: "9:158", toast: "9:174",
  moduleRow: "10:59", taskRow: "10:106", taskCard: "10:185", timeline: "10:210",
  attachment: "10:255", calEntry: "10:265", searchRow: "10:290",
  sidebar: "11:130", topBar: "11:157", bottomBar: "11:158", kanban: "11:248", settingsNav: "11:260",
};
const NODE = {};
for (const [k, id] of Object.entries(SET)) NODE[k] = await figma.getNodeByIdAsync(id);
const comp = (key, match) => {
  const set = NODE[key];
  if (set.type === "COMPONENT") return set.createInstance();
  return set.children.find(c => c.type === "COMPONENT" && match.every(m => c.name.includes(m))).createInstance();
};
// desktop app shell, mirrors Screen / Login|Today / desktop
const shell = (active, name) => {
  const root = figma.createFrame(); root.name = "Screen / " + name + " / desktop"; root.resize(1440, 900);
  root.layoutMode = "HORIZONTAL"; root.primaryAxisSizingMode = "FIXED"; root.counterAxisSizingMode = "FIXED";
  root.fills = fill("surface/base"); root.itemSpacing = 0;
  const sb = comp("sidebar", ["state=expanded"]); root.appendChild(sb);
  const right = AL("VERTICAL", { itemSpacing: 0, name: "right" });
  root.appendChild(right); right.layoutSizingHorizontal = "FILL"; right.layoutSizingVertical = "FILL";
  const tb = comp("topBar", ["variant=desktop"]); right.appendChild(tb); tb.layoutSizingHorizontal = "FILL";
  const content = AL("VERTICAL", { itemSpacing: 24, name: "content" });
  content.paddingLeft = content.paddingRight = 24; content.paddingTop = content.paddingBottom = 24;
  right.appendChild(content); content.layoutSizingHorizontal = "FILL"; content.layoutSizingVertical = "FILL";
  if (active) {
    const item = sb.findOne(n => n.name === "nav " + active);
    if (item) {
      item.fills = fill("accent/subtle");
      const lb = item.findOne(n => n.type === "TEXT"); if (lb) lb.fills = fill("text/primary");
      const ic = item.findOne(n => n.type === "FRAME" && n.name === "icon");
      if (ic) for (const v of ic.findAll(n => "strokes" in n)) if (v.strokes.length) v.strokes = [figma.variables.setBoundVariableForPaint(v.strokes[0], "color", V["accent/default"])];
    }
  }
  return { root, content };
};
const pageHeader = (content, crumb, title, meta, actions) => {
  const h = AL("VERTICAL", { itemSpacing: 6, name: "page header" });
  if (crumb) {
    const cc = AL("HORIZONTAL", { itemSpacing: 8 }); cc.counterAxisAlignItems = "CENTER";
    crumb.forEach((x, i) => { if (i > 0) cc.appendChild(icon('<path d="m9 18 6-6-6-6"/>', 12, "text/muted")); cc.appendChild(t(x, "body-sm/13", i === crumb.length - 1 ? "text/primary" : "text/muted")); });
    h.appendChild(cc);
  }
  const r = AL("HORIZONTAL", { itemSpacing: 16, name: "title row" }); r.counterAxisAlignItems = "CENTER"; r.primaryAxisAlignItems = "SPACE_BETWEEN";
  r.appendChild(t(title, "h1/24", "text/primary"));
  const rightG = AL("HORIZONTAL", { itemSpacing: 8 }); rightG.counterAxisAlignItems = "CENTER";
  if (meta) rightG.appendChild(t(meta, "mono/12", "text/muted"));
  if (actions) for (const a of actions) {
    const b = AL("HORIZONTAL", { itemSpacing: 6 }); b.counterAxisAlignItems = "CENTER"; b.paddingLeft = b.paddingRight = 12; b.paddingTop = b.paddingBottom = 6; b.cornerRadius = 6;
    if (a.primary) { b.fills = fill("accent/default"); b.appendChild(icon(P.plus, 14, "text/inverse")); b.appendChild(t(a.label, "label/12", "text/inverse")); }
    else { b.fills = fill("surface/raised"); b.strokes = fill("border/strong"); b.strokeWeight = 1; b.appendChild(t(a.label, "label/12", "text/primary")); }
    rightG.appendChild(b);
  }
  r.appendChild(rightG); h.appendChild(r);
  content.appendChild(h); h.layoutSizingHorizontal = "FILL"; r.layoutSizingHorizontal = "FILL";
  return h;
};
const section = (parent, title, count) => {
  const s = AL("VERTICAL", { itemSpacing: 12, name: title });
  const h = AL("HORIZONTAL", { itemSpacing: 8 }); h.counterAxisAlignItems = "CENTER"; h.primaryAxisAlignItems = "SPACE_BETWEEN";
  const l = AL("HORIZONTAL", { itemSpacing: 8 }); l.counterAxisAlignItems = "CENTER";
  l.appendChild(t(title, "h3/16", "text/primary"));
  if (count) l.appendChild(t(count, "mono/12", "text/muted"));
  h.appendChild(l); s.appendChild(h);
  parent.appendChild(s); s.layoutSizingHorizontal = "FILL"; h.layoutSizingHorizontal = "FILL";
  return s;
};
const statusDot = (st) => { const d = figma.createEllipse(); d.resize(8, 8); d.fills = fill("status/" + st + "-fg"); return d; };
