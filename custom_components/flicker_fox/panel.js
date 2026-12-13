// Battery Buddy palettes are scoped to this panel; never modify HA's global theme.
const THEMES = Object.freeze({
  coastal: {
    name: "Coastal Slate",
    light: ["#F2F7F9", "#E2EEF3", "#FFFFFF", "#087C9E", "#183141", "#B7CCD7"],
    dark: ["#101B24", "#1C303E", "#263F4E", "#66D4EB", "#E9F3F8", "#385464"],
  },
  forest: {
    name: "Forest Teal",
    light: ["#F4F8F6", "#DCEDE7", "#FFFFFF", "#087F7A", "#18382F", "#B6D0C6"],
    dark: ["#101D1C", "#203630", "#29473E", "#71D8C5", "#E6F5ED", "#406357"],
  },
  sand: {
    name: "Sand & Midnight",
    light: ["#F7F3EB", "#EDE4D4", "#FFFCF6", "#166E96", "#283541", "#D5C5AF"],
    dark: ["#141C2B", "#212F43", "#30435B", "#71CFEF", "#EAF2F9", "#445B76"],
  },
  indigo: {
    name: "Indigo Mist",
    light: ["#F5F3FA", "#E7E2F3", "#FFFFFF", "#276F95", "#33304A", "#CBC3DC"],
    dark: ["#191B2D", "#292D45", "#373E59", "#8ED8F0", "#F0EEFC", "#505975"],
  },
});
const THEME_DEFAULTS = Object.freeze({
  light: "sand",
  dark: "sand",
  primary: "light",
  control: "ha",
});
function normalizeTheme(value) {
  const v = value && typeof value === "object" ? value : {};
  return {
    light: Object.hasOwn(THEMES, v.light) ? v.light : THEME_DEFAULTS.light,
    dark: Object.hasOwn(THEMES, v.dark) ? v.dark : THEME_DEFAULTS.dark,
    primary: ["light", "dark"].includes(v.primary)
      ? v.primary
      : THEME_DEFAULTS.primary,
    control: ["ha", "primary"].includes(v.control)
      ? v.control
      : THEME_DEFAULTS.control,
  };
}
function themeMode(value, hass) {
  const t = normalizeTheme(value);
  return t.control === "ha" && typeof hass?.themes?.darkMode === "boolean"
    ? hass.themes.darkMode
      ? "dark"
      : "light"
    : t.primary;
}
function themeTokens(value, hass) {
  const t = normalizeTheme(value),
    mode = themeMode(t, hass),
    [page, section, card, accent, text, line] = THEMES[t[mode]][mode];
  const dark = mode === "dark";
  return {
    mode,
    name: THEMES[t[mode]].name,
    vars: {
      "--primary-background-color": page,
      "--lovelace-background": page,
      "--secondary-background-color": section,
      "--card-background-color": card,
      "--ha-card-background": card,
      "--primary-text-color": text,
      "--secondary-text-color": dark ? "#C0CEDD" : "#52606A",
      "--primary-color": accent,
      "--accent-color": accent,
      "--divider-color": line,
      "--app-header-background-color": card,
      "--app-header-text-color": text,
      "--success-color": dark ? "#75D78A" : "#287F43",
      "--warning-color": dark ? "#FFBD57" : "#996000",
      "--error-color": dark ? "#FF8580" : "#B93430",
      "--bb-palette-section": section,
      "--bb-palette-raised": card,
      "--bb-palette-line": line,
      "--bb-palette-base": card,
      "--bb-palette-page": page,
      "--ha-card-border-color": line,
      "--mdc-theme-primary": accent,
      "--mdc-theme-surface": card,
      "--mdc-theme-on-surface": text,
      "--ha-color-text-primary": text,
      "--ha-color-text-secondary": dark ? "#C0CEDD" : "#52606A",
    },
  };
}
const views = [
  "Overview",
  "Button Manager",
  "LED Manager",
  "Animation Studio",
  "Notification Rules",
  "Profiles",
  "Hardware",
  "Vacation Mode",
  "Backup & Restore",
  "Settings & Diagnostics",
  "Guide",
];
const all = [1, 2, 3, 4, 5, 6, 7],
  copy = structuredClone,
  esc = (x) =>
    String(x ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  title = (x) =>
    String(x)
      .replaceAll("_", " ")
      .replace(/^(.)/, (c) => c.toUpperCase());
const css = `
:host{display:block;height:100%;--ink:var(--primary-text-color);--soft:var(--secondary-text-color);--page:var(--bb-palette-page);--plate:var(--bb-palette-section);--line:var(--divider-color);--card:var(--card-background-color);--blue:var(--primary-color);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ink);background:var(--page);overflow:auto;overscroll-behavior:contain}
*{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
header{background:var(--page);position:sticky;top:0;z-index:3;border-bottom:1px solid var(--line)}
main,.top{max-width:1040px;padding:18px 26px;margin:auto}
main{padding-bottom:130px}
.top{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.top label{flex:1;min-width:155px}
.logo{padding:0;border:none;color:var(--ink);background:transparent;font-size:21px;letter-spacing:-.7px;font-weight:750;display:flex;align-items:center;gap:9px}
.logo i{height:25px;width:6px;border-radius:3px;background:linear-gradient(#ff702e,#ffba54);box-shadow:8px 0 var(--blue);margin-right:10px}
h1,h2,h3,p{margin:0 0 10px}h1{font-size:29px;letter-spacing:-1px;line-height:1.2;margin-bottom:18px}h2{font-size:21px;letter-spacing:-.5px}h3{font-size:17px}
p,small,.muted{color:var(--soft)}small{font-size:13px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,216px),1fr));gap:14px;align-items:start}
.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.row>*{flex:1 1 125px}
.card,details{background:var(--card);border:1px solid var(--line);border-radius:19px;margin:0 0 16px;padding:19px}
.card .card,details .card{background:var(--plate);border:none;padding:14px;border-radius:14px}
summary{cursor:pointer;min-height:46px;font-size:17px;font-weight:650}
summary small{display:block;font-weight:400;margin-left:20px}
details[open]>summary{margin-bottom:16px}
button,select,input{font:inherit;font-size:16px;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;min-height:46px;padding:9px 12px;max-width:100%}
button{font-weight:600;cursor:pointer;color:var(--blue)}
button:hover,button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
button.primary,.on{background:var(--blue);color:var(--page);border-color:transparent}
button.danger,.bad{color:var(--error-color)}
.good{color:var(--success-color)}.warn{color:var(--warning-color)}
input,select{display:block;width:100%;margin-top:5px}
input[type=checkbox]{width:22px;height:22px;min-height:0;accent-color:var(--blue);margin:0}
input[type=color],input[type=range]{padding:4px}
label{display:block;font-weight:550;font-size:14px;margin-bottom:12px}
.top label{margin:0}.top select{margin:0}
.check{display:flex;align-items:center;gap:10px;min-height:46px}
.hero{display:flex;gap:24px;align-items:center;background:var(--plate);padding:24px;border-radius:22px;margin-bottom:20px}
.switch{position:relative;min-width:108px;width:108px;height:192px;border-radius:14px;border:1px solid #c7c8cd;background:linear-gradient(110deg,#e9e9ed,#fff);box-shadow:0 9px 18px #15233b18,inset 0 2px white}
.paddle{position:absolute;inset:20px 25px 18px 12px;border:1px solid #bbc1cb;border-radius:7px;background:linear-gradient(#fff,#e6e8ea 49%,#d6d8df 51%,#fff);box-shadow:0 3px 4px #13243a38}
.strip{display:flex;flex-direction:column-reverse;position:absolute;right:9px;bottom:18px;top:20px;background:#253142;gap:2px;border-radius:5px;padding:2px}
.strip i{width:8px;flex:1;border-radius:2px;background:#657081}
.dots{display:flex;gap:5px;flex-wrap:wrap;margin:7px 0 14px}.dots button{flex:1;padding:4px;min-width:44px}
.tools{position:fixed;z-index:5;bottom:calc(18px + env(safe-area-inset-bottom));right:18px;display:flex;gap:8px}
.tools button{box-shadow:0 5px 16px #14202d26}
#message{position:fixed;bottom:85px;right:16px;z-index:6;max-width:min(480px,90vw);max-height:40vh;overflow:auto;border-radius:14px;background:var(--ink);color:var(--page);padding:14px;white-space:pre-line}
#message:empty{display:none}
a{color:var(--blue)}hr{border:0;border-top:1px solid var(--line);margin:16px 0}
@media(max-width:600px){.top{padding:10px 14px;gap:8px}.top label:last-child{flex-basis:100%}.logo{font-size:17px}.logo i{display:none}main{padding:18px 14px 128px}.hero{padding:16px;gap:16px}.card,details{padding:14px}h1{font-size:25px}h2{font-size:19px}.grid{gap:6px}.top label{min-width:100px}.row{gap:8px}.card .card{padding:10px}}
`;
const switchArt = `<div class="switch" role="img" aria-label="Seven segment switch preview"><div class="paddle"></div><div class="strip">${all.map(() => "<i></i>").join("")}</div></div>`;
const blank = () => ({
  effect: "solid",
  color: "#ff5a17",
  level: 70,
  seconds: 5,
  speed: 1,
});
const deviceConfig = (model) => ({
  model,
  buttons: [],
  rules: [],
  groups: {},
  reserved: [],
  global: false,
});
class FoxPanel extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.page = 0;
    this.bulk = [];
    this.choice = "KITT Scanner";
    this.before = (e) => {
      if (this.dirty) {
        e.preventDefault();
        e.returnValue = true;
      }
    };
  }
  set hass(v) {
    this.h = v;
    if (!this.started && this.isConnected) this.init();
    if (this.cfg && this.dark !== v.themes?.darkMode) this.theme();
  }
  connectedCallback() {
    if (this.h && !this.started) this.init();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    clearInterval(this.refresh);
    window.removeEventListener("beforeunload", this.before);
    this.started = false;
  }
  async init() {
    this.started = true;
    window.addEventListener("beforeunload", this.before);
    try {
      await this.load();
      this.timer = setInterval(() => this.animate(), 110);
      this.refresh = setInterval(() => {
        if (
          !this.dirty &&
          !this.busy &&
          !this.root.activeElement &&
          [0, 6, 7, 9].includes(this.page)
        )
          this.load().catch(() => {});
      }, 30000);
    } catch (e) {
      this.root.innerHTML = "<p>" + esc(e.message) + "</p>";
    }
  }
  api(op, p = {}) {
    return this.h.callWS({
      type: "flicker_fox/manage",
      payload: { op, revision: this.data?.revision, key: this.key, ...p },
    });
  }
  async load() {
    const data = await this.api("get");
    if (this.dirty && this.data) return;
    this.bulk = this.bulk.filter((k) => data.devices[k]);
    this.data = data;
    this.cfg = copy(data.config);
    if (!data.devices[this.key]) this.key = Object.keys(data.devices)[0];
    if (!this.bulk.length && this.key) this.bulk = [this.key];
    this.draw();
  }
  theme() {
    this.dark = this.h.themes?.darkMode;
    const t = themeTokens(this.cfg.theme, this.h);
    for (const [k, v] of Object.entries(t.vars))
      if (this.style.getPropertyValue(k) !== v) this.style.setProperty(k, v);
    this.style.colorScheme = t.mode;
  }
  say(s) {
    this.root.querySelector("#message").textContent = s;
    clearTimeout(this.hide);
    this.hide = setTimeout(() => {
      const m = this.root.querySelector("#message");
      if (m) m.textContent = "";
    }, 8500);
  }
  mark() {
    this.dirty = true;
    this.root.querySelector("#save").textContent = "Save changes •";
    this.cache();
  }
  cache() {
    if (this.dirty)
      this.h.connection.flickerFoxDraft = {
        cfg: copy(this.cfg),
        revision: this.data.revision,
      };
  }
  shortcut() {
    return Object.values(this.cfg.switches).some((s) =>
      s.buttons.some(
        (b) => b.enabled && b.actions.some((a) => a.kind === "vacation"),
      ),
    );
  }
  async save() {
    if (
      this.shortcut() &&
      !confirm(
        "Enable the configured Vacation Mode shortcut? It can change local protection and power behavior.",
      )
    )
      return;
    const v = await this.api("save", { config: this.cfg, confirmed: true });
    this.dirty = false;
    delete this.h.connection.flickerFoxDraft;
    this.data.revision = v.revision;
    await this.load();
    this.say("Saved · rules active");
  }
  bind(fn) {
    return this.handlers.push(fn) - 1;
  }
  btn(text, fn, cls = "") {
    return `<button type="button" class="${cls}" data-click="${this.bind(fn)}">${esc(text)}</button>`;
  }
  edit(text, fn, cls = "") {
    return this.btn(
      text,
      () => {
        fn();
        this.mark();
        this.draw();
      },
      cls,
    );
  }
  input(o, k, label, opts = null, kind = "text", extra = {}) {
    const id = this.bind((el) => {
      let v =
        kind === "checkbox"
          ? el.checked
          : kind === "number"
            ? el.value === ""
              ? null
              : Number(el.value)
            : el.value;
      if (extra.numeric) v = Number(v);
      if (extra.on) return extra.on(v);
      if (v === null || (v === "" && extra.optional)) delete o[k];
      else o[k] = v;
      this.mark();
      if (opts || kind === "checkbox" || extra.redraw) this.draw();
    });
    const value = o[k] ?? extra.default ?? "";
    const attr = `data-change="${id}" aria-label="${esc(label || extra.aria)}"`;
    if (kind === "checkbox")
      return `<label class="check"><input type="checkbox" ${attr} ${value ? "checked" : ""}>${esc(label)}</label>`;
    let choices = Array.isArray(opts)
      ? opts.map((x) => [x, title(x)])
      : Object.entries(opts || {});
    if (
      opts &&
      value !== "" &&
      !choices.some(([v]) => String(v) === String(value))
    )
      choices.unshift([value, "Missing · " + value]);
    return `<label>${esc(label)}${opts ? `<select ${attr}>${choices.map(([v, n]) => `<option value="${esc(v)}" ${String(v) === String(value) ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>` : `<input ${attr} type="${kind}" value="${esc(value)}" ${kind === "number" ? `step="any" min="${extra.min ?? 0}" max="${extra.max ?? 482400}"` : ""}>`}</label>`;
  }
  num(o, k, t, min = 0, max = 100, d) {
    return this.input(o, k, t, null, "number", { min, max, default: d });
  }
  check(o, k, t) {
    return this.input(o, k, t, null, "checkbox");
  }
  color(o, k, t = "Color") {
    return this.input(o, k, t, null, "color", { default: "#ffffff" });
  }
  section(id, t, sub, body, open = false) {
    const key = "ff." + (this.key || "all") + "." + this.page + "." + id;
    return `<details data-key="${esc(key)}" ${(localStorage.getItem(key) ?? String(open)) === "true" ? "open" : ""}><summary>${esc(t)}<small>${esc(sub)}</small></summary>${body}</details>`;
  }
  refs(dom = "", multi = false) {
    const useful = multi
      ? new Set(
          Object.values(this.data.resources)
            .filter((x) => x.domain === dom)
            .flatMap((x) => x.included || []),
        )
      : new Set();
    const r = Object.entries(this.data.resources)
      .filter(([k, v]) =>
        dom
          ? dom.split(" ").includes(v.domain) || (multi && useful.has(k))
          : k.startsWith("e:"),
      )
      .sort((a, b) => a[1].name.localeCompare(b[1].name));
    return Object.fromEntries([
      ["", "Choose…"],
      ...r.map(([k, v]) => [k, v.name + " · " + (v.entity || v.domain)]),
    ]);
  }
  targets(a, domain = "light", group = true) {
    const options = this.refs(domain, group),
      list = a.targets || [];
    return (
      list
        .map(
          (v, i) =>
            `<div class="row">${this.input(list, i, "Target " + (i + 1), options)}${this.edit("Remove", () => list.splice(i, 1))}</div>`,
        )
        .join("") +
      this.edit("+ Target", () => {
        (a.targets ??= []).push("");
      })
    );
  }
  dots(arr) {
    return (
      '<div class="dots">' +
      all
        .map((i) =>
          this.edit(
            i,
            () => {
              if (arr.includes(i)) arr.splice(arr.indexOf(i), 1);
              else arr.push(i);
              arr.sort((a, b) => a - b);
            },
            arr.includes(i) ? "on" : "",
          ),
        )
        .join("") +
      "</div>"
    );
  }
  group(o) {
    return this.input(
      o,
      "group",
      "Segment group",
      Object.fromEntries([
        ["", "Custom / whole bar"],
        ...Object.keys(this.s.groups).map((n) => [n, n]),
      ]),
    );
  }
  conditions(b) {
    return this.section(
      "conditions" + this.ci++,
      "Conditions",
      (b.conditions || []).length + " required · all must match",
      (b.conditions || [])
        .map(
          (c, i) =>
            `<div class="grid">${this.input(c, "source", "Entity or zone", this.refs())}${this.input(c, "op", "Comparison", ["is", "is not", "above", "below"])}${this.input(c, "state", "State or count")}${this.edit("Remove", () => b.conditions.splice(i, 1))}</div>`,
        )
        .join("") +
        this.edit("+ Condition", () => {
          (b.conditions ??= []).push({ source: "", op: "is", state: "on" });
        }),
    );
  }
  gesture(b) {
    return `<div class="grid">${this.input(b, "button", "Physical button", { up: "Upper paddle", down: "Lower paddle", config: "Favorites / config" })}${this.input(b, "gesture", "Gesture", ["single", "double", "triple", "quadruple", "quintuple", "held", "release"])}</div>${b.button === "config" && b.gesture === "double" ? '<p class="warn">Firmware may clear notifications on double tap.</p>' : ""}`;
  }
  get library() {
    return { ...this.data.builtins, ...this.cfg.animations };
  }
  action(a, i, list) {
    const kinds = {
      on: "Turn on",
      off: "Turn off",
      toggle: "Toggle",
      apply: "Apply settings every time",
      step: "Brightness step",
      hold: "Dim until release",
      scene: "Activate scene",
      script: "Run script",
      automation: "Trigger automation",
      play: "Play animation",
      stop: "Stop animations",
      press: "Press HA button",
      vacation: "Vacation shortcut",
    };
    const k = a.kind,
      light = ["on", "off", "toggle", "apply", "step", "hold"].includes(k);
    let body = this.input(a, "kind", "Action " + (i + 1), kinds, "text", {
      on: (v) => {
        list[i] = {
          kind: v,
          ...(v === "play" ? { animation: this.choice } : {}),
        };
        this.mark();
        this.draw();
      },
    });
    if (light || ["scene", "script", "automation", "press"].includes(k))
      body += this.targets(
        a,
        light ? "light" : k === "press" ? "button" : k,
        light,
      );
    if (["toggle", "on"].includes(k))
      body += this.check(
        a,
        "fixed",
        "Apply specified settings on every turn-on",
      );
    if (k === "apply" || a.fixed) {
      const attrs = (a.targets || []).map(
        (id) =>
          this.h.states[this.data.resources[id]?.entity]?.attributes || {},
      );
      const effects = [...new Set(attrs.flatMap((v) => v.effect_list || []))];
      body += `<p>Blank fields retain the light’s settings. Unsupported options are skipped. ${esc(attrs.flatMap((v) => v.supported_color_modes || []).join(", "))}</p><div class="grid">${this.num(a, "brightness", "Brightness %", 1)}${this.num(a, "kelvin", "White · Kelvin", 1000, 12000)}${this.color(a, "color", "Color · Kelvin takes priority")}${this.num(a, "transition", "Fade · seconds", 0, 600)}${effects.length ? this.input(a, "effect", "Effect", ["", ...effects]) : this.input(a, "effect", "Effect if supported")}</div>${this.edit("Clear color", () => delete a.color)}`;
    }
    if (["step", "hold"].includes(k))
      body += `<div class="grid">${this.num(a, "step", "Step % · negative to dim", -100, 100, 5)}${k === "hold" ? this.num(a, "interval", "Step interval · s", 0.3, 3, 0.6) : ""}${this.num(a, "timeout", "Feedback · seconds", 1, 60, 3)}${this.input(a, "aggregate", "Group brightness", ["mean", "min", "max", "first"])}</div><p>Release stops dimming. Safety cutoff after 12 seconds.</p>`;
    if (k === "play")
      body +=
        this.input(
          a,
          "animation",
          "Saved animation",
          Object.keys(this.library),
        ) + this.num(a, "priority", "Priority", 0, 100, 60);
    if (["play", "stop"].includes(k)) body += this.group(a);
    if (k === "vacation")
      body +=
        '<p class="warn">Use a dedicated triple, quadruple or quintuple tap. This toggles Vacation Mode and may change local protection and Smart Bulb Mode. Use only with a verified wired load.</p>';
    return `<div class="card">${body}<hr>${this.edit("Remove action", () => list.splice(i, 1), "danger")}</div>`;
  }
  buttons() {
    const list = this.s.buttons;
    return (
      `<p>Choose a gesture, add conditions, then arrange actions in execution order. Avoid firmware setup chords and long configuration holds.</p>` +
      list
        .map((b, i) =>
          this.section(
            "button" + i,
            b.name,
            b.button +
              " · " +
              b.gesture +
              " · " +
              b.actions.length +
              (b.actions.length === 1 ? " action" : " actions") +
              (b.enabled ? "" : " · paused"),
            this.input(b, "name", "Rule name") +
              this.check(b, "enabled", "Enabled") +
              this.gesture(b) +
              this.conditions(b) +
              b.actions.map((a, j) => this.action(a, j, b.actions)).join("") +
              `<div class="row">${this.edit("+ Action", () => b.actions.push({ kind: "on", targets: [""] }))}${this.btn(
                "Test saved rule",
                async () => {
                  if (this.dirty) throw Error("Save changes first");
                  if (confirm("Run the actions now?")) {
                    await this.api("test", { index: i });
                    this.say("Test started · see Diagnostics");
                  }
                },
              )}${this.edit("Delete", () => list.splice(i, 1), "danger")}</div>`,
            true,
          ),
        )
        .join("") +
      this.edit(
        "+ Button rule",
        () =>
          list.push({
            name: "Button " + (list.length + 1),
            button: "up",
            gesture: "single",
            enabled: true,
            actions: [{ kind: "on", targets: [""] }],
          }),
        "primary",
      )
    );
  }

  led() {
    let s = this.s;
    s.echo ??= { targets: [] };
    return (
      `<div class="hero">${switchArt}<div><h2>Seven segments</h2><p>LED 1 is at the bottom. Reserved segments stay available to household status and alerts at priority 90 or higher.</p>${this.btn("Create notification", () => this.go(4), "primary")}</div></div>` +
      this.section(
        "reserve",
        "Reserved LEDs",
        s.reserved.join(", ") || "None",
        this.dots(s.reserved) +
          this.check(s, "global", "Receive broadcasts from other switches"),
        true,
      ) +
      this.section(
        "echo",
        "Color Echo sources",
        "Default lights for the built-in animation",
        "<p>Choose one light or distribute a group across the bar. Saved copies can have independent sources.</p>" +
          this.targets(s.echo),
        true,
      ) +
      this.section(
        "groups",
        "LED groups",
        Object.keys(s.groups).length + " saved",
        Object.entries(s.groups)
          .map(
            ([n, v]) =>
              `<h3>${esc(n)}</h3>${this.dots(v)}${this.edit("Delete group", () => delete s.groups[n], "danger")}<hr>`,
          )
          .join("") +
          this.edit("+ LED group", () => {
            let n = this.name("Group", s.groups);
            if (n) s.groups[n] = [1];
          }),
        true,
      )
    );
  }
  name(t, list) {
    let n = prompt(t + " name")?.trim();
    if (!n) return;
    if (n in list || n === "__proto__" || n.length > 100)
      throw Error("Choose a unique name");
    return n;
  }
  settings(a, studio = false, one = false) {
    let effects = [
      ...(one ? this.data.pixel : this.data.bar),
      "echo",
      "sequence",
      "scanner",
      "wiggle",
      "colors",
    ];
    let out = `<div class="grid">${this.input(
      a,
      "effect",
      "Effect",
      effects,
      "text",
      {
        on: (v) => {
          a.effect = v;
          if (v === "sequence")
            a.frames ??= [{ leds: [1], color: a.color, level: 100 }];
          this.mark();
          this.draw();
        },
      },
    )}${this.color(a, "color")}${this.num(a, "level", "Intensity %")}${studio === null ? "" : this.num(a, "seconds", "Seconds · 0 stays on", 0, 482400)}${["sequence", "scanner", "wiggle", "colors", "echo"].includes(a.effect) ? this.num(a, "speed", "Speed ×", 0.25, 4, 1) : ""}</div>`;
    if (a.effect === "echo") {
      out += this.input(a, "mode", "Color Echo", {
        spread: "Distribute across bar",
        first: "One designated light",
        blend: "Blend group",
        repeat: "Repeat bulbs",
        rotate: "Rotate bulbs",
        manual: "Manual · bottom to top",
        scene: "Scene palette",
      });
      if (a.mode === "scene") {
        out +=
          (a.palette || [])
            .map(
              (c, i) =>
                this.color(a.palette, i, "Swatch " + (i + 1)) +
                this.edit("Remove", () => a.palette.splice(i, 1)),
            )
            .join("") +
          this.edit("+ Swatch", () => {
            (a.palette ??= []).push("#ee9911");
          });
      } else out += this.targets(a, "light", a.mode !== "manual");
      out +=
        "<p>For a continuous mirror use a status rule while the source is on. For a temporary preview use a state change to on.</p>";
    }
    if (a.effect === "sequence")
      out +=
        a.frames
          .map(
            (f, i) =>
              `<div class="card"><h3>Frame ${i + 1}</h3>${this.dots(f.leds)}<div class="grid">${this.color(f, "color")}${this.num(f, "level", "Frame intensity %")}</div>${this.edit("Remove frame", () => a.frames.splice(i, 1))}</div>`,
          )
          .join("") +
        this.edit("+ Frame", () =>
          a.frames.push({ leds: [1], level: 100, color: a.color }),
        );
    return out;
  }
  rules() {
    const list = this.s.rules;
    return (
      "<p>Higher priority wins. A status follows live state until it changes. Other triggers use the selected duration.</p>" +
      list
        .map((r, i) => {
          let leds = r.group ? this.s.groups[r.group] || [] : r.leds;
          let content =
            this.input(r, "name", "Rule name") +
            this.check(r, "enabled", "Enabled") +
            this.group(r) +
            (r.group ? "" : this.dots(r.leds));
          content += this.input(r, "trigger", "When", {
            status: "While state matches",
            change: "State changes to",
            event: "Home Assistant event",
            enter: "Zone occupancy increases",
            leave: "Zone occupancy decreases",
            button: "Switch gesture",
          });
          content +=
            r.trigger === "event"
              ? this.input(r, "event", "Event type")
              : r.trigger === "button"
                ? this.gesture(r)
                : this.input(
                    r,
                    "source",
                    "Source",
                    this.refs(
                      ["enter", "leave"].includes(r.trigger) ? "zone" : "",
                    ),
                  ) +
                  (["status", "change"].includes(r.trigger)
                    ? this.input(r, "state", "State · e.g. on, locked, home")
                    : "");
          content +=
            this.conditions(r) +
            this.input(
              r,
              "animation",
              "Response",
              Object.fromEntries([
                ["", "Configure effect"],
                ...Object.keys(this.library).map((n) => [n, n]),
              ]),
            );
          if (!r.animation)
            content += this.settings(
              r.response,
              r.trigger === "status" ? null : false,
              leds.length < 7,
            );
          content +=
            this.num(r, "priority", "Priority · 0 to 100") +
            (r.trigger === "status"
              ? ""
              : this.check(r, "broadcast", "Also send to opted-in switches"));
          return this.section(
            "rule" + i,
            r.name,
            (r.enabled ? "Active" : "Paused") +
              " · " +
              r.trigger +
              " · LEDs " +
              leds.join(", "),
            content +
              `<div class="row">${this.test(r.animation ? this.library[r.animation] : r.response, leds)}${this.edit("Delete rule", () => list.splice(i, 1), "danger")}</div>`,
            true,
          );
        })
        .join("") +
      this.edit(
        "+ Notification",
        () =>
          list.push({
            name: "Notification " + (list.length + 1),
            enabled: true,
            leds: [...all],
            source: "",
            trigger: "status",
            state: "on",
            button: "up",
            gesture: "single",
            response: blank(),
            priority: 40,
          }),
        "primary",
      )
    );
  }
  test(a, leds = all) {
    return this.btn("Test on switch", async () => {
      if (
        confirm("Show this effect on " + this.d.name + " for up to 15 seconds?")
      ) {
        await this.api("preview", { animation: a, leds });
        this.say("Preview requested · check the physical switch");
      }
    });
  }
  studio() {
    const library = this.library;
    if (!library[this.choice]) this.choice = "KITT Scanner";
    const a = library[this.choice],
      builtin = this.choice in this.data.builtins;
    this.preview = a;
    return `<div class="hero">${switchArt}<div><h2>${esc(this.choice)}</h2><p>${builtin ? "Built-in · save a copy to customize" : "Custom animation"}</p><div class="row">${this.d ? this.test(a) : ""}${this.d ? this.btn("Stop overlays", () => this.api("stop")) : ""}</div></div></div>
 <div class="card">${this.input(
   this,
   "choice",
   "Animation",
   Object.keys(library),
   "text",
   {
     on: (v) => {
       this.choice = v;
       this.draw();
     },
   },
 )}
 <div class="row">${this.edit("Save a copy", () => {
   let n = this.name("Animation", library);
   if (n) {
     this.cfg.animations[n] = copy(a);
     this.choice = n;
   }
 })}${this.edit(
   "+ Sequence",
   () => {
     let n = this.name("Animation", library);
     if (n) {
       this.cfg.animations[n] = {
         ...blank(),
         effect: "sequence",
         frames: [{ leds: [1], color: "#ff2200", level: 100 }],
       };
       this.choice = n;
     }
   },
   "primary",
 )}</div></div>
 ${builtin ? "<p>Copy to change speed, intensity, duration or colors. Choose default Color Echo lights in LED Manager.</p>" : this.section("studio", "Edit animation", "Reusable across compatible switches", this.settings(a, true) + this.edit("Delete preset", () => delete this.cfg.animations[this.choice], "danger"), true)}
 <p>Preview is illustrative. Native effects run at firmware speed. Complex sequences use a slower approximation on the physical bar and may skip frames.</p>`;
  }
  animate() {
    const a = this.preview || blank(),
      t = (performance.now() / 1000) * (a.speed || 1),
      step = Math.floor(t * 2);
    this.root.querySelectorAll(".strip i").forEach((el, i) => {
      let c = a.color,
        l = a.level / 100;
      const pos = (k) => 6 - Math.abs(6 - ((k + 12) % 12));
      switch (a.effect) {
        case "off":
          l = 0;
          break;
        case "scanner":
          l *=
            i === pos(step)
              ? 1
              : i === pos(step - 1)
                ? 0.38
                : i === pos(step - 2)
                  ? 0.14
                  : 0;
          break;
        case "wiggle":
          l *= (step + i) % 2 ? 1 : 0.12;
          break;
        case "sequence": {
          let f = a.frames[step % a.frames.length];
          if (!f) return;
          c = f.color;
          l *= f.leds.includes(i) ? f.level / 100 : 0;
          break;
        }
        case "echo":
        case "aurora":
        case "colors":
          c =
            a.palette?.[i % a.palette.length] ||
            "hsl(" + ((t * 50 + 45 * i) % 360) + " 95% 55%)";
          break;
        case "solid":
          break;
        default:
          l *= a.effect.includes("rising")
            ? i <= step % 8
            : a.effect.includes("falling")
              ? i >= step % 8
              : a.effect.endsWith("blink")
                ? Math.floor(t * (a.effect.startsWith("fast") ? 4 : 2)) % 2
                : 0.55 + 0.45 * Math.sin(t * 5 - i * 0.2);
      }
      el.style.background = c;
      el.style.opacity = Math.max(0.05, l);
      el.style.boxShadow = "0 0 7px " + c;
    });
  }
  hardware() {
    const items = Object.entries(this.d.hw),
      groups = {
        "Operation & protection": [],
        "Paddle response": [],
        "LED defaults": [],
        "Power & reporting": [],
        "Sensors & firmware": [],
        "Additional settings": [],
      };
    for (const [k, it] of items) {
      const category = !it.writable
        ? "Sensors & firmware"
        : /led|strip/.test(k)
          ? "LED defaults"
          : /output|smartbulb|protection|switchtype|invert/.test(k)
            ? "Operation & protection"
            : /tap|delay|button|aux/.test(k)
              ? "Paddle response"
              : /power|energy|restore|watt|report/.test(k)
                ? "Power & reporting"
                : "Additional settings";
      const t = it.title.replace(/([a-z])([A-Z])/g, "$1 $2"),
        v = it.value;
      let body = `<strong>${esc(t)}</strong><p>${esc(v)} ${esc(it.unit_of_measurement)} ${esc(it.latest_version)}</p>`;
      if (it.writable && !["unavailable", "unknown"].includes(v)) {
        const a = { v };
        let choices =
          it.options || (it.domain === "switch" ? ["off", "on"] : null);
        let description = /smartbulb/.test(k)
          ? "Keeps power available to smart bulbs."
          : /protection/.test(k)
            ? "Restricts local or remote control."
            : /outputmode|switchtype/.test(k)
              ? "Must match the load and wiring."
              : /buttondelay/.test(k)
                ? "Time allowed for additional taps."
                : /intensity/.test(k) && it.max === 101
                  ? "0–100% · 101 inherits the bar."
                  : /color/.test(k) && it.max === 255
                    ? "Hue 0–254 · 255 inherits on individual LEDs or selects white on the bar."
                    : /power|report/.test(k)
                      ? "Review units before changing reports or restoration."
                      : "";
        if (
          it.domain === "number" &&
          /led/.test(k) &&
          /color/.test(k) &&
          it.max === 255
        ) {
          const control = this.bind((el) => {
            a.v = Math.round((Number(el.value) * 254) / 359);
            el.nextElementSibling.textContent = el.value + "°";
          });
          body +=
            '<label>Hue<input data-change="' +
            control +
            '" type="range" min="0" max="359" style="accent-color:var(--blue);background:linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)" value="' +
            Math.round((Math.min(254, Number(v)) * 359) / 254) +
            '"><span></span></label>';
          body += this.btn(
            /led[1-7]/.test(k) ? "Inherit bar color" : "White",
            () =>
              this.physical(
                "hardware",
                [this.key],
                { changes: { [k]: 255 } },
                t + " → default or white",
              ),
          );
        }
        if (it.domain === "number" && /intensity/.test(k) && it.max === 101)
          body += this.btn("Inherit bar intensity", () =>
            this.physical(
              "hardware",
              [this.key],
              { changes: { [k]: 101 } },
              t + " → inherit",
            ),
          );
        body +=
          `<small>${description}</small>` +
          this.input(
            a,
            "v",
            choices ? "Change to" : it.min + " – " + it.max,
            choices,
            choices ? "text" : "number",
            { min: it.min, max: it.max, on: (value) => (a.v = value) },
          ) +
          this.btn("Apply", () =>
            this.physical(
              "hardware",
              [this.key],
              { changes: { [k]: a.v } },
              t + " → " + a.v,
            ),
          );
      }
      groups[category].push('<div class="card">' + body + "</div>");
    }
    return (
      `<p>${esc(this.d.model)} · Firmware ${esc(this.d.firmware)}. Only writable configuration entities are editable. Confirm the load and wiring before changing output settings.</p>` +
      Object.entries(groups)
        .map(([n, v]) =>
          this.section(
            n,
            n,
            v.length
              ? v.length + " parameters"
              : "Unavailable through this adapter",
            '<div class="grid">' + v.join("") + "</div>",
            n === "Operation & protection",
          ),
        )
        .join("")
    );
  }
  async physical(op, keys, options, title) {
    if (this.dirty) throw Error("Save changes first");
    if (!keys.length) throw Error("Select a device");
    if (
      !confirm(
        title +
          " · " +
          keys.map((k) => this.data.devices[k].name).join(", ") +
          ". This may affect power or physical operation. Proceed?",
      )
    )
      return;
    const result = await this.api(op, { keys, confirmed: true, ...options });
    await this.load();
    this.say(
      Object.entries(result)
        .map(
          ([k, errors]) =>
            this.data.devices[k].name +
            " · " +
            (errors.join(", ") || "Verified"),
        )
        .join("\n"),
    );
  }
  selectMany() {
    return Object.entries(this.data.devices)
      .map(([k, d]) =>
        this.input(
          { checked: this.bulk.includes(k) },
          "checked",
          d.name + " · " + d.model,
          null,
          "checkbox",
          {
            on: (v) => {
              this.bulk = this.bulk.filter((x) => x !== k);
              if (v) this.bulk.push(k);
              this.draw();
            },
          },
        ),
      )
      .join("");
  }
  vacation() {
    return (
      `<div class="card"><h2>Conventional switching</h2><p>Only for compatible wired loads. This disables Smart Bulb Mode and local protection, saves their prior values and pauses Flicker Fox rules. Other automations remain active. Check bulb power-on behavior first.</p>${this.selectMany()}<div class="row">${this.btn("Enable", () => this.physical("vacation", this.bulk, { enable: true }, "Enable conventional switching"), "primary")}${this.btn("Restore", () => this.physical("vacation", this.bulk, {}, "Restore previous values"))}${this.btn("Keep current", () => this.physical("keep", this.bulk, {}, "Forget saved values and resume rules"))}</div></div>` +
      Object.entries(this.data.vacation)
        .map(
          ([k, v]) =>
            `<div class="card"><h3>${esc(this.data.devices[k]?.name || "Missing device")} · suspended</h3>${Object.entries(
              v,
            )
              .map(
                ([n, [old, expected]]) =>
                  `<p>${esc(n)} · saved ${esc(old)} · expected ${esc(expected)} · actual ${esc(this.data.devices[k]?.hw[n]?.value)}</p>`,
              )
              .join("")}</div>`,
        )
        .join("")
    );
  }

  snapshot(key) {
    const d = this.data.devices[key],
      s = copy(this.cfg.switches[key] || deviceConfig(d.model));
    s.hardware = Object.fromEntries(
      Object.entries(d.hw)
        .filter(
          ([k, v]) =>
            v.writable && !["unknown", "unavailable"].includes(v.value),
        )
        .map(([k, v]) => [k, v.value]),
    );
    return s;
  }
  references(obj) {
    const found = new Set();
    const walk = (v) => {
      if (typeof v === "string" && /^(e|label|device|area|floor):/.test(v))
        found.add(v);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(obj);
    return [...found];
  }
  remap(obj) {
    const walk = (v) =>
      typeof v === "string"
        ? this.mapping[v] || v
        : Array.isArray(v)
          ? v.map(walk)
          : v && typeof v === "object"
            ? Object.fromEntries(
                Object.entries(v).map(([k, x]) => [k, walk(x)]),
              )
            : v;
    return walk(obj);
  }
  mappingUI(obj, old = {}) {
    this.mapping ??= {};
    const refs = this.references(obj);
    return (
      refs
        .map((k) => {
          const r = this.data.resources[k],
            domain = old[k]?.domain || r?.domain;
          return this.input(
            this.mapping,
            k,
            (old[k]?.name || r?.name || k) + (r ? "" : " · missing"),
            this.refs(domain),
            "text",
            { default: r ? k : "", on: (v) => (this.mapping[k] = v) },
          );
        })
        .join("") || "<p>No external references.</p>"
    );
  }
  profiles() {
    const profiles = this.cfg.profiles,
      options = Object.fromEntries([
        ...Object.keys(profiles).map((n) => ["p" + n, n]),
        ...Object.entries(this.data.devices).map(([k, d]) => [
          "d" + k,
          "Copy · " + d.name,
        ]),
      ]);
    if (!(this.source in options)) this.source = "d" + this.key;
    const s = this.source.startsWith("p")
      ? profiles[this.source.slice(1)]
      : this.snapshot(this.source.slice(1));
    const compatible = this.bulk.filter(
      (k) => this.data.devices[k]?.model === s.model,
    );
    return (
      `<div class="card">${this.edit(
        "Save current switch as preset",
        () => {
          let n = this.name("Profile", profiles);
          if (n) {
            profiles[n] = this.snapshot(this.key);
            this.source = "p" + n;
          }
        },
        "primary",
      )}<hr>${this.input(this, "source", "Source", options, "text", {
        on: (v) => {
          this.source = v;
          this.mapping = {};
          this.draw();
        },
      })}
 <p>${esc(s.model)} · ${s.buttons.length} gestures · ${s.rules.length} notifications · ${Object.keys(s.hardware || {}).length} hardware values</p>${this.selectMany()}<p>${compatible.length} compatible · ${this.bulk.length - compatible.length} excluded</p>${this.mappingUI(s)}
 <div class="row">${this.edit("Stage compatible copies", () => {
   if (!compatible.length) throw Error("Choose compatible devices");
   for (const k of compatible) this.cfg.switches[k] = this.remap(s);
 })}
 ${this.source.startsWith("p") ? this.edit("Delete preset", () => delete profiles[this.source.slice(1)], "danger") : ""}</div></div>` +
      this.hardwarePreview(s, compatible)
    );
  }
  hardwarePreview(s, keys) {
    if (!s?.hardware || !keys.length) return "";
    const diffs = keys.map((k) => [
      k,
      Object.fromEntries(
        Object.entries(s.hardware).filter(
          ([n, v]) =>
            this.data.devices[k]?.hw[n]?.writable &&
            this.data.devices[k].hw[n].value !== v,
        ),
      ),
    ]);
    return this.section(
      "hardware",
      "Review hardware separately",
      "Only changed, writable values are offered.",
      diffs
        .map(
          ([k, changes]) =>
            `<h3>${esc(this.data.devices[k].name)}</h3>${
              Object.entries(changes)
                .map(
                  ([n, v]) =>
                    `<p>${esc(n)} · ${esc(this.data.devices[k].hw[n].value)} → ${esc(v)}</p>`,
                )
                .join("") || "<p>Already matches</p>"
            }${Object.keys(changes).length ? this.btn("Apply hardware changes", () => this.physical("hardware", [k], { changes }, "Apply listed hardware settings")) : ""}`,
        )
        .join(""),
    );
  }
  download(single) {
    const data = copy(this.cfg);
    if (single) {
      data.switches = { [this.key]: this.snapshot(this.key) };
      data.profiles = {};
    } else
      for (const k of Object.keys(this.data.devices))
        data.switches[k] = this.snapshot(k);
    const resources = Object.fromEntries(
      this.references(data).map((k) => [
        k,
        {
          name: this.data.resources[k]?.name,
          domain: this.data.resources[k]?.domain,
        },
      ]),
    );
    const url = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            {
              format: "flicker-fox",
              schema: 1,
              version: "0.1.0",
              data,
              resources,
            },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
    );
    let link = document.createElement("a");
    link.href = url;
    link.download = "flicker-fox-" + (single ? "switch" : "backup") + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }
  backup() {
    let body = `<div class="card"><h2>Portable backup</h2><p>Includes rules, animations, preferences and writable hardware snapshots. Keep downloads private. Vacation recovery stays on this server.</p><div class="row">${this.btn("Export all", () => this.download(false), "primary")}${this.d ? this.btn("Export switch", () => this.download(true)) : ""}</div><hr><label>Import JSON<input type="file" accept=".json" data-change="${this.bind(
      async (el) => {
        let file = el.files[0];
        if (!file || file.size > 2000000)
          throw Error("Choose a valid backup under 2 MB");
        const obj = JSON.parse(await file.text());
        if (obj.format !== "flicker-fox" || obj.schema !== 1)
          throw Error("Unsupported backup version");
        await this.api("validate", { config: obj.data });
        this.file = obj;
        this.mapping = {};
        this.to = {};
        this.parts = {
          buttons: true,
          rules: true,
          groups: true,
          reserved: true,
          global: true,
          hardware: true,
          echo: true,
          animations: true,
          profiles: true,
          settings: true,
          theme: true,
        };
        this.draw();
      },
    )}"></label></div>`;
    if (this.file) {
      const { data, resources } = this.file;
      body +=
        '<div class="card"><h2>Review restore</h2>' +
        Object.entries(data.switches)
          .map(([k, s]) =>
            this.input(
              this.to,
              k,
              s.model +
                " · " +
                s.buttons.length +
                " gestures · " +
                s.rules.length +
                " notifications",
              Object.fromEntries([
                ["", "Skip"],
                ...Object.entries(this.data.devices)
                  .filter(([id, d]) => d.model === s.model)
                  .map(([id, d]) => [id, d.name]),
              ]),
              "text",
              {
                default: this.data.devices[k] ? k : "",
                on: (v) => (this.to[k] = v),
              },
            ),
          )
          .join("") +
        this.mappingUI(data, resources) +
        '<div class="grid">' +
        Object.keys(this.parts)
          .map((k) =>
            this.input(this.parts, k, title(k), null, "checkbox", {
              on: (v) => (this.parts[k] = v),
            }),
          )
          .join("") +
        "</div>" +
        this.edit(
          "Stage restore",
          () => {
            const src = this.remap(data);
            for (const k of ["settings", "theme", "profiles", "animations"])
              if (this.parts[k]) this.cfg[k] = src[k];
            for (const [k, v] of Object.entries(src.switches)) {
              const to = this.to[k] ?? (this.data.devices[k] ? k : "");
              if (!to) continue;
              const target = (this.cfg.switches[to] ??= deviceConfig(v.model));
              for (const f of [
                "buttons",
                "rules",
                "reserved",
                "groups",
                "global",
                "hardware",
                "echo",
              ])
                if (this.parts[f] && f in v) target[f] = v[f];
            }
            delete this.file;
          },
          "primary",
        ) +
        "</div>";
    }
    body += this.hardwarePreview(this.s, [this.key].filter(Boolean));
    return (
      body +
      this.section(
        "rollback",
        "Automatic backups",
        this.data.backups + " previous configurations",
        Array.from({ length: this.data.backups }, (_, i) =>
          this.btn("Restore " + (i + 1) + " save(s) ago", async () => {
            if (
              confirm("Restore this configuration and discard pending changes?")
            ) {
              await this.api("rollback", {
                index: i,
                confirmed: confirm(
                  "Allow restoration of any previously authorized electrical shortcuts?",
                ),
              });
              this.dirty = false;
              delete this.h.connection.flickerFoxDraft;
              await this.load();
              this.say("Restored");
            }
          }),
        ).join(" "),
      )
    );
  }
  preferences() {
    const t = this.cfg.theme,
      s = this.cfg.settings,
      palettes = Object.fromEntries(
        Object.entries(THEMES).map(([k, v]) => [k, v.name]),
      );
    return (
      this.section(
        "theme",
        "Appearance",
        "Independent palettes · follows Home Assistant by default",
        `<div class="grid">${this.input(t, "control", "Mode", { ha: "Follow Home Assistant", primary: "Use preference" })}${this.input(t, "primary", "Preference", ["light", "dark"])}${this.input(t, "light", "Light palette", palettes, "text", { default: "sand" })}${this.input(t, "dark", "Dark palette", palettes, "text", { default: "sand" })}</div>`,
        true,
      ) +
      this.section(
        "night",
        "Brightness & priority",
        "Local time · equal hours disable night mode",
        '<div class="grid">' +
          this.num(s, "start", "Start hour", 0, 23, 22) +
          this.num(s, "end", "End hour", 0, 23, 7) +
          this.num(s, "night", "Night intensity %", 0, 100, 100) +
          this.num(s, "feedback", "Feedback priority", 0, 100, 70) +
          "</div>",
        true,
      ) +
      this.section(
        "log",
        "Execution log",
        "Most recent first",
        this.data.log.map((x) => "<p>" + esc(x) + "</p>").join("") ||
          "Waiting for events",
        true,
      )
    );
  }
  overview() {
    const s = this.s,
      d = this.d;
    const missing = this.references(s).filter((k) => !this.data.resources[k]);
    return (
      `<div class="hero">${switchArt}<div><small>${esc(d.proto === "mqtt" ? "Zigbee2MQTT" : d.proto === "zha" ? "ZHA" : "Z-Wave JS")} · ${esc(d.model)}</small><h2>${esc(d.name)}</h2><p>Firmware ${esc(d.firmware || "unknown")} · ${Object.keys(d.hw).length} readings & controls</p>${this.btn("Review hardware", () => this.go(6))}</div></div>
 ${missing.length ? '<p class="bad">' + missing.length + " unresolved references · review targets before use</p>" : ""}
 <div class="grid">${[
   [
     1,
     s.buttons.length + (s.buttons.length === 1 ? " gesture" : " gestures"),
     "Assign paddles and favorites",
   ],
   [2, Object.keys(s.groups).length + " groups", "Reserve or organize LEDs"],
   [
     4,
     s.rules.length + (s.rules.length === 1 ? " rule" : " rules"),
     "Show household status",
   ],
   [
     3,
     Object.keys(this.library).length + " animations",
     "Preview effects and colors",
   ],
 ]
   .map(
     ([i, n, t]) =>
       `<div class="card"><h3>${n}</h3><p>${t}</p>${this.btn(views[i], () => this.go(i))}</div>`,
   )
   .join("")}</div>` +
      this.section(
        "filter",
        "Find switches",
        "Filter by area, floor or label",
        this.input(
          this,
          "filter",
          "Organization",
          Object.fromEntries([
            ["", "All switches"],
            ...Object.entries(this.data.resources)
              .filter(([k, v]) => ["area", "floor", "label"].includes(v.domain))
              .map(([k, v]) => [k, v.name + " · " + v.domain]),
          ]),
          "text",
          {
            on: (v) => {
              this.filter = v;
              this.draw();
            },
          },
        ),
      )
    );
  }
  guide() {
    return (
      this.section(
        "start",
        "First steps",
        "Start with a temporary preview",
        "<p>Review Hardware and the physical wiring first. Test a short effect, then create one gesture. Save to activate. Only compatible Inovelli switches appear here.</p><p>Toggle turns all selected lights off if any are on. Apply always sets the chosen values. Held dimming stops on release.</p>",
        true,
      ) +
      this.section(
        "offline",
        "Offline recovery",
        "Check the exact model before acting",
        '<p>VZM30-SN, VZM31-SN, VZW30-SN and VZW31-SN · hold the lower paddle and tap config four times, continuing to hold until blue to disable Smart Bulb Mode. Upper paddle with four taps until yellow enables it. Local protection and bulb power-up preferences still matter.</p><p>Check the model guide for local protection. Only a wired load can be controlled without the hub. No firmware shortcut is assumed.</p><a href="https://github.com/danupshaw/Flicker-Fox/blob/main/GUIDE.md" target="_blank" rel="noopener">Open guide and compatibility matrix</a>',
        true,
      )
    );
  }
  go(i) {
    this.page = i;
    this.draw();
    this.scrollTop = 0;
  }
  draw() {
    this.theme();
    this.handlers = [];
    this.preview = null;
    this.ci = 0;
    const d = (this.d = this.data.devices[this.key]),
      y = this.scrollTop;
    this.s = d ? (this.cfg.switches[this.key] ??= deviceConfig(d.model)) : null;
    let options = Object.fromEntries(
      Object.entries(this.data.devices)
        .filter(
          ([k, v]) =>
            !this.filter ||
            k === this.key ||
            Object.values(v.hw).some((f) =>
              this.data.resources[f.ref]?.included?.includes(this.filter),
            ),
        )
        .map(([k, v]) => [k, v.name]),
    );
    const nav = this.input(
      this,
      "page",
      "",
      Object.fromEntries(views.map((v, i) => [i, v])),
      "text",
      { aria: "View", numeric: true, on: (i) => this.go(i) },
    );
    const pick = this.input(this, "key", "", options, "text", {
      aria: "Switch",
      on: (k) => {
        this.key = k;
        this.bulk = [k];
        delete this.source;
        this.mapping = {};
        this.draw();
      },
    });
    const content =
      !d && ![3, 8, 9, 10].includes(this.page)
        ? '<div class="card"><h2>Waiting for a switch</h2><p>Check the device registry for a supported Inovelli model and integration. Discovery runs automatically.</p></div>'
        : this[
            [
              "overview",
              "buttons",
              "led",
              "studio",
              "rules",
              "profiles",
              "hardware",
              "vacation",
              "backup",
              "preferences",
              "guide",
            ][this.page]
          ]();
    const draft = this.h.connection.flickerFoxDraft;
    this.root.innerHTML = `<style>${css}</style><header><div class="top"><button aria-label="Open Home Assistant menu" class="logo" data-click="${this.bind(() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true })))}"><i></i>Flicker Fox</button>${pick}${nav}</div></header><main>
 ${d ? `<p class="${this.data.vacation[this.key] ? "warn" : d.online && d.ready ? "good" : "bad"}">● ${this.data.vacation[this.key] ? "Rules suspended" : !d.online ? "Unavailable" : !d.ready ? "LED commands unavailable · check adapter" : "Reporting"} · ${esc(d.model)}</p>` : ""}
 ${draft && !this.dirty && draft.revision === this.data.revision ? this.edit("Recover unsaved changes", () => (this.cfg = copy(draft.cfg))) : ""}
 <h1>${views[this.page]}</h1>${content}
 <hr><div class="row"><small>Flicker Fox · 0.1.0</small>${this.btn(
   this.dirty ? "Discard & reload" : "Refresh",
   async () => {
     if (this.dirty && !confirm("Discard pending changes?")) return;
     this.dirty = false;
     delete this.h.connection.flickerFoxDraft;
     await this.load();
   },
 )}</div></main>
 <div id="message" role="status"></div><div class="tools">${this.btn("↑ Top", () => (this.scrollTop = 0))}<button class="primary" id="save" data-click="${this.bind(() => this.save())}">${this.dirty ? "Save changes •" : "Save"}</button></div>`;
    const invoke = async (id, el) => {
      try {
        this.busy = true;
        await this.handlers[id](el);
      } catch (e) {
        this.say(e.message || String(e));
      } finally {
        this.busy = false;
      }
    };
    for (let el of this.root.querySelectorAll("[data-click]"))
      el.onclick = () => invoke(el.dataset.click, el);
    for (let el of this.root.querySelectorAll("[data-change]"))
      el[
        el.matches(
          "input[type=text],input[type=number],input[type=color],input[type=range]",
        )
          ? "oninput"
          : "onchange"
      ] = () => invoke(el.dataset.change, el);
    for (let el of this.root.querySelectorAll("details"))
      el.ontoggle = () => localStorage.setItem(el.dataset.key, el.open);
    this.scrollTop = y;
    this.animate();
  }
}
if (!customElements.get("flicker-fox-panel"))
  customElements.define("flicker-fox-panel", FoxPanel);
