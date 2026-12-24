// Battery Buddy palettes are scoped to this panel; never modify HA's global theme.
const COLOR_NAMES = {
  aliceblue: "#f0f8ff",
  antiquewhite: "#faebd7",
  aqua: "#00ffff",
  aquamarine: "#7fffd4",
  azure: "#f0ffff",
  beige: "#f5f5dc",
  bisque: "#ffe4c4",
  black: "#000000",
  blanchedalmond: "#ffebcd",
  blue: "#0000ff",
  blueviolet: "#8a2be2",
  brown: "#a52a2a",
  burlywood: "#deb887",
  cadetblue: "#5f9ea0",
  chartreuse: "#7fff00",
  chocolate: "#d2691e",
  coral: "#ff7f50",
  cornflowerblue: "#6495ed",
  cornsilk: "#fff8dc",
  crimson: "#dc143c",
  cyan: "#00ffff",
  darkblue: "#00008b",
  darkcyan: "#008b8b",
  darkgoldenrod: "#b8860b",
  darkgray: "#a9a9a9",
  darkgreen: "#006400",
  darkgrey: "#a9a9a9",
  darkkhaki: "#bdb76b",
  darkmagenta: "#8b008b",
  darkolivegreen: "#556b2f",
  darkorange: "#ff8c00",
  darkorchid: "#9932cc",
  darkred: "#8b0000",
  darksalmon: "#e9967a",
  darkseagreen: "#8fbc8f",
  darkslateblue: "#483d8b",
  darkslategray: "#2f4f4f",
  darkslategrey: "#2f4f4f",
  darkturquoise: "#00ced1",
  darkviolet: "#9400d3",
  deeppink: "#ff1493",
  deepskyblue: "#00bfff",
  dimgray: "#696969",
  dimgrey: "#696969",
  dodgerblue: "#1e90ff",
  firebrick: "#b22222",
  floralwhite: "#fffaf0",
  forestgreen: "#228b22",
  fuchsia: "#ff00ff",
  gainsboro: "#dcdcdc",
  ghostwhite: "#f8f8ff",
  gold: "#ffd700",
  goldenrod: "#daa520",
  gray: "#808080",
  green: "#008000",
  greenyellow: "#adff2f",
  grey: "#808080",
  honeydew: "#f0fff0",
  hotpink: "#ff69b4",
  indianred: "#cd5c5c",
  indigo: "#4b0082",
  ivory: "#fffff0",
  khaki: "#f0e68c",
  lavender: "#e6e6fa",
  lavenderblush: "#fff0f5",
  lawngreen: "#7cfc00",
  lemonchiffon: "#fffacd",
  lightblue: "#add8e6",
  lightcoral: "#f08080",
  lightcyan: "#e0ffff",
  lightgoldenrodyellow: "#fafad2",
  lightgray: "#d3d3d3",
  lightgreen: "#90ee90",
  lightgrey: "#d3d3d3",
  lightpink: "#ffb6c1",
  lightsalmon: "#ffa07a",
  lightseagreen: "#20b2aa",
  lightskyblue: "#87cefa",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  lightsteelblue: "#b0c4de",
  lightyellow: "#ffffe0",
  lime: "#00ff00",
  limegreen: "#32cd32",
  linen: "#faf0e6",
  magenta: "#ff00ff",
  maroon: "#800000",
  mediumaquamarine: "#66cdaa",
  mediumblue: "#0000cd",
  mediumorchid: "#ba55d3",
  mediumpurple: "#9370db",
  mediumseagreen: "#3cb371",
  mediumslateblue: "#7b68ee",
  mediumspringgreen: "#00fa9a",
  mediumturquoise: "#48d1cc",
  mediumvioletred: "#c71585",
  midnightblue: "#191970",
  mintcream: "#f5fffa",
  mistyrose: "#ffe4e1",
  moccasin: "#ffe4b5",
  navajowhite: "#ffdead",
  navy: "#000080",
  oldlace: "#fdf5e6",
  olive: "#808000",
  olivedrab: "#6b8e23",
  orange: "#ffa500",
  orangered: "#ff4500",
  orchid: "#da70d6",
  palegoldenrod: "#eee8aa",
  palegreen: "#98fb98",
  paleturquoise: "#afeeee",
  palevioletred: "#db7093",
  papayawhip: "#ffefd5",
  peachpuff: "#ffdab9",
  peru: "#cd853f",
  pink: "#ffc0cb",
  plum: "#dda0dd",
  powderblue: "#b0e0e6",
  purple: "#800080",
  rebeccapurple: "#663399",
  red: "#ff0000",
  rosybrown: "#bc8f8f",
  royalblue: "#4169e1",
  saddlebrown: "#8b4513",
  salmon: "#fa8072",
  sandybrown: "#f4a460",
  seagreen: "#2e8b57",
  seashell: "#fff5ee",
  sienna: "#a0522d",
  silver: "#c0c0c0",
  skyblue: "#87ceeb",
  slateblue: "#6a5acd",
  slategray: "#708090",
  slategrey: "#708090",
  snow: "#fffafa",
  springgreen: "#00ff7f",
  steelblue: "#4682b4",
  tan: "#d2b48c",
  teal: "#008080",
  thistle: "#d8bfd8",
  tomato: "#ff6347",
  turquoise: "#40e0d0",
  violet: "#ee82ee",
  wheat: "#f5deb3",
  white: "#ffffff",
  whitesmoke: "#f5f5f5",
  yellow: "#ffff00",
  yellowgreen: "#9acd32",
};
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
      "--ff-section": card,
      "--ff-nested": section,
      "--ff-field": dark
        ? "color-mix(in srgb, " + page + " 86%, black)"
        : "color-mix(in srgb, " + accent + " 6%, white)",
      "--ff-outline": "color-mix(in srgb, " + text + " 53%, " + page + ")",
      "--ff-border": "color-mix(in srgb, " + text + " 28%, " + page + ")",
      "--ff-action": dark
        ? accent
        : "color-mix(in srgb, " + accent + " 79%, black)",
      "--ff-secondary": "color-mix(in srgb, " + accent + " 13%, " + card + ")",
      "--ff-hover": "color-mix(in srgb, " + accent + " 21%, " + card + ")",
      "--ff-selected": dark
        ? "color-mix(in srgb, " + accent + " 82%, white)"
        : "color-mix(in srgb, " + accent + " 70%, black)",
      "--ff-focus": dark ? accent : text,
      "--ff-disabled": section,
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
  "LED Bar Automations & Notifications",
  "Profiles",
  "Hardware",
  "Guest Mode",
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
:host{scroll-padding-top:175px;scroll-padding-bottom:112px}
header{padding-top:env(safe-area-inset-top,0px)}
input,select,summary,button{scroll-margin-block:12px}
.pair{display:flex;align-items:center;gap:8px}.pair input[type=number]{width:88px;flex:none}
.pair input[type=range]{padding:0;accent-color:var(--blue)}
.slots{display:grid;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));gap:8px;margin:10px auto}
.slots button{font-size:15px}
dialog{width:min(640px,96vw);max-width:96vw;border:1px solid var(--line);border-radius:18px;background:var(--page);color:var(--ink);padding:18px;max-height:calc(96dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom));overscroll-behavior:contain}
dialog::backdrop{background:#07142285;backdrop-filter:blur(3px)}
.results{max-height:45dvh;overflow:auto}
.results button,.picker{display:block;text-align:left;width:100%;margin:6px 0}
.results small{display:block;margin-top:4px}
#message{white-space:pre-wrap}
details details{padding:12px;background:var(--page)}
details details summary{font-size:15px}
@media(max-width:600px){.top{padding-top:max(10px,env(safe-area-inset-top))}header{padding-top:0}.tools{background:var(--page);border-radius:16px;padding:4px}input:focus{scroll-margin-bottom:145px}dialog{padding:14px}main:has(input:focus)~.tools{visibility:visible}}

:host{display:block;height:100vh;height:calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));--ink:var(--primary-text-color);--soft:var(--secondary-text-color);--page:var(--bb-palette-page);--plate:var(--bb-palette-section);--line:var(--divider-color);--card:var(--card-background-color);--blue:var(--primary-color);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ink);background:var(--page);overflow:auto;overscroll-behavior:contain}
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
    if (this.page === 6 && this.data)
      for (const node of this.root.querySelectorAll("[data-reading]")) {
        const state =
          v.states[this.data.resources[node.dataset.reading]?.entity];
        node.textContent = state
          ? state.state + " " + (state.attributes.unit_of_measurement || "")
          : "Unavailable";
      }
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
      if (!this.isConnected) return;
      this.onReady();
      this.timer = setInterval(() => this.animate(), 110);
      this.refresh = setInterval(() => {
        if (this.root.querySelector("dialog[open]")) return;
        if (this.page === 7 && !this.busy && !this.root.activeElement) {
          this.refreshGuest().catch(() =>
            this.say("Guest status unavailable. Refresh before editing."),
          );
          return;
        }
        if (
          !this.dirty &&
          !this.buttonCopy &&
          !this.busy &&
          !this.root.activeElement &&
          [0, 1, 2, 4, 6, 7, 9].includes(this.page)
        )
          this.load().catch(() =>
            this.say("Refresh failed. Check Home Assistant logs and retry."),
          );
      }, 30000);
    } catch (e) {
      this.onLoadFailure(
        this.data
          ? "The panel could not display the configuration."
          : "Could not retrieve the configuration from Home Assistant.",
      );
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
    this.profileUndo = null;
    this.buttonCopy = null;
    this.data = data;
    this.cfg = copy(data.config);
    if (!this.filter && !data.devices[this.key])
      this.key = Object.keys(data.devices)[0];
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
  shortcut(config = this.cfg) {
    return Object.values(config.switches).some((s) =>
      s.buttons.some(
        (b) => b.enabled && b.actions.some((a) => a.kind === "vacation"),
      ),
    );
  }
  async disabledSave() {
    const existing = this.data.config.switches;
    const pending = [];
    for (const [key, switchConfig] of Object.entries(this.cfg.switches)) {
      for (const field of ["buttons", "rules"]) {
        const prior = (existing[key]?.[field] || []).map((x) =>
          JSON.stringify(x),
        );
        for (const item of switchConfig[field]) {
          if (item.enabled) continue;
          const index = prior.indexOf(JSON.stringify(item));
          if (index >= 0) prior.splice(index, 1);
          else pending.push({ item, field });
        }
      }
    }
    if (!pending.length) return [];
    const gesture = pending.some((x) => x.field === "buttons");
    const heading = gesture
      ? "Save disabled gesture?"
      : "Save disabled notification?";
    const msg = gesture
      ? "This gesture has been configured but is not enabled. Pressing the physical button will not execute its assigned actions until you enable it."
      : "These notifications are disabled. Their triggers cannot run until you enable them.";
    return new Promise((resolve) => {
      const d = this.modal(
        "<h2>" +
          heading +
          "</h2><p>" +
          msg +
          "</p><ul>" +
          pending
            .map(({ item }) => "<li>" + esc(item.name) + "</li>")
            .join("") +
          '</ul><div class="row"><button data-enable>Enable and save</button><button data-disabled>Save as disabled</button><button data-cancel>Cancel</button></div>',
      );
      d.onclose = () => {
        d.remove();
        resolve(null);
      };
      for (const [name, chosen] of [
        ["[data-enable]", pending.map((x) => x.item)],
        ["[data-disabled]", []],
      ]) {
        d.querySelector(name).onclick = () => {
          resolve(chosen);
          d.close();
        };
      }
    });
  }
  async save() {
    if (this.root.querySelector("[aria-invalid=true]"))
      throw Error("Correct the invalid color before saving.");
    const enable = await this.disabledSave();
    if (enable === null) return;
    // Keep the editor unchanged if save is cancelled or the server rejects it.
    const config = copy(this.cfg);
    for (const [key, switchConfig] of Object.entries(this.cfg.switches)) {
      for (const field of ["buttons", "rules"]) {
        switchConfig[field].forEach((item, i) => {
          if (enable.includes(item))
            config.switches[key][field][i].enabled = true;
        });
      }
    }
    if (
      this.shortcut(config) &&
      !confirm(
        "Enable the configured Guest Mode shortcut? It can change local protection and power behavior.",
      )
    )
      return;
    if (
      (this.cfg.settings.retention ?? 5) < this.data.backups + 1 &&
      (this.cfg.settings.retention ?? 5) <
        (this.data.config.settings.retention ?? 5) &&
      !confirm("Reduce retention and discard older backups?")
    )
      return;
    const priorLocks = Object.values(this.data.config.switches).flatMap((s) =>
      s.buttons
        .filter(
          (b) =>
            b.enabled && b.actions.some((a) => a.service?.startsWith("lock.")),
        )
        .map((b) => JSON.stringify(b)),
    );
    const locking = Object.values(config.switches).some((s) =>
      s.buttons.some(
        (b) =>
          b.enabled &&
          b.actions.some((a) => a.service?.startsWith("lock.")) &&
          !priorLocks.includes(JSON.stringify(b)),
      ),
    );
    if (locking && !confirm("Save a gesture that operates a physical lock?"))
      return;
    const v = await this.api("save", {
      config,
      confirmed: true,
      imported: !!this.imported,
    });
    this.profileUndo = null;
    this.imported = false;
    this.dirty = false;
    delete this.h.connection.flickerFoxDraft;
    this.data.revision = v.revision;
    await this.load();
    this.say("Saved · enabled assignments are ready outside Guest Mode");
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
        if (fn() === false) return;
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
    const attr = `data-change="${id}" aria-label="${esc(label || extra.aria || (k === "aggregate" ? "Group brightness" : ""))}"`;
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
  color(o, k, t = "Color", warmth = null, changed = () => this.mark()) {
    const fill =
      o.kelvin && warmth ? this.kelvinColor(o.kelvin) : o[k] || "#ffffff";
    return (
      '<div class="color-field">' +
      (o.kelvin && warmth
        ? ""
        : "<label>" +
          esc(t) +
          '<input type="text" spellcheck="false" maxlength="7" value="' +
          esc(fill) +
          '" data-change="' +
          this.bind((el) => {
            if (!/^#[0-9a-f]{6}$/i.test(el.value)) {
              el.setAttribute("aria-invalid", "true");
              return;
            }
            el.removeAttribute("aria-invalid");
            o[k] = el.value.toLowerCase();
            if (warmth !== null) delete o.kelvin;
            el.closest(".color-field").querySelector(".chip").style.background =
              o[k];
            el
              .closest(".color-field")
              .querySelector(".color-choice span:last-of-type").textContent =
              o[k];
            changed();
            this.animate();
          }) +
          '"></label>') +
      '<button type="button" class="color-choice" aria-label="Choose color" data-click="' +
      this.bind(() => this.colorDialog(o, k, warmth, changed)) +
      '"><span aria-hidden="true" class="chip" ' +
      ('style="background:' + esc(fill) + '"') +
      "></span><span>" +
      esc(o.kelvin && warmth ? o.kelvin + " K" : fill) +
      "</span> · Choose color</button></div>"
    );
  }
  kelvinColor(k) {
    const t = k / 100;
    const red = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -0.1332047592;
    const green =
      t <= 66
        ? 99.4708025861 * Math.log(t) - 161.1195681661
        : 288.1221695283 * (t - 60) ** -0.0755148492;
    const blue =
      t >= 66
        ? 255
        : t <= 19
          ? 0
          : 138.5177312231 * Math.log(t - 10) - 305.044792731;
    return (
      "#" +
      [red, green, blue]
        .map((x) =>
          Math.round(Math.max(0, Math.min(255, x)))
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
    );
  }
  colorName(name) {
    const words = name.replace(
      /^(alice|antique|blanched|blue|burly|cornflower|dark|deep|dim|dodger|floral|forest|ghost|hot|indian|lavender|lawn|lemon|light|lime|medium|midnight|mint|misty|navajo|old|olive|orange|pale|papaya|peach|powder|rebecca|rosy|royal|saddle|sandy|sea|sky|slate|spring|steel|white|yellow)(?=.+)/,
      "$1 ",
    );
    return words.replace(/(^| )[a-z]/g, (x) => x.toUpperCase());
  }
  colorDialog(obj, key, native = null, changed = null) {
    const dialog = this.modal(
      '<h2>Choose color</h2><section class="picker-section"><h3>Hex and spectrum</h3><div class="row"><label>Hex<input type="text" maxlength="7" spellcheck="false"></label><label>Spectrum<input type="color"></label></div><p class="color-status" role="status"></p></section><section class="picker-section"><h3>Named colors</h3><label>Search named colors<input type="search" placeholder="Color name"></label><div class="results names"></div></section><details class="picker-section" ' +
        (native ? "open" : "") +
        '><summary>White warmth</summary><p class="white-note"></p><input aria-label="Kelvin slider" class="warmth" type="range"><label>Kelvin<input type="number"></label><div class="row presets"></div></details><div class="row"><button class="primary" data-apply>Use color</button><button data-cancel>Cancel</button></div>',
    );
    const hex = dialog.querySelector("input[type=text]"),
      picker = dialog.querySelector("input[type=color]"),
      status = dialog.querySelector(".color-status"),
      search = dialog.querySelector("input[type=search]"),
      slider = dialog.querySelector("input[type=range]"),
      number = dialog.querySelector("input[type=number]"),
      apply = dialog.querySelector("[data-apply]");
    const noRange = native === false;
    const limits = native || [2200, 6500];
    if (noRange) {
      for (const field of [number, slider]) field.disabled = true;
    }
    let current = obj[key] || "#ffffff",
      kelvin = native ? (obj.kelvin ?? null) : null;
    for (const field of [number, slider]) {
      field.min = limits[0];
      field.max = limits[1];
      field.step = 1;
      field.value = kelvin || Math.max(limits[0], Math.min(4000, limits[1]));
    }
    dialog.querySelector(".white-note").textContent = native
      ? "Uses the lights’ shared native color temperature range."
      : noRange
        ? "The selected lights do not share a supported native color temperature range."
        : "Warmth is an RGB approximation. Inovelli LEDs quantize color to firmware hue or white.";
    const update = (value, sync = true) => {
      const valid = /^#[0-9a-f]{6}$/i.test(value);
      apply.disabled = !valid;
      hex.toggleAttribute("aria-invalid", !valid);
      if (!valid) {
        status.textContent = "Enter # followed by six hexadecimal digits.";
        return;
      }
      current = value.toLowerCase();
      if (sync) hex.value = current;
      picker.value = current;
      status.textContent =
        (kelvin ? kelvin + " K · " : "") +
        (Object.keys(COLOR_NAMES).find((k) => COLOR_NAMES[k] === current) ||
          "Custom") +
        (kelvin && native ? "" : " · " + current);
      status.style.setProperty("--swatch", current);
      for (const row of dialog.querySelectorAll(".names [data-color]"))
        row.setAttribute(
          "aria-pressed",
          String(row.dataset.color === current && !kelvin),
        );
    };
    const warmthTo = (field) => {
      const val = Number(field.value);
      if (!Number.isInteger(val) || val < limits[0] || val > limits[1]) {
        apply.disabled = true;
        status.textContent = "Choose " + limits[0] + "–" + limits[1] + " K.";
        return;
      }
      kelvin = val;
      if (field === number) slider.value = val;
      else number.value = val;
      update(this.kelvinColor(val));
    };
    slider.oninput = () => warmthTo(slider);
    number.oninput = () => warmthTo(number);
    for (const x of (noRange
      ? []
      : [2200, 2700, 3000, 4000, 5000, 6500]
    ).filter((k) => k >= limits[0] && k <= limits[1])) {
      const b = document.createElement("button");
      b.textContent = x + " K";
      b.onclick = () => {
        number.value = x;
        warmthTo(number);
      };
      dialog.querySelector(".presets").append(b);
    }
    hex.oninput = () => {
      kelvin = null;
      update(hex.value, false);
    };
    picker.oninput = () => {
      kelvin = null;
      update(picker.value);
    };
    search.oninput = () => {
      const list = dialog.querySelector(".names");
      list.replaceChildren();
      for (const [name, value] of Object.entries(COLOR_NAMES).filter(([name]) =>
        name.includes(search.value.replace(/\s/g, "").toLowerCase()),
      )) {
        const button = document.createElement("button");
        button.innerHTML =
          '<span class="chip" style="background:' +
          value +
          '"></span><span>' +
          this.colorName(name) +
          '</span><span class="chosen" aria-hidden="true">✓</span>';
        button.dataset.color = value;
        button.setAttribute(
          "aria-pressed",
          String(value === current && !kelvin),
        );
        button.onclick = () => {
          kelvin = null;
          update(value);
        };
        list.append(button);
      }
    };
    search.oninput();
    update(kelvin ? this.kelvinColor(kelvin) : current);
    apply.onclick = () => {
      if (native && kelvin) {
        obj.kelvin = kelvin;
        delete obj[key];
      } else {
        obj[key] = current;
        if (native !== null) delete obj.kelvin;
      }
      dialog.close();
      if (changed) changed(obj);
      else this.mark();
      this.draw();
    };
  }
  section(id, t, sub, body, open = false) {
    const key =
      "ff." +
      (this.key || "all") +
      "." +
      this.page +
      "." +
      (this.page === 1 ? this.physicalButton + this.tap : "") +
      id;
    const expanded =
      this.page === 2
        ? this.ledSections?.get(key) === "true"
        : (localStorage.getItem(key) ?? String(open)) === "true";
    return `<details data-key="${esc(key)}" ${expanded ? "open" : ""}><summary>${esc(t)}<small>${esc(sub)}</small></summary>${body}</details>`;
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
  remove(label, what, fn, check = () => {}) {
    return this.btn(
      label,
      () => {
        check();
        if (
          !confirm(
            "Delete " + what + "? Its settings will be removed when you save.",
          )
        )
          return;
        fn();
        this.mark();
        this.draw();
      },
      "danger",
    );
  }
  referenced(field, name) {
    const configs =
      field === "group"
        ? [[this.d.name, this.s]]
        : [
            ...Object.entries(this.cfg.switches).map(([k, s]) => [
              this.data.devices[k]?.name || k,
              s,
            ]),
            ...Object.entries(this.cfg.profiles),
          ];
    for (const [owner, s] of configs)
      for (const r of [...s.buttons, ...s.rules]) {
        if ([r, ...(r.actions || [])].some((x) => x[field] === name))
          throw Error(
            owner +
              " · " +
              r.name +
              " uses " +
              name +
              ". Replace or remove this assignment first, including disabled rules.",
          );
      }
  }
  slide(o, k, t, min, max, d, step = 1, unit = "", live = false) {
    const v = o[k] ?? d;
    const id = this.bind((el) => {
      let value = Number(el.value);
      if (!el.value || value < min || value > max) return;
      o[k] = value;
      const siblings = el.parentElement.querySelectorAll("input");
      for (const other of siblings) if (other !== el) other.value = value;
      if (!live) this.mark();
      this.animate();
    });
    return `<label>${esc(t)}<span class="pair"><input aria-label="${esc(t)} slider" type="range" min="${min}" max="${max === 482400 ? Math.max(120, v) : max}" step="${step}" value="${v}" data-change="${id}"><input aria-label="${esc(t)}" type="number" min="${min}" max="${max}" step="${step}" value="${v}" data-change="${id}">${unit}</span></label>`;
  }
  optionalSlider(obj, key, label, min, max, step) {
    const id = this.bind((el) => {
      const row = el.closest(".pair");
      const range = row.querySelector("input[type=range]");
      const number = row.querySelector("input[type=number]");
      if (el === range) number.value = range.value;
      if (number.value === "") {
        delete obj[key];
        range.value = min;
      } else if (number.validity.valid) {
        obj[key] = Number(number.value);
        range.value = number.value;
      } else return;
      this.mark();
    });
    return (
      "<label>" +
      esc(label) +
      '<span class="pair"><input type="range" aria-label="' +
      esc(label) +
      ' slider" value="' +
      (obj[key] ?? min) +
      '" data-change="' +
      id +
      '" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '"><input type="number" aria-label="' +
      esc(label) +
      '" placeholder="Keep" value="' +
      (obj[key] ?? "") +
      '" data-change="' +
      id +
      '" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '"></span></label>'
    );
  }
  resource(k) {
    const r = this.data.resources[k];
    return (
      this.h.states[r?.entity]?.attributes?.friendly_name ||
      r?.name ||
      (k ? "Missing · " + k : "Choose a resource")
    );
  }
  browse(
    domain,
    filters,
    select,
    choices = null,
    initial = null,
    heading = null,
  ) {
    const dialog = document.createElement("dialog");
    dialog.innerHTML =
      '<div class="row"><h2>Choose a target</h2><button>Cancel</button></div><label>Search<input type="search" placeholder="Name or entity ID"></label><label>Resource type<select><option value="">All relevant types</option></select></label><div class="results"></div>';
    if (choices && initial === null) {
      dialog.querySelector("h2").textContent = "Choose a source button";
      dialog.querySelector("input").placeholder = "Switch or button name";
    }
    if (heading) dialog.querySelector("h2").textContent = heading;
    else if (!choices && initial === null)
      dialog.querySelector("h2").textContent = "Choose one resource";
    dialog.classList.add("target-selector");
    const selected = initial === null ? null : new Set(initial);
    if (selected) {
      dialog.classList.add("multi-selector");
      dialog.insertAdjacentHTML(
        "beforeend",
        '<section class="selected-targets"><h3></h3><div class="selected-list" tabindex="0" aria-label="Selected targets"></div><p class="selected-overflow" hidden>↓ Scroll for more selected targets</p><button type="button" class="clear-targets">Clear all</button></section><footer><button type="button" class="primary">OK</button></footer>',
      );
      dialog.querySelector("footer button").onclick = () => {
        dialog.close();
        select([...selected]);
      };
      dialog.querySelector(".clear-targets").onclick = () => {
        if (selected.size && confirm("Clear all selected targets?")) {
          selected.clear();
          render();
        }
      };
    }
    this.root.append(dialog);
    dialog.onclose = () => dialog.remove();
    dialog.querySelector("button").onclick = () => dialog.close();
    const search = dialog.querySelector("input"),
      filter = dialog.querySelector("select"),
      results = dialog.querySelector(".results");
    const r = this.data.resources,
      entries = Object.entries(r);
    let organization = null;
    if (
      (selected || filters) &&
      (!choices || choices.some(({ key }) => Object.hasOwn(r, key)))
    ) {
      const label = document.createElement("label");
      label.textContent = "Device, area, floor or label";
      organization = document.createElement("select");
      organization.setAttribute("aria-label", label.textContent);
      organization.add(new Option("All locations", ""));
      for (const [id, row] of entries
        .filter(([, v]) =>
          ["device", "area", "floor", "label"].includes(v.domain),
        )
        .sort((a, b) => a[1].name.localeCompare(b[1].name))) {
        organization.add(new Option(row.name + " · " + title(row.domain), id));
      }
      if (organization.options.length > 1) {
        label.append(organization);
        results.before(label);
      }
    }
    const command = domain.startsWith("!") ? domain.slice(1) : "";
    const basic = command && !command.includes(".");
    const items =
      choices ||
      entries.flatMap(([key, v]) => {
        if (!key.startsWith("e:") || !v.entity) return [];
        const state = this.h.states[v.entity];
        if (command) {
          const service = basic ? v.domain + "." + command : command;
          const spec = this.data.controls?.[service];
          if (
            !spec ||
            spec.domain !== v.domain ||
            state?.state === "unavailable" ||
            (state?.state === "unknown" &&
              !["scene", "button", "input_button"].includes(v.domain)) ||
            (spec.feature &&
              !(state?.attributes?.supported_features & spec.feature)) ||
            (["turn_on", "turn_off", "toggle"].includes(
              service.split(".")[1],
            ) &&
              ["config", "diagnostic"].includes(v.category))
          )
            return [];
        } else if (domain && v.domain !== domain) return [];
        return [
          {
            key,
            name: this.resource(key),
            type: v.group ? "Light group" : title(v.domain),
            detail: v.entity,
            rank: 0,
          },
        ];
      });
    items.sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name));
    const byKey = new Map(items.map((item) => [item.key, item]));
    for (const t of [...new Set(items.map((x) => x.type))])
      filter.add(new Option(t, t));
    if (basic && [...filter.options].some((o) => o.value === "Light"))
      filter.value = "Light";
    const renderSelected = () => {
      if (selected) {
        dialog.querySelector(".selected-targets h3").textContent =
          selected.size + " selected";
        const list = dialog.querySelector(".selected-list");
        const scroll = list.scrollTop;
        list.replaceChildren();
        for (const id of selected) {
          const remove = document.createElement("button");
          const item = byKey.get(id);
          const name = item?.name || this.resource(id);
          remove.textContent =
            name +
            " · " +
            (item?.type || title(r[id]?.domain || "missing")) +
            " · " +
            (item?.detail || r[id]?.entity || String(id)) +
            " ×";
          remove.title = item?.detail || r[id]?.entity || String(id);
          remove.setAttribute("aria-label", "Remove " + name);
          remove.setAttribute("aria-description", remove.title);
          remove.onclick = () => {
            selected.delete(id);
            for (const row of results.querySelectorAll("[aria-pressed]")) {
              if (row.dataset.target === id) {
                row.setAttribute("aria-pressed", "false");
                row.classList.remove("on");
              }
            }
            renderSelected();
            list.querySelector("button")?.focus({ preventScroll: true });
          };
          list.append(remove);
        }
        list.scrollTop = scroll;
        const overflow = dialog.querySelector(".selected-overflow");
        const showOverflow = () => {
          overflow.hidden =
            list.scrollHeight - list.clientHeight - list.scrollTop < 2;
        };
        list.onscroll = showOverflow;
        requestAnimationFrame(showOverflow);
      }
    };
    const render = () => {
      results.replaceChildren();
      renderSelected();
      const q = search.value.toLowerCase().trim();
      const rows = items.filter(
        (x) =>
          (!organization?.value ||
            x.key === organization.value ||
            r[x.key]?.included?.includes(organization.value)) &&
          (!filter.value ||
            filter.value === x.type ||
            (basic && filter.value === "Light" && x.type === "Light group")) &&
          (x.name + " " + x.detail).toLowerCase().includes(q),
      );
      let pos = 0;
      const more = () => {
        for (const item of rows.slice(pos, pos + 80)) {
          let b = document.createElement("button");
          b.className = "result-row";
          b.innerHTML = `<span>${esc(item.name)}</span><small>${esc(item.type)} · ${esc(item.detail)}</small>`;
          b.onclick = () => {
            if (!selected) {
              dialog.close();
              select(item.key);
              return;
            }
            if (selected.has(item.key)) selected.delete(item.key);
            else selected.add(item.key);
            styleSelected();
            renderSelected();
          };
          const styleSelected = () => {
            b.setAttribute("aria-pressed", String(selected.has(item.key)));
            b.classList.toggle("on", selected.has(item.key));
          };
          if (selected) {
            b.dataset.target = item.key;
            styleSelected();
          }
          results.appendChild(b);
        }
        pos += 80;
        if (pos < rows.length) {
          let next = document.createElement("button");
          next.textContent = "More results";
          next.onclick = () => {
            next.remove();
            more();
          };
          results.appendChild(next);
        }
      };
      if (!rows.length) results.textContent = "No matching resources";
      more();
    };
    search.oninput = filter.onchange = render;
    if (organization) organization.onchange = render;
    render();
    dialog.showModal();
    search.focus();
  }
  picker(o, k, t, domain = "", org = false, initial = o[k], remap = false) {
    return `<label>${esc(t)}<button class="picker" type="button" data-click="${this.bind(
      () =>
        this.browse(domain, org, (id) => {
          o[k] = id;
          if (!remap) this.mark();
          this.draw();
        }),
    )}">${esc(this.resource(initial))} ⌕</button></label>`;
  }
  targets(a, domain = "light", group = true) {
    const list = a.targets || [];
    const base = "targets" + this.ci++;
    const manage = () =>
      this.browse(
        domain,
        group,
        (ids) => {
          a.targets = ids;
          if (ids.length && ids.every((id) => id.startsWith("e:")))
            delete a.legacyTargets;
          this.mark();
          this.draw();
        },
        null,
        list,
      );
    return (
      (a.legacyTargets?.length
        ? '<div class="card"><strong class="warn">Action paused · review targets</strong><p>Previous targets: ' +
          esc(
            a.legacyTargets
              .map((ref) => this.resource(ref) + " (" + ref + ")")
              .join(", "),
          ) +
          "</p><p>Choose and confirm the intended entities, then save.</p></div>"
        : "") +
      list
        .map((v, i) =>
          this.section(
            base + i,
            "Target " + (i + 1) + " — " + this.resource(v),
            this.data.resources[v]?.entity || v,
            '<p class="target-id">' +
              esc(this.data.resources[v]?.entity || v) +
              "</p>" +
              this.btn("Edit targets", manage) +
              this.remove("Delete target", this.resource(v), () =>
                list.splice(i, 1),
              ),
          ),
        )
        .join("") +
      this.btn(
        a.legacyTargets?.length
          ? "Review targets"
          : a.kind === "service"
            ? "Select action targets"
            : "Add target",
        manage,
      )
    );
  }

  dots(arr, changed = null) {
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
              changed?.(arr);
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
    const list = b.conditions || [];
    return (
      "<h3>Conditions · all must match</h3>" +
      list
        .map((c, i) =>
          this.section(
            "condition" + this.ci++,
            c.name || "Condition " + (i + 1),
            this.resource(c.source) + " " + c.op + " " + c.state,
            this.input(c, "name", "Condition name") +
              this.picker(c, "source", "Entity or zone") +
              this.input(c, "op", "Comparison", [
                "is",
                "is not",
                "above",
                "below",
              ]) +
              this.input(c, "state", "State or count") +
              this.remove(
                "Delete condition",
                c.name || this.resource(c.source),
                () => list.splice(i, 1),
              ),
          ),
        )
        .join("") +
      this.btn("Add condition", () =>
        this.browse("", false, (id) => {
          (b.conditions ??= []).push({ source: id, op: "is", state: "on" });
          this.mark();
          this.draw();
        }),
      )
    );
  }
  gesture(b) {
    return (
      this.input(b, "button", "Physical button", {
        up: "Upper paddle",
        down: "Lower paddle",
        config: "Favorites / config",
      }) + this.input(b, "gesture", "Gesture", this.gestures)
    );
  }
  get gestures() {
    return {
      single: "Single",
      double: "Double",
      triple: "Triple",
      quadruple: "Quadruple",
      quintuple: "Quintuple",
      held: "Hold",
      release: "Release",
    };
  }
  get library() {
    return { ...this.data.builtins, ...this.cfg.animations };
  }
  get kinds() {
    return {
      on: "Turn on",
      off: "Turn off",
      toggle: "Toggle",
      apply: "Apply settings every time",
      upStep: "Brighten by a step",
      downStep: "Dim by a step",
      upHold: "Brighten until release",
      downHold: "Dim until release",
      scene: "Activate scene",
      script: "Run script",
      automation: "Trigger automation",
      led: "LED response / Color Echo",
      play: "Play animation",
      stop: "Restore normal LEDs",
      local: "Use existing onboard behavior",
      press: "Press HA button",
      vacation: "Guest Mode shortcut",
      service: "Home Assistant device action",
    };
  }
  kind(a) {
    return ["step", "hold"].includes(a.kind)
      ? ((a.step ?? 5) < 0 ? "down" : "up") +
          (a.kind === "step" ? "Step" : "Hold")
      : a.kind;
  }
  describeAction(a) {
    return [
      a.legacyTargets?.length ? "Review targets" : "",
      this.kinds[this.kind(a)],
      this.library[a.animation]?.title || a.animation || a.response?.effect,
      a.group || a.leds?.join(", "),
      ...(a.targets || []).map((k) => this.resource(k)),
    ]
      .filter(Boolean)
      .join(" · ");
  }
  controlEditor(a) {
    const catalog = this.data.controls || {};
    const spec = catalog[a.service];
    const attrs = (a.targets || [])
      .map((id) => this.h.states[this.data.resources[id]?.entity]?.attributes)
      .filter(Boolean);
    const domains = [
      ...new Set(Object.values(catalog).map((x) => x.domain)),
    ].sort();
    const domain = this.controlFilter ?? "light";
    const actions = Object.keys(catalog).filter(
      (name) =>
        !domain || catalog[name].domain === domain || name === a.service,
    );
    const options = Object.fromEntries([
      ["", "Choose an action"],
      ...actions.map((name) => [
        name,
        title(name.split(".")[0]) + " · " + title(name.split(".")[1]),
      ]),
    ]);
    let body =
      this.input(
        { domain },
        "domain",
        "Device type",
        Object.fromEntries([
          ["", "All"],
          ["light", "Lights"],
          ...domains.filter((x) => x !== "light").map((x) => [x, title(x)]),
        ]),
        "text",
        {
          on: (v) => {
            this.controlFilter = v;
            this.draw();
          },
        },
      ) +
      this.input(a, "service", "Home Assistant action", options, "text", {
        on: (name) => {
          a.service = name;
          a.targets = [];
          a.parameters = {};
          this.mark();
          this.draw();
        },
      });
    if (!spec) return body;
    const [domainName, actionName] = a.service.split(".");
    const description =
      this.h.services?.[domainName]?.[actionName]?.description;
    if (description) body += "<p>" + esc(description) + "</p>";
    body += this.targets(a, "!" + a.service);
    a.parameters ??= {};
    for (const [key, [kind, lo, hi]] of Object.entries(spec.parameters)) {
      if (kind === "option") {
        const options =
          attrs[0]?.[lo]?.filter((v) =>
            attrs.every((x) => x[lo]?.includes(v)),
          ) || [];
        body += this.input(
          a.parameters,
          key,
          title(key),
          Object.fromEntries([["", "Choose…"], ...options.map((o) => [o, o])]),
        );
      } else if (kind === "boolean") {
        body += this.input(
          a.parameters,
          key,
          title(key),
          { true: "On", false: "Off" },
          "text",
          {
            on: (v) => {
              a.parameters[key] = v === "true";
              this.mark();
              this.draw();
            },
          },
        );
      } else {
        const min = Math.max(
          lo,
          ...attrs.map((x) => x.min ?? x.min_temp ?? lo),
        );
        const max = Math.min(
          hi,
          ...attrs.map((x) => x.max ?? x.max_temp ?? hi),
        );
        body += this.num(a.parameters, key, title(key), min, max);
      }
    }
    return (
      body +
      (spec.domain === "lock"
        ? "<p class='warn'>This assignment can operate a physical lock. Review the selected lock before enabling.</p>"
        : "")
    );
  }
  action(a, i, list, b) {
    const k = a.kind,
      kind = this.kind(a),
      kinds = this.kinds;
    if (b.gesture !== "held") {
      delete kinds.upHold;
      delete kinds.downHold;
    }
    let body =
      this.input(a, "name", "Action name", null, "text", {
        on: (name) => {
          a.name = name;
          this.mark();
          const summary = this.root.activeElement
            ?.closest("details")
            ?.querySelector("summary");
          if (summary)
            summary.firstChild.textContent =
              "Action " + (i + 1) + (name ? " — " + name : "");
        },
      }) +
      this.input({ kind }, "kind", "Action type", kinds, "text", {
        on: (v) => {
          if (v === kind) return;
          let adjustment = /Step|Hold/.test(v),
            type = adjustment ? (v.endsWith("Step") ? "step" : "hold") : v;
          let next = { kind: type, name: a.name };
          if (
            a.targets &&
            ["on", "off", "apply", "toggle", "step", "hold"].includes(type) &&
            ["on", "off", "apply", "toggle", "step", "hold"].includes(k)
          )
            next.targets = a.targets;
          if (v === "service") next = { ...next, targets: [], parameters: {} };
          if (adjustment) {
            if (!["step", "hold"].includes(k)) next.onlyOn = true;
            if (["step", "hold"].includes(k)) next = { ...a, kind: type };
            next.step = (v.startsWith("down") ? -1 : 1) * Math.abs(a.step || 5);
            if (type === "hold")
              next.rate ??=
                k === "hold"
                  ? Math.min(
                      100,
                      Math.max(
                        1,
                        Math.round(Math.abs(next.step) / (a.interval || 0.6)),
                      ),
                    )
                  : 30;
          }
          if (v === "play") {
            next.animation = this.library[this.choice]
              ? this.choice
              : "KITT Scanner";
            next.leds = [...(this.library[next.animation].segments || all)];
          }
          if (v === "led") {
            next.response = blank();
            next.leds = [...all];
          }
          if (
            a.legacyTargets &&
            [
              "on",
              "off",
              "apply",
              "toggle",
              "step",
              "hold",
              "scene",
              "automation",
              "script",
              "press",
              "service",
            ].includes(type)
          )
            next.legacyTargets = a.legacyTargets;
          list[i] = next;
          this.mark();
          this.draw();
        },
      });
    const light = ["on", "off", "apply", "toggle", "step", "hold"].includes(k);
    const basic = ["on", "off", "toggle"].includes(k) && !a.fixed;
    if (light || ["scene", "automation", "script", "press"].includes(k))
      body += this.targets(
        a,
        basic && this.data.controls
          ? "!" + { on: "turn_on", off: "turn_off", toggle: "toggle" }[k]
          : light
            ? this.data.controls?.["light.turn_on"]
              ? "!light.turn_on"
              : "light"
            : k === "press"
              ? "button"
              : k,
        light,
      );
    if (k === "service") body += this.controlEditor(a);
    if (["toggle", "on"].includes(k))
      body += this.check(
        a,
        "fixed",
        "Apply specified settings on every turn-on",
      );
    if (k === "apply" || a.fixed) {
      const targets = new Set(a.targets || []);
      const lightEntities = [...targets].map(
        (id) => this.data.resources[id]?.entity,
      );
      const capabilityStates = new Map();
      const collect = (entity) => {
        if (!entity || capabilityStates.has(entity)) return;
        const attributes = this.h.states[entity]?.attributes || {};
        capabilityStates.set(entity, attributes);
        const members = attributes.group_entities ?? attributes.entity_id;
        if (Array.isArray(members)) members.forEach(collect);
      };
      lightEntities.forEach(collect);
      const attrs = [...capabilityStates.values()];
      const effects = [...new Set(attrs[0]?.effect_list || [])]
        .filter((effect) =>
          attrs.every((item) => item.effect_list?.includes(effect)),
        )
        .sort();
      const effectChoices = Object.fromEntries([
        ["", "Leave unchanged"],
        ...effects.map((effect) => [effect, effect]),
      ]);
      if (a.effect && !effects.includes(a.effect))
        Object.defineProperty(effectChoices, a.effect, {
          enumerable: true,
          value: "Saved · " + a.effect + " (not shared by selected lights)",
        });
      const effectHelp = this.info(
        "Lighting effects are special lighting behaviors provided by the selected light or its integration. Available effects depend on the device. Choose an effect from the list to apply it when this action runs, or leave it unchanged to retain the light’s existing settings.",
      );
      const effectPicker =
        "<div><span>Light effect</span>" +
        effectHelp +
        this.input(a, "effect", "", effectChoices, "text", {
          aria: "Light effect",
          optional: true,
        }) +
        (!effects.length
          ? "<small>No common effects reported by the selected lights.</small>"
          : "") +
        "</div>";
      const rgbModes = ["hs", "rgb", "xy", "rgbw", "rgbww"];
      const canColor =
        !attrs.length ||
        attrs.every((x) =>
          x.supported_color_modes?.some((m) => rgbModes.includes(m)),
        );
      const canTemp =
        attrs.length &&
        attrs.every(
          (x) =>
            x.supported_color_modes?.includes("color_temp") &&
            Number.isFinite(x.min_color_temp_kelvin) &&
            Number.isFinite(x.max_color_temp_kelvin),
        );
      const min = Math.max(
        1000,
        ...attrs.map((a) => a.min_color_temp_kelvin ?? 12000),
      );
      const max = Math.min(
        12000,
        ...attrs.map((a) => a.max_color_temp_kelvin ?? 1000),
      );
      const warmth = canTemp && min <= max ? [min, max] : false;
      body += `<p>Blank fields retain the light’s settings. Unsupported options are skipped. ${esc(attrs.flatMap((v) => v.supported_color_modes || []).join(", "))}</p><div class="grid">${this.optionalSlider(a, "brightness", "Brightness %", 1, 100, 1)}${canColor || warmth || a.color || a.kelvin ? this.color(a, "color", "Light color", warmth) : ""}${this.optionalSlider(a, "transition", "Fade · seconds", 0, 600, 0.1)}${effectPicker}</div>${this.remove("Clear color", "the fixed color", () => delete a.color)}`;
    }

    if (["hold", "step"].includes(k)) {
      body +=
        this.input(
          a,
          "onlyOn",
          "Only adjust lights that are on",
          null,
          "checkbox",
          {
            on: (v) => {
              a.onlyOn = v;
              if (v) delete a.nativeMove;
              this.mark();
              this.draw();
            },
          },
        ) +
        "<p>This mode skips off lights and native groups. Select individual lights to adjust only the ones already on.</p>";
      const amt = { amount: Math.abs(a.step ?? 5) };
      if (k === "step") {
        const id = this.bind((el) => {
          const val = Math.min(100, Math.max(1, Number(el.value)));
          a.step = kind === "downStep" ? -val : val;
          el.nextElementSibling.textContent = val + "%";
          this.mark();
        });
        body += `<label>Adjustment per press<input type="range" min="1" max="100" value="${amt.amount}" data-change="${id}"><span>${amt.amount}%</span></label>`;
      } else
        body +=
          this.slide(
            a,
            "rate",
            "Speed · percentage points per second",
            1,
            100,
            Math.max(
              1,
              Math.min(100, Math.round(amt.amount / (a.interval || 0.6))),
            ),
          ) +
          "<p>Slow and precise to fast. Higher speeds take larger steps. Release stops repeats, with a 12-second safety limit.</p>";
      body += this.input(
        a,
        "feedback",
        "Show live brightness meter",
        null,
        "checkbox",
        { default: true },
      );
      if (k === "hold") {
        const compatible =
          (a.targets || []).length === 1 &&
          Object.values(this.data.devices).some(
            (d) =>
              d.proto === "mqtt" &&
              Object.values(d.hw).some(
                (row) => row.ref === a.targets[0] && row.domain === "light",
              ),
          ) &&
          this.h.states[
            this.data.resources[a.targets[0]]?.entity
          ]?.attributes?.supported_color_modes?.some(
            (v) => !["onoff", "unknown"].includes(v),
          );
        if (!a.onlyOn && (compatible || a.nativeMove))
          body +=
            this.check(a, "nativeMove", "Use onboard continuous dimming") +
            "<p>Only for an already-on Zigbee2MQTT dimmer. Sends start and stop to that selected output. Leave off for separate smart lights.</p>";
      }
      if (a.feedback !== false && !this.s.meter)
        body +=
          this.slide(
            a,
            "indicator",
            "Maximum meter intensity",
            0,
            100,
            80,
            1,
            "%",
          ) +
          this.slide(
            a,
            "timeout",
            "Linger after adjustment",
            1,
            60,
            3,
            1,
            "s",
          ) +
          this.brightnessHelp() +
          this.input(a, "aggregate", "", {
            mean: "Mean · average of dimmable lights",
            min: "Minimum · dimmest light",
            max: "Maximum · brightest light",
            first: "First available dimmable light",
          });
    }
    if (k === "led" || k === "play") {
      body += this.group(a);
      if (!a.group) body += this.dots((a.leds ??= [...all]));
      if (k === "led")
        body += this.settings(
          a.response,
          false,
          (this.s.groups[a.group] || a.leds || all).length < 7,
        );
      else {
        body += this.selectAnimation(a) + this.overrides(a);
      }
      body += this.slide(a, "priority", "Priority", 0, 100, 60);
    }
    if (k === "stop")
      body +=
        this.group(a) +
        "<p>Ends temporary requests in this scope. Persistent status follows current conditions.</p>";
    if (k === "vacation")
      body +=
        '<p class="warn">Choose a dedicated triple, quadruple or quintuple tap. This can change relay operation and local protection.</p>';
    if (k === "local")
      body +=
        "<p>Leaves the current firmware action or binding in control and sends no HA command. Configure any binding in the device integration.</p>";
    return this.section(
      "action:" + this.s.buttons.indexOf(b) + ":" + i,
      "Action " + (i + 1) + (a.name ? " — " + a.name : ""),
      this.describeAction(a),
      body +
        "<hr>" +
        this.remove("Delete action", a.name || this.kinds[kind], () =>
          list.splice(i, 1),
        ),
      true,
    );
  }
  get paddles() {
    const names = {
      up: "Upper paddle",
      down: "Lower paddle",
      config: "Favorites / config",
    };
    return Object.fromEntries(
      Object.keys(names)
        .filter((k) => !this.data.buttons || this.data.buttons.includes(k))
        .map((k) => [k, names[k] || title(k)]),
    );
  }
  copyButtonPanel(mode) {
    const dest = this.key,
      button = this.physicalButton,
      devices = this.data.devices;
    const choose = () => {
      const sources = [];
      for (const [key, d] of Object.entries(devices)) {
        const s = this.cfg.switches[key];
        if (!s || s.model !== d.model) continue;
        for (const [id, label] of Object.entries(this.paddles)) {
          if (key === dest && button === id) continue;
          const count = [
            ...s.buttons,
            ...s.rules.filter((r) => r.trigger === "button"),
          ].filter((r) => r.button === id).length;
          if (count)
            sources.push({
              name: d.name + " · " + label,
              detail:
                d.model + " · " + d.proto + " · " + count + " assignments",
              type: label,
              key: { key, id },
              rank:
                (key === dest ? 0 : 3) + Object.keys(this.paddles).indexOf(id),
            });
        }
      }
      if (!sources.length)
        throw Error(
          "Program another button on this or another discovered switch first.",
        );
      this.browse(
        "",
        false,
        ({ key, id }) => {
          this.buttonCopy = { dest, button, key, id, scope: "all", map: {} };
          this.draw();
        },
        sources,
      );
    };
    const start = this.btn("Copy button settings", choose);
    const c = this.buttonCopy;
    if (mode === "control") return start;
    if (!c || c.dest !== dest || c.button !== button) return "";
    const source = this.cfg.switches[c.key],
      from = devices[c.key];
    const close = this.btn("Cancel copy", () => {
      this.buttonCopy = null;
      this.draw();
    });
    if (!source || !from)
      return start + "<p>Source unavailable. Select a new button.</p>" + close;
    const rows = (s, b) =>
      [...s.buttons, ...s.rules.filter((r) => r.trigger === "button")].filter(
        (r) => r.button === b,
      );
    const available = Object.fromEntries(
      rows(source, c.id).map((r) => [r.gesture, this.gestures[r.gesture]]),
    );
    if (!Object.hasOwn(available, c.gesture))
      c.gesture = Object.keys(available)[0];
    c.to ??= c.gesture;
    const update = (k) => (v) => {
      c[k] = v;
      if (k === "gesture") c.to = v;
      c.map = {};
      this.draw();
    };
    const allGestures = c.scope === "all";
    const incoming = rows(source, c.id).filter(
      (r) => allGestures || r.gesture === c.gesture,
    );
    const replaced = rows(this.s, button).filter(
      (r) => allGestures || r.gesture === c.to,
    );
    const label = this.d.name + " · " + this.paddles[button];
    let html =
      '<div class="card"><h3>Copy button settings</h3><p>Destination · ' +
      esc(label) +
      "</p><p>Source · " +
      esc(from.name + " · " + this.paddles[c.id]) +
      "</p>" +
      this.btn("Change source", choose) +
      this.input(
        c,
        "scope",
        "Copy scope",
        { all: "All gestures", one: "One gesture" },
        "text",
        { on: update("scope") },
      );
    if (!allGestures)
      html +=
        this.input(c, "gesture", "Source gesture", available, "text", {
          on: update("gesture"),
        }) +
        this.input(c, "to", "Destination gesture", this.gestures, "text", {
          on: update("to"),
        });
    const show = (r) =>
      "<li>" +
      esc(
        [
          this.gestures[r.gesture],
          r.name,
          r.enabled ? "Enabled" : "Disabled",
          ...(r.actions?.map((a) => a.name || this.describeAction(a)) || [
            r.animation || r.response?.effect,
          ]),
          ...(r.conditions || []).map((x) => x.name || this.resource(x.source)),
        ].join(" · "),
      ) +
      "</li>";
    html +=
      "<h3>Incoming assignments</h3><ul>" +
      incoming.map(show).join("") +
      "</ul><h3>Will replace</h3>" +
      (replaced.length
        ? "<ul>" + replaced.map(show).join("") + "</ul>"
        : "<p>No existing assignments.</p>");
    if (allGestures)
      html +=
        "<p>Unassigned source gestures will clear the matching destination gestures.</p>";
    if (dest !== c.key && source.meter)
      html +=
        this.input(
          c,
          "meter",
          "Also replace switch-wide brightness meter settings",
          null,
          "checkbox",
          { on: update("meter") },
        ) +
        "<p>Applies to every paddle. External Home Assistant automations remain separate.</p>";
    const bundle = { rows: copy(incoming) };
    if (c.meter && source.meter) bundle.meter = copy(source.meter);
    const refs = new Map();
    // Only remap reference fields. A name or preset key may resemble an entity reference.
    const visit = (obj, domain = "") => {
      if (!obj || typeof obj !== "object") return;
      for (const [k, v] of Object.entries(obj)) {
        if (
          k === "source" &&
          (obj.trigger === "button" || (!obj.trigger && !obj.op))
        )
          continue;
        if (k === "targets" || k === "source") {
          const role =
            k === "source"
              ? ""
              : {
                  scene: "scene",
                  script: "script",
                  automation: "automation",
                  press: "button",
                  service: this.data.controls?.[obj.service]?.domain,
                }[obj.kind] || "light";
          const resolve = (id) => {
            refs.set(id, role);
            return c.map[id] || id;
          };
          obj[k] = Array.isArray(v) ? v.map(resolve) : resolve(v);
        } else visit(v);
      }
    };
    visit(bundle);
    const errors = [],
      warnings = new Set();
    if (!incoming.length) errors.push("No assignments available.");
    if (refs.size) html += "<h3>Review targets and conditions</h3>";
    for (const [id, role] of refs) {
      const r = this.data.resources[id],
        current = c.map[id] || id;
      if (!this.data.resources[current])
        errors.push("Remap missing reference " + id);
      html += this.picker(
        c.map,
        id,
        (r?.name || id) + " · " + (r?.entity || r?.domain || "missing"),
        role,
        role === "light",
        current,
        true,
      );
    }
    for (const row of bundle.rows) {
      row.button = button;
      if (!allGestures) row.gesture = c.to;
      if (
        !(this.data.gestures || Object.keys(this.gestures)).includes(
          row.gesture,
        )
      )
        errors.push("Unsupported gesture");
      if (button === "config" && row.gesture === "double")
        warnings.add("Firmware may clear notifications on this gesture.");
      for (const a of row.actions || [row]) {
        if (a.kind === "hold" && row.gesture !== "held")
          errors.push("Continuous dimming requires Hold.");
        if (
          a.kind === "vacation" &&
          (!this.eligible(dest) ||
            !["triple", "quadruple", "quintuple"].includes(row.gesture))
        )
          errors.push(
            "Guest Mode needs a compatible switch and a dedicated triple to quintuple tap.",
          );
        if (a.kind === "local")
          warnings.add(
            "Local behavior depends on the destination’s existing hardware settings.",
          );
        if (
          a.nativeMove &&
          !Object.values(devices).some(
            (d) =>
              d.proto === "mqtt" &&
              Object.values(d.hw).some(
                (x) => x.domain === "light" && x.ref === a.targets?.[0],
              ),
          )
        )
          errors.push(
            "Choose a Zigbee2MQTT dimmer endpoint for onboard dimming.",
          );
        if (a.animation && !this.library[a.animation])
          errors.push("Missing animation · " + a.animation);
        if (a.group) {
          const segments = source.groups[a.group];
          if (!segments?.length)
            errors.push("Missing source LED group · " + a.group);
          else if (
            JSON.stringify(this.s.groups[a.group]) !== JSON.stringify(segments)
          ) {
            warnings.add(
              "Using individual LEDs " +
                segments.join(", ") +
                " for " +
                a.group +
                " to preserve its layout.",
            );
            a.leds = copy(segments);
            delete a.group;
          }
        }
        if ((a.response || a.animation) && !this.d.ready)
          warnings.add(
            "LED commands are currently unavailable. Check the adapter before testing.",
          );
      }
    }
    const preview = copy(this.s);
    for (const k of ["buttons", "rules"]) {
      preview[k] = preview[k].filter(
        (r, i) => !replaced.includes(this.s[k][i]),
      );
      preview[k].push(
        ...bundle.rows.filter((r) =>
          k === "buttons" ? !!r.actions : !r.actions,
        ),
      );
    }
    if (bundle.meter) preview.meter = bundle.meter;
    html += [...warnings, ...new Set(errors)]
      .map((m) => '<p class="warn">' + esc(m) + "</p>")
      .join("");
    return (
      html +
      '<p>Copies are independent. Saved animations remain shared. Save activates the draft. No physical settings change.</p><div class="row">' +
      close +
      (errors.length
        ? ""
        : this.btn(
            "Copy to draft",
            async () => {
              const revision = this.data.revision,
                snapshot = JSON.stringify([this.cfg, c]);
              if (
                !confirm(
                  "Copy to " +
                    label +
                    " and replace " +
                    replaced.length +
                    " existing assignments in the draft?",
                )
              )
                return;
              await this.api("validate", {
                config: {
                  ...this.cfg,
                  switches: { ...this.cfg.switches, [dest]: preview },
                },
              });
              if (
                this.buttonCopy !== c ||
                this.key !== dest ||
                this.physicalButton !== button ||
                this.data.revision !== revision ||
                JSON.stringify([this.cfg, c]) !== snapshot
              )
                throw Error("Settings changed. Review the copy again.");
              this.cfg.switches[dest] = preview;
              this.buttonCopy = null;
              this.tap = allGestures ? incoming[0].gesture : c.to;
              this.mark();
              this.draw();
              this.say("Copied to draft. Save to activate.");
            },
            "primary",
          )) +
      "</div></div>"
    );
  }
  buttons() {
    this.physicalButton ??= "up";
    this.tap ??= "single";
    const button = this.physicalButton,
      gesture = this.tap,
      list = this.s.buttons;
    const match = (r) => r.button === button && r.gesture === gesture;
    const set = (k) => (v) => {
      this[k] = v;
      this.draw();
    };
    const mapped = list.map((b, i) => [b, i]).filter(([b]) => match(b));
    const rules = this.s.rules.filter(
      (r) => r.trigger === "button" && match(r),
    );
    const nav = this.input(
      this,
      "physicalButton",
      "Physical button",
      this.paddles,
      "text",
      { on: set("physicalButton") },
    );
    const slots = Object.entries(this.gestures)
      .map(([k, v]) => {
        const actions = [
          ...list,
          ...this.s.rules.filter((x) => x.trigger === "button"),
        ].filter((r) => r.button === button && r.gesture === k);
        return this.btn(
          v +
            (actions.some((x) =>
              x.actions?.some((a) => a.legacyTargets?.length),
            )
              ? " · Review targets"
              : "") +
            (actions.some((x) => x.enabled)
              ? this.data.vacation[this.key]
                ? " · Guest Mode"
                : " ✓"
              : actions.length
                ? " · disabled"
                : ""),
          () => set("tap")(k),
          k === gesture ? "on" : "",
        );
      })
      .join("");
    const add = (kind) =>
      this.edit(
        kind === "led" ? "Add LED response" : "Add action",
        () =>
          list.push({
            button,
            gesture,
            name: title(button) + " · " + this.gestures[gesture],
            enabled: true,
            actions: [
              kind === "led"
                ? { kind, leds: [...all], response: blank() }
                : { kind },
            ],
          }),
        "primary",
      );
    return (
      `<div class="card"><div class="button-preview">${this.switchArt("gesture", set("physicalButton"))}<div>${nav}<p>Simulated response for this gesture. A meter uses current brightness or a representative level. Hardware testing is separate.</p></div></div><h3>Gesture</h3><div class="slots">${slots}</div><small>✓ Enabled · drafts stay in place as you switch gestures.</small>${this.data.vacation[this.key] ? "<p>Guest Mode temporarily suspends enabled gestures. Restore smart operation on the Guest Mode page.</p>" : ""}${button === "config" && gesture === "double" ? '<p class="warn">Firmware may clear notifications on this gesture.</p>' : ""}</div>` +
      this.sharing("button", this.copyButtonPanel("control")) +
      this.copyButtonPanel() +
      mapped
        .map(
          ([b, i]) =>
            `<div class="card">${this.input(b, "name", "Assignment name")}${this.check(b, "enabled", "Enabled")}${this.conditions(b)}<hr><h3>Actions · in order</h3>${b.actions.map((a, j) => this.action(a, j, b.actions, b)).join("")}<div class="row">${this.edit("Add action", () => b.actions.push({ kind: "on" }))}${this.edit("Add LED response", () => b.actions.push({ kind: "led", leds: [...all], response: blank() }))}</div><hr><div class="row">${this.btn(
              "Test saved gesture",
              async () => {
                if (this.dirty) throw Error("Save changes first");
                if (confirm("Run this gesture now?"))
                  await this.api("test", { index: i });
              },
            )}${this.remove("Delete assignment", b.name + " and its actions", () => list.splice(i, 1))}</div></div>`,
        )
        .join("") +
      (!mapped.length
        ? '<div class="card"><h2>' +
          this.gestures[gesture] +
          '</h2><p>Choose an action or display an LED response. Add optional conditions to control when it runs.</p><div class="row">' +
          add("on") +
          add("led") +
          "</div></div>"
        : "") +
      rules
        .map((r) =>
          this.section(
            "linked" + this.ci++,
            this.notificationTitle(r, this.s.rules.indexOf(r)),
            (r.enabled
              ? this.data.vacation[this.key]
                ? "Paused by Guest Mode"
                : "Enabled"
              : "Disabled") +
              " · " +
              (this.library[r.animation]?.title ||
                r.animation ||
                r.response.effect),
            this.notification(r, this.s.rules.indexOf(r)),
          ),
        )
        .join("")
    );
  }

  bindHelp() {
    const root = this.root;
    const hide = () =>
      root.querySelectorAll(".tip").forEach((t) => (t.hidden = true));
    this.scroller.onkeydown = (e) => {
      if (e.key === "Escape") hide();
    };
    this.scroller.onpointerdown = (e) => {
      if (!e.target.closest(".info,.tip")) hide();
    };
    for (const button of root.querySelectorAll(".info")) {
      const tip = button.nextElementSibling;
      const show = () => {
        hide();
        tip.hidden = false;
        const r = button.getBoundingClientRect(),
          panel = this.getBoundingClientRect();
        const bottom =
          Math.min(
            innerHeight,
            root.querySelector(".tools").getBoundingClientRect().top,
          ) - 6;
        const top = Math.max(
          6,
          panel.top,
          root.querySelector("header").getBoundingClientRect().bottom,
        );
        let below = bottom - r.bottom,
          above = r.top - top;
        tip.style.maxHeight = Math.max(56, Math.max(above, below) - 5) + "px";
        tip.style.left =
          Math.max(
            panel.left + 6,
            Math.min(
              r.left,
              Math.min(panel.right, innerWidth) - tip.offsetWidth - 8,
            ),
          ) + "px";
        tip.style.top =
          (below >= tip.offsetHeight + 4 || below >= above
            ? r.bottom + 3
            : r.top - tip.offsetHeight - 3) + "px";
      };
      button.onpointerenter = (e) => {
        if (e.pointerType === "mouse") show();
      };
      button.onpointerleave = () => {
        if (root.activeElement !== button) tip.hidden = true;
      };
      button.onfocus = show;
      button.onclick = show;
      button.onblur = () => (tip.hidden = true);
    }
    this.scroller.onscroll = hide;
  }
  info(text) {
    const id = "info" + this.ci++;
    return `<button type="button" class="info" aria-label="More information" aria-describedby="${id}">ⓘ</button><span hidden role="tooltip" id="${id}" class="tip">${esc(text)}</span>`;
  }
  brightnessHelp() {
    return (
      "Group brightness" +
      this.info(
        "Choose what the meter shows when lights differ. For 20%, 50% and 80%, First uses the first available light (20%), Mean the average (50%), Minimum the dimmest (20%) and Maximum the brightest (80%). Dimmable lights that are off count as zero. Missing, unavailable and non-dimmable readings are skipped.",
      )
    );
  }
  meterSettings() {
    const m = this.s.meter || { mode: "button", targets: [] };
    const adopt = () => {
      m.aggregate ??= "mean";
      m.indicator ??= 80;
      m.timeout ??= 3;
      this.s.meter = m;
      this.mark();
      this.draw();
    };
    const choices = {
      button: "Only button brightness controls",
      any: "Brightness changes from any source",
      automation: "Home Assistant automation",
      off: "Disabled",
    };
    let body = this.input(m, "mode", "Respond to", choices, "text", {
      on: (v) => {
        m.mode = v;
        adopt();
      },
    });
    if (!this.s.meter)
      body +=
        this.btn("Customize meter settings", adopt) +
        "<p>Uses your existing per-gesture intensity, linger and aggregation until customized.</p>";
    else if (m.mode !== "off") {
      if (m.mode === "automation") {
        body +=
          '<p>Save this mode before importing the blueprint. In Home Assistant, select Create automation, choose this blueprint and select the same switch. Use one automation per switch. Its settings control external reports. The controls below apply to paddle feedback.</p><a target="_blank" rel="noopener" href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fdanupshaw%2FFlicker-Fox%2Fblob%2Fmain%2Fcustom_components%2Fflicker_fox%2Fblueprints%2Fbrightness_meter.yaml">Import brightness automation</a>';
      }
      if (m.mode === "any") {
        const sets = [
          ...new Set(
            this.s.buttons.flatMap((b) =>
              b.actions
                .filter(
                  (a) => ["hold", "step"].includes(a.kind) && a.targets?.length,
                )
                .map((a) => JSON.stringify(a.targets)),
            ),
          ),
        ];
        body +=
          "<p>Monitor these lights even when changed by voice, an app or another automation. The selected lights form one stable group. A held paddle temporarily follows its own targets.</p>" +
          this.targets(m, "light", false);
        if (sets.length === 1 && !m.targets.length)
          body += this.edit(
            "Use button brightness targets",
            () => (m.targets = JSON.parse(sets[0])),
          );
      }
      body +=
        this.brightnessHelp() +
        this.input(
          m,
          "aggregate",
          "",
          {
            mean: "Mean · average available lights",
            min: "Minimum · dimmest",
            max: "Maximum · brightest",
            first: "First available light",
          },
          "text",
          { default: "mean" },
        ) +
        this.color(m, "color", "Meter color") +
        this.slide(
          m,
          "indicator",
          "Maximum indicator intensity",
          0,
          100,
          80,
          1,
          "%",
        ) +
        this.slide(m, "timeout", "Linger · seconds", 1, 60, 3) +
        "<p>These settings apply across this switch. Change lamp adjustment speed in Button Manager.</p>";
    }
    return this.section(
      "meter",
      "Brightness Meter Settings",
      choices[m.mode],
      body,
    );
  }
  led() {
    let s = this.s;
    s.echo ??= { targets: [] };
    return (
      `<div class="hero">${this.switchArt()}<div><h2>Seven segments</h2><p>LED 1 is at the bottom. Reserved segments stay available to household status and alerts at priority 90 or higher.</p>${this.btn("Create notification", () => this.go(4), "primary")}</div></div>` +
      this.meterSettings() +
      this.individual() +
      this.section(
        "reserve",
        "Reserved LEDs",
        s.reserved.join(", ") || "None",
        "<p>Reservations block temporary effects below priority 90, including animations, notifications and brightness feedback. They also apply within groups. Persistent indicators and requests at 90 or higher compete by priority. When an override ends, the current winning display returns.</p>" +
          this.dots(s.reserved) +
          this.check(s, "global", "Receive broadcasts from other switches") +
          "<p>For example: Reserve LED 7 for a door lock, then assign its status separately in LED Bar Automations &amp; Notifications. Routine brightness feedback can still use LEDs 1–6.</p>",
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
              `<h3>${esc(n)}</h3>${this.dots(v)}${this.remove(
                "Delete group",
                n,
                () => delete s.groups[n],
                () => this.referenced("group", n),
              )}<hr>`,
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
    if (
      n in list ||
      Object.values(list).some((v) => v?.title === n) ||
      n === "__proto__" ||
      n.length > 100
    )
      throw Error("Choose a unique name");
    return n;
  }
  names() {
    return Object.fromEntries(
      Object.entries(this.library).map(([k, a]) => [k, a.title || k]),
    );
  }
  nativeSpeeds(a) {
    if (
      !/^(?:(?:slow|fast|medium)_(?:rising|falling|blink|siren|chase)|chase)$/.test(
        a.effect,
      )
    )
      return null;
    return a.effect.endsWith("siren")
      ? { slow: "Slow", fast: "Fast" }
      : { slow: "Slow", medium: "Normal", fast: "Fast" };
  }
  firmwareRate(a) {
    return (
      a.variant || (a.effect === "chase" ? "medium" : a.effect.split("_")[0])
    );
  }
  speedKind(a) {
    if (a.effect === "scanner") return "discrete";
    return [
      "sequence",
      "colors",
      "northern_lights",
      "fill_up",
      "fill_down",
    ].includes(a.effect) ||
      (a.effect === "echo" && a.mode === "rotate")
      ? "variable"
      : "fixed";
  }
  overrides(r, status = false) {
    const a = this.library[r.animation];
    if (!a) return "";
    let html =
      "<p>Unchecked values follow Animation Studio. Clear a check to reset that value.</p>";
    if (this.nativeSpeeds(a)) {
      html += this.input(
        { on: !!r.overrides?.variant },
        "on",
        "Override firmware speed · " + this.firmwareRate(a),
        null,
        "checkbox",
        {
          on: (v) => {
            if (v) (r.overrides ??= {}).variant = this.firmwareRate(a);
            else delete r.overrides.variant;
            this.mark();
            this.draw();
          },
        },
      );
      if (r.overrides?.variant) html += this.nativeSlider(r.overrides, a);
    }
    for (const [k, label] of Object.entries({
      level: "Intensity",
      color: "Color",
      seconds: "Duration",
      speed: "Speed",
    })) {
      if (
        (k === "speed" && this.speedKind(a) === "fixed") ||
        (k === "color" &&
          ["sequence", "echo", "off", "aurora"].includes(a.effect)) ||
        (k === "seconds" && status)
      )
        continue;
      let on = r.overrides?.[k] != null;
      html += this.input(
        { on },
        "on",
        "Override " + label + " · " + (a[k] ?? 1),
        null,
        "checkbox",
        {
          on: (v) => {
            if (v) (r.overrides ??= {})[k] = a[k] ?? 1;
            else delete r.overrides[k];
            this.mark();
            this.draw();
          },
        },
      );
      if (on)
        html +=
          k === "color"
            ? this.color(r.overrides, k)
            : k === "speed" && this.speedKind(a) === "discrete"
              ? this.nativeSlider(r.overrides, a)
              : k === "speed"
                ? this.slide(r.overrides, k, label, 0.25, 4, 1, 0.25)
                : k === "seconds"
                  ? this.slide(
                      r.overrides,
                      k,
                      "Seconds · 0 until stopped",
                      0,
                      482400,
                      5,
                    )
                  : this.slide(r.overrides, k, label, 0, 100, 70);
    }
    return this.section(
      "limits" + this.ci++,
      "Playback overrides",
      Object.keys(r.overrides || {}).join(", ") || "Using saved defaults",
      html,
    );
  }
  selectAnimation(r, notification = false) {
    const options = this.names();
    if (notification)
      return this.input(
        r,
        "animation",
        "Response",
        { "": "Configure effect", ...options },
        "text",
        { on: (v) => this.useAnimation(r, v) },
      );
    return this.input(r, "animation", "Saved animation", options, "text", {
      on: (v) => this.useAnimation(r, v),
    });
  }
  useAnimation(r, v) {
    r.animation = v;
    delete r.overrides;
    if (v && !r.group) r.leds = [...(this.library[v].segments || all)];
    if (!v) r.response ??= blank();
    this.mark();
    this.draw();
  }
  nativeSlider(o, a) {
    let scanner = a.effect === "scanner",
      k = scanner ? "speed" : "variant";
    const names = scanner
        ? ["Slow", "Normal", "Fast"]
        : Object.values(this.nativeSpeeds(a)),
      values = scanner ? [0.5, 1, 2] : Object.keys(this.nativeSpeeds(a));
    const selected = Math.max(
      0,
      values.indexOf(o[k] ?? (scanner ? 1 : this.firmwareRate(a))),
    );
    const text = (i) => names[i] + " · " + (i + 1) + " of " + names.length;
    const id = this.bind((el) => {
      let i = +el.value;
      o[k] = values[i];
      el.nextElementSibling.textContent = text(i);
      this.mark();
      this.animate();
    });
    return `<label>Whole-bar firmware speed<input aria-label="Firmware speed" data-change="${id}" type="range" min="0" max="${values.length - 1}" step="1" value="${selected}"><span>${text(selected)}</span></label>`;
  }
  timing(a, effect = a.effect) {
    let speed = "";
    if (this.nativeSpeeds(a) || effect === "scanner")
      speed = this.nativeSlider(a, a);
    else if (
      [
        "sequence",
        "colors",
        "northern_lights",
        "fill_up",
        "fill_down",
      ].includes(effect) ||
      (effect === "echo" && a.mode === "rotate")
    )
      speed =
        this.slide(a, "speed", "Playback speed", 0.25, 4, 1, 0.25, "×") +
        "<p>Slow to fast · 2× halves step times without changing total duration.</p>";
    else
      speed =
        "<p>This display has no adjustable motion. For timed steps, choose Create custom animation. Duration controls when playback ends.</p>";
    return (
      this.slide(a, "level", "Intensity", 0, 100, 70, 1, "%") +
      speed +
      this.input(
        { always: a.seconds === 0 },
        "always",
        "Continuous · until stopped",
        null,
        "checkbox",
        {
          on: (v) => {
            a.seconds = v ? 0 : 5;
            this.mark();
            this.draw();
          },
        },
      ) +
      (a.seconds === 0
        ? ""
        : this.slide(a, "seconds", "Duration · seconds", 1, 482400, 5, 1, "s"))
    );
  }
  settings(a, studio = false, one = false, locked = false) {
    const effects = [
      ...(one ? this.data.pixel : this.data.bar),
      "echo",
      "sequence",
      "scanner",
      "wiggle",
      "colors",
      "northern_lights",
      "fill_up",
      "fill_down",
    ];
    let out = locked
      ? "<p>Onboard effect · " + esc(title(a.effect)) + "</p>"
      : this.input(a, "effect", "Effect", effects, "text", {
          on: (v) => {
            a.effect = v;
            delete a.variant;
            a.speed = 1;
            if (v === "sequence")
              a.frames ??= [
                {
                  leds: [1],
                  color: a.color,
                  level: 100,
                  time: 1,
                  effect: "solid",
                },
              ];
            this.mark();
            this.draw();
          },
        });
    if (!["echo", "sequence", "aurora", "off"].includes(a.effect))
      out += this.color(a, "color");
    out +=
      studio === null
        ? this.slide(a, "level", "Intensity", 0, 100, 70, 1, "%")
        : this.timing(a);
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
                this.remove("Remove swatch", "swatch " + (i + 1), () =>
                  a.palette.splice(i, 1),
                ),
            )
            .join("") +
          this.edit("+ Swatch", () => {
            (a.palette ??= []).push("#ee9911");
          });
      } else out += this.targets(a, "light", a.mode !== "manual");
      out +=
        "<p>For a continuous mirror use a status rule while the source is on. For a temporary preview use a state change to on.</p>";
    }

    if (["colors", "northern_lights"].includes(a.effect)) {
      const colors =
        a.shades ||
        (a.effect === "colors"
          ? ["#005aff", "#ffee00", "#00dd88", "#ff3000", "#8a00ff", "#00edff"]
          : ["#00bfff", "#343aff", "#b100ff", "#1c42ff", "#00aacc", "#07ff55"]);
      out += this.section(
        "shades" + this.ci++,
        "Additional colors",
        "Six palette colors",
        colors
          .map((c, i) =>
            this.color(colors, i, "Color " + (i + 2), null, () => {
              a.shades = colors;
              this.mark();
            }),
          )
          .join(""),
      );
    }
    if (a.effect === "sequence") {
      out += this.input(
        a,
        "repeat",
        "Repeat sequence · otherwise hold final step",
        null,
        "checkbox",
        { default: true },
      );
      out +=
        "<p>A sequence plays timed steps in order. Choose LEDs from bottom to top. Short steps may be skipped to limit radio traffic.</p>";
      out +=
        a.frames
          .map((f, i) =>
            this.section(
              "frame" + this.ci++,
              "Step " + (i + 1),
              "LEDs " +
                f.leds.join(", ") +
                " · " +
                (f.effect || "solid") +
                " · " +
                (f.time ?? 0.5) +
                " s",
              this.dots(f.leds) +
                this.color(f, "color") +
                this.slide(f, "level", "Step intensity", 0, 100, 100, 1, "%") +
                this.num(f, "time", "Step time · seconds", 0.25, 300, 0.5) +
                this.input(
                  f,
                  "effect",
                  "Step effect",
                  this.data.pixel,
                  "text",
                  { default: "solid" },
                ) +
                this.remove("Delete step", "step " + (i + 1), () =>
                  a.frames.splice(i, 1),
                ),
              true,
            ),
          )
          .join("") +
        this.edit("Add step", () =>
          a.frames.push({
            leds: [1],
            color: a.color,
            level: 100,
            time: 1,
            effect: "solid",
          }),
        );
    }
    return out;
  }
  notificationTitle(r, i) {
    const name = r.name?.trim();
    return (
      "Notification " +
      (i + 1) +
      (name && !/^Notification \d+$/.test(name) ? " — " + name : "")
    );
  }
  notification(r, i) {
    const list = this.s.rules;
    let leds = r.group ? this.s.groups[r.group] || [] : r.leds;
    let out =
      this.input(
        { name: /^Notification \d+$/.test(r.name) ? "" : r.name },
        "name",
        "Notification name",
        null,
        "text",
        {
          on: (name) => {
            r.name = name.trim() ? name : "Notification " + (i + 1);
            this.mark();
            const header = this.root.activeElement
              ?.closest("details")
              ?.querySelector("summary");
            if (header)
              header.firstChild.textContent = this.notificationTitle(r, i);
          },
        },
      ) +
      this.check(r, "enabled", "Enabled") +
      "<h3>1 · When this happens</h3>" +
      this.input(r, "trigger", "Trigger", {
        status: "Persistent · while state matches",
        change: "Temporary · state changes to",
        event: "Home Assistant event",
        enter: "Zone occupancy increases",
        leave: "Zone occupancy decreases",
        button: "Switch gesture",
      });
    out +=
      r.trigger === "event"
        ? this.input(r, "event", "Event type")
        : r.trigger === "button"
          ? this.gesture(r)
          : this.picker(
              r,
              "source",
              "Source",
              ["enter", "leave"].includes(r.trigger) ? "zone" : "",
            ) +
            (["status", "change"].includes(r.trigger)
              ? this.input(r, "state", "State · e.g. on, locked, home")
              : "");
    out +=
      "<hr><h3>2 · If these conditions are met</h3>" +
      this.conditions(r) +
      "<hr><h3>3 · Display this LED response</h3>" +
      this.group(r) +
      (r.group
        ? ""
        : "<p>Select all seven for the whole bar, or tap individual LEDs. LED 1 is at the bottom.</p>" +
          this.dots(r.leds));
    out +=
      this.selectAnimation(r, true) + this.overrides(r, r.trigger === "status");
    if (!r.animation)
      out += this.settings(
        r.response,
        r.trigger === "status" ? null : false,
        leds.length < 7,
      );
    out +=
      this.slide(r, "priority", "Priority", 0, 100, 40) +
      "<p>Higher values win on shared LEDs. " +
      (r.trigger === "status"
        ? "This indicator stays active while the state matches."
        : "After the duration ends the current lower-priority display returns.") +
      "</p>" +
      (r.trigger === "status"
        ? ""
        : this.check(r, "broadcast", "Also send to opted-in switches"));
    return (
      out +
      '<div class="row">' +
      this.test(
        r.animation
          ? { ...this.library[r.animation], ...r.overrides }
          : r.response,
        leds,
      ) +
      this.btn("Share notification", () =>
        this.automationDialog(this.exportAutomation([], [r])),
      ) +
      this.edit("Duplicate notification", () =>
        list.splice(i + 1, 0, copy(r)),
      ) +
      this.remove("Delete notification", r.name, () => list.splice(i, 1)) +
      "</div>"
    );
  }
  rules() {
    let list = this.s.rules;
    return (
      this.sharing("notification") +
      "<p>Home Assistant states and events can light the bar without a button press. Use persistent status for an open door or a temporary effect for an arrival.</p>" +
      list
        .map((r, i) =>
          this.section(
            "rule" + i,
            this.notificationTitle(r, i),
            (r.enabled
              ? this.data.vacation[this.key]
                ? "Paused by Guest Mode"
                : "Enabled"
              : "Disabled") +
              " · " +
              (r.source ? this.resource(r.source) : r.trigger) +
              " → " +
              (this.library[r.animation]?.title ||
                r.animation ||
                r.response.effect) +
              " · " +
              (r.group || "LEDs " + r.leds.join(", ")),
            this.notification(r, i),
            true,
          ),
        )
        .join("") +
      this.edit(
        "Add notification",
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
  individual() {
    const a = (this.sample ??= {
      effect: "individual",
      seconds: 10,
      pixels: [
        "#ff0000",
        "#ff9000",
        "#ffee00",
        "#00ee44",
        "#00cdf0",
        "#0033ff",
        "#ad11ff",
      ].map((color) => ({ on: true, color, level: 60 })),
    });
    const fields = a.pixels
      .map(
        (x, i) =>
          `<div class="card">${this.input(
            x,
            "on",
            "LED " + (i + 1),
            null,
            "checkbox",
            {
              on: (v) => {
                x.on = v;
                this.animate();
              },
            },
          )}${this.color(x, "color", "Color " + (i + 1), null, () => this.animate())}${this.slide(x, "level", "Intensity " + (i + 1), 0, 100, 60, 1, "%", true)}</div>`,
      )
      .join("");
    return this.section(
      "individual",
      "Individual LED Testing",
      "Seven temporary colors · no saved settings change",
      `<div class="hero sample">${this.switchArt()}<div><h3>Combined preview</h3><p>Adjacent colors may blend through the diffuser. Tests expire automatically.</p>${this.slide(a, "seconds", "Duration", 1, 120, 10, 1, "s", true)}</div></div><div class="grid">${fields}</div><div class="row">${this.test(a)}${this.btn("Stop test", () => this.api("stop"))}${this.btn("Restore normal LEDs", () => this.api("restore_display"))}</div><p>Restore clears the test and meter. Household notifications continue.</p>`,
    );
  }

  test(a, leds = all) {
    return this.btn("Test on switch", async () => {
      if (
        confirm(
          "Show this effect on " +
            this.d.name +
            " for " +
            Math.min(120, a.seconds || 10) +
            " seconds?",
        )
      ) {
        await this.api("preview", { animation: a, leds });
        this.say("Preview requested · check the physical switch");
      }
    });
  }
  segmentDefaults(a) {
    return this.dots(a.segments || [...all], (v) => (a.segments = v));
  }
  softwareCopy(a) {
    const n = this.name("Animation", this.library);
    if (!n) return false;
    const frames = [];
    const add = (leds, level, time) =>
      frames.push({ leds, level, time, effect: "solid", color: a.color });
    if (a.effect === "wiggle" || a.effect === "open_close") {
      for (const width of [0, 1, 2, 3, 2, 1])
        add(
          all.filter((i) => Math.abs(4 - i) <= width),
          100,
          1.6,
        );
    } else if (a.effect === "pulse") {
      for (const level of [15, 65, 100, 45, 20]) add([...all], level, 0.7);
    } else {
      add([...all], 100, 1);
      add([...all], 20, 1);
    }
    this.cfg.animations[n] = {
      effect: "sequence",
      frames,
      speed: 1,
      color: a.color,
      level: a.level,
      seconds: Math.max(
        a.seconds,
        Math.ceil(frames.reduce((r, f) => r + f.time, 0)),
      ),
      segments: [...(a.segments || all)],
    };
    if (!a.seconds) this.cfg.animations[n].seconds = 0;
    this.choice = n;
  }
  studio() {
    const library = this.library;
    if (!library[this.choice]) this.choice = "KITT Scanner";
    const key = this.choice,
      a = library[key],
      builtin = this.data.builtins[key],
      edited = Object.hasOwn(this.cfg.animations, key);
    const firmware =
      builtin &&
      !["echo", "colors", "northern_lights", "fill_up", "fill_down"].includes(
        builtin.effect,
      );
    const type = firmware
      ? "Firmware effect · runs inside the switch. Edit its settings or create a custom sequence."
      : builtin
        ? "Flicker Fox built-in · restore the supplied definition at any time."
        : "User animation · editable independently.";
    this.preview = a;
    const controls =
      this.input(this, "choice", "Animation", this.names(), "text", {
        on: (v) => {
          this.choice = v;
          this.draw();
        },
      }) +
      '<div class="row">' +
      this.edit(
        "Edit animation",
        () => {
          this.cfg.animations[key] ??= copy(a);
          this.editing = key;
          requestAnimationFrame(() =>
            this.root
              .querySelector(".editor")
              ?.scrollIntoView({ block: "start" }),
          );
        },
        "primary",
      ) +
      this.edit("Duplicate animation", () => {
        const n = this.name("Animation", library);
        if (!n) return false;
        this.cfg.animations[n] = { ...copy(a), title: n };
        this.choice = this.editing = n;
      }) +
      (this.speedKind(a) === "fixed" &&
      !this.nativeSpeeds(a) &&
      a.effect !== "echo"
        ? this.edit("Create adjustable sequence", () => this.softwareCopy(a)) +
          "<p>Optional software approximation · paced steps need more radio commands. Use native playback for smooth firmware timing.</p>"
        : "") +
      this.edit("Create custom animation", () => {
        const n = this.name("Animation", library);
        if (!n) return false;
        this.cfg.animations[n] = {
          ...blank(),
          effect: "sequence",
          frames: [{ leds: [1], color: "#ff2200", level: 100 }],
        };
        this.choice = this.editing = n;
      }) +
      "</div>";
    let editor = "";
    if (edited) {
      editor =
        '<div class="card editor"><h2>Edit animation</h2>' +
        (!builtin
          ? this.input(a, "title", "Animation name", null, "text", {
              default: key,
            })
          : "") +
        "<p>Speed controls movement. Duration controls when the previous display returns. Physical tests use the current draft for up to 120 seconds.</p>" +
        this.settings(a, true, false, firmware) +
        this.section(
          "segments" + key,
          "Default segments",
          "LEDs " + (a.segments || all).join(", "),
          (this.s
            ? this.input(
                { group: "" },
                "group",
                "Use LED group",
                {
                  "": "Choose a group",
                  ...Object.fromEntries(
                    Object.keys(this.s.groups).map((n) => [n, n]),
                  ),
                },
                "text",
                {
                  on: (n) => {
                    if (n) {
                      a.segments = [...this.s.groups[n]];
                      this.mark();
                      this.draw();
                    }
                  },
                },
              )
            : "") +
            "<p>Groups are copied as segment numbers to keep the animation portable. New assignments start with this selection.</p>" +
            this.segmentDefaults(a),
        ) +
        (builtin
          ? this.remove(
              "Restore original",
              "the customization for " + key,
              () => delete this.cfg.animations[key],
            )
          : this.remove(
              "Delete animation",
              a.title || key,
              () => delete this.cfg.animations[key],
              () => this.referenced("animation", key),
            )) +
        "</div>";
    }
    return `<div class="hero">${this.switchArt()}<div><h2>${esc(a.title || key)}</h2><p>${type}</p><p>${a.level}% · ${a.seconds ? a.seconds + " s" : "Until stopped"} · ${this.nativeSpeeds(a) ? this.firmwareRate(a) + " firmware speed" : this.speedKind(a) === "fixed" ? "Fixed timing" : (a.speed || 1) + "×"}</p><div class="row">${this.d ? this.test(a, a.segments || all) + this.btn("Stop test animation", () => this.api("stop")) : ""}</div></div></div><div class="card">${controls}</div>${editor}<p>Preview loops for comparison. The physical bar can skip short frames to protect the network. Full-bar firmware effects may use a pulse on individual LEDs.</p>`;
  }
  switchArt(mode = "demo", choose = null) {
    const icon = (key) =>
      choose
        ? '<button type="button" class="part ' +
          key +
          (key === this.physicalButton ? " selected" : "") +
          '" aria-pressed="' +
          (key === this.physicalButton) +
          '" aria-label="' +
          esc(this.paddles[key]) +
          '" data-click="' +
          this.bind(() => choose(key)) +
          '"></button>'
        : '<span class="part ' + key + '"></span>';
    return (
      '<div class="switch physical" data-preview="' +
      mode +
      '" role="' +
      (choose ? "group" : "img") +
      '" aria-label="Inovelli ' +
      esc(this.d?.model || "switch") +
      ' illustration">' +
      Object.keys(this.paddles).map(icon).join("") +
      '<div class="strip">' +
      all.map((n) => '<i data-led="' + n + '"></i>').join("") +
      "</div></div>"
    );
  }
  async display() {
    const key = this.key;
    if (this.page !== 0 || !key || this.readingDisplay) return;
    this.readingDisplay = true;
    try {
      const values = await this.api("display");
      if (this.key === key && Array.isArray(values)) {
        this.physicalDisplay = { key, values, received: performance.now() };
        const status = this.root.querySelector(".live-source");
        if (status)
          status.textContent = !values.length
            ? "LED state unavailable"
            : values.some((x) => x.source === "commanded")
              ? "Commanded effect · inferred"
              : "State inferred from reported LED defaults";
      }
    } catch {
      this.physicalDisplay = null;
    } finally {
      this.readingDisplay = false;
    }
  }
  gestureDisplay() {
    const rows = this.s.buttons.filter(
      (b) => b.button === this.physicalButton && b.gesture === this.tap,
    );
    const responses = rows
      .flatMap((b) => b.actions)
      .flatMap((a) => {
        const segments = this.s.groups[a.group] || a.leds || all;
        if (a.kind === "led" || a.kind === "play") {
          const effect =
            a.kind === "led" ? a.response : this.library[a.animation];
          return effect
            ? [
                {
                  ...effect,
                  ...a.overrides,
                  segments,
                  priority: a.priority ?? 60,
                },
              ]
            : [];
        }
        if (
          ["step", "hold"].includes(a.kind) &&
          a.feedback !== false &&
          this.s.meter?.mode !== "off"
        ) {
          const states = (a.targets || [])
            .flatMap((ref) => {
              const entity = this.data.resources[ref];
              return entity
                ? [entity]
                : Object.values(this.data.resources).filter(
                    (r) => r.included?.includes(ref) && r.domain === "light",
                  );
            })
            .map((r) => this.h.states[r.entity])
            .flatMap((st) =>
              Array.isArray(st?.attributes?.entity_id)
                ? st.attributes.entity_id.map((id) => this.h.states[id])
                : [st],
            );
          const values = [
            ...new Map(
              states
                .filter(
                  (st) =>
                    st?.state === "on" || (!a.onlyOn && st?.state === "off"),
                )
                .map((st) => [
                  st.entity_id,
                  st.state === "off" ? 0 : st.attributes.brightness,
                ]),
            ).values(),
          ].filter(Number.isFinite);
          const meter = this.s.meter || {},
            mode = meter.aggregate || a.aggregate;
          const brightness = !values.length
            ? 0.55
            : (mode === "first"
                ? values[0]
                : mode === "min"
                  ? Math.min(...values)
                  : mode === "max"
                    ? Math.max(...values)
                    : values.reduce((x, y) => x + y, 0) / values.length) / 255;
          return [
            {
              effect: "meter",
              brightness,
              color: meter.color || "#ffffff",
              level: meter.indicator ?? a.indicator ?? 80,
              seconds: meter.timeout ?? a.timeout ?? 3,
              segments,
              priority: this.cfg.settings.feedback ?? 70,
            },
          ];
        }
        return [];
      });
    for (const r of this.s.rules.filter(
      (r) =>
        r.trigger === "button" &&
        r.button === this.physicalButton &&
        r.gesture === this.tap,
    )) {
      const effect = r.animation ? this.library[r.animation] : r.response;
      if (effect)
        responses.push({
          ...effect,
          ...r.overrides,
          segments: this.s.groups[r.group] || r.leds,
          priority: r.priority,
        });
    }
    return responses.sort((a, b) => b.priority - a.priority);
  }
  animate() {
    const preview = this.preview || blank();
    const now = performance.now();
    if (this.page === 0 && now - (this.displayAt || -3000) > 2000) {
      this.displayAt = now;
      this.display();
    }
    this.root.querySelectorAll(".strip").forEach((strip) => {
      const mode = strip.parentElement.dataset.preview;
      const live = this.physicalDisplay;
      const frames =
        mode === "gesture"
          ? this.gestureDisplay()
          : mode === "physical"
            ? (live?.key === this.key ? live.values : []).filter(
                (x) =>
                  x.remaining === null ||
                  x.remaining > (now - live.received) / 1000,
              )
            : [];
      strip.querySelectorAll("i").forEach((el, i) => {
        const a =
          mode === "gesture"
            ? frames.find((x) => x.segments.includes(i + 1))
            : mode === "physical"
              ? frames.find((x) => x.index === i + 1) ||
                frames.find((x) => x.index === 0)
              : strip.closest(".sample")
                ? this.sample
                : preview;
        if (!a) {
          el.style.background = "";
          el.style.opacity = "";
          el.style.boxShadow = "none";
          return;
        }
        const rate = this.nativeSpeeds(a)
          ? { slow: 0.5, medium: 1, fast: 2 }[this.firmwareRate(a)]
          : a.speed || 1;
        const elapsed =
          (now - (mode === "gesture" ? this.previewSince : 0)) / 1000;
        const t =
            (mode === "gesture" && a.seconds > 0
              ? elapsed % (a.seconds + 0.8)
              : elapsed) * rate,
          step = Math.floor(t * 2);
        let c = a.color,
          l = a.level / 100;
        if (a.segments && !a.segments.includes(i + 1)) l = 0;
        const pos = (k) => 6 - Math.abs(6 - ((k + 12) % 12));
        switch (a.effect) {
          case "meter":
            l *= Math.min(1, Math.max(0, a.brightness * 7 - i));
            break;
          case "individual": {
            const x = a.pixels[i];
            l = x.on ? x.level / 100 : 0;
            c = x.color;
            break;
          }
          case "fill_up":
          case "fill_down": {
            const n = Math.min(7, Math.floor((t % 6.5) / 0.65));
            if (i >= (a.effect === "fill_down" ? 7 - n : n)) l = 0;
            break;
          }
          case "northern_lights":
          case "colors": {
            const aurora = a.effect === "northern_lights";
            c = a.shades
              ? [c, ...a.shades][(i + Math.floor(t / (aurora ? 5 : 3))) % 7]
              : (aurora
                  ? [
                      c,
                      "#00bfff",
                      "#343aff",
                      "#b100ff",
                      "#1c42ff",
                      "#00aacc",
                      "#07ff55",
                    ]
                  : [
                      c,
                      "#005aff",
                      "#ffee00",
                      "#00dd88",
                      "#ff3000",
                      "#8a00ff",
                      "#00edff",
                    ])[(i + Math.floor(t / (aurora ? 5 : 3))) % 7];
            if (aurora) l *= 0.7 + 0.3 * Math.sin(t * 3);
            break;
          }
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
            l *= Math.abs(i - 3) <= 3 - Math.abs(3 - ((t * 4) % 6)) ? 1 : 0;
            break;
          case "sequence": {
            const cycle = a.frames.reduce((s, x) => s + (x.time ?? 0.5), 0);
            let elapsed =
              a.repeat === false ? Math.min(t, cycle - 0.00001) : t % cycle;
            const f = a.frames.find((x) => (elapsed -= x.time ?? 0.5) < 0);
            if (f?.effect === "off") l = 0;
            if (f?.effect?.includes("blink")) l *= Math.floor(t * 4) % 2;
            if (f?.effect === "pulse") l *= 0.5 + 0.5 * Math.sin(t * 5);
            if (!f) return;
            c = f.color;
            l *= f.leds.includes(i + 1) ? f.level / 100 : 0;
            break;
          }
          case "echo":
          case "aurora":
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
                  ? Math.floor(t * 2) % 2
                  : 0.55 + 0.45 * Math.sin(t * 5 - i * 0.2);
        }
        if (
          mode === "gesture" &&
          a.seconds > 0 &&
          elapsed % (a.seconds + 0.8) >= a.seconds
        )
          l = 0;
        el.style.background = l > 0 ? c : "";
        el.style.opacity = l > 0 ? Math.max(0.05, l) : 1;
        el.style.boxShadow = l > 0 ? "0 0 7px " + c : "none";
      });
    });
  }
  parameter(k, it) {
    const model = this.d.model,
      blue = model.startsWith("VZM"),
      redDim = model === "VZW31-SN";
    const raw = it.title.replace(/([a-z])([A-Z])/g, "$1 $2");
    const key = k.replace(/^parameter[0-9]+/, "");
    const labels = {
      outputs: "",
      outputmode: "Load output mode",
      switchtype: "Switch wiring type",
      smartbulbmode: "Smart Bulb Mode",
      localprotection: "Local protection",
      remoteprotection: "Remote protection",
      doubletapuptoparam55: "Enable upper double-tap level",
      doubletapdowntoparam56: "Enable lower double-tap level",
      brightnesslevelfordoubletapup: "Upper double-tap brightness",
      brightnesslevelfordoubletapdown: "Lower double-tap brightness",
    };
    const table = {
      dimmingspeedupremote: [
        1,
        "Sets how fast remote commands raise the dimmer level.",
      ],
      dimmingspeeduplocal: [
        2,
        "Sets how fast holding the upper paddle raises the wired dimmer level.",
      ],
      ramprateofftoonremote: [
        3,
        "Sets the fade from off to on for remote commands.",
      ],
      ramprateofftoonlocal: [4, "Sets the fade from off to on for local taps."],
      dimmingspeeddownremote: [
        5,
        "Sets how fast remote commands lower brightness.",
      ],
      dimmingspeeddownlocal: [
        6,
        "Sets how fast holding the lower paddle reduces the dimmer level.",
      ],
      ramprateontooffremote: [7, "Sets the fade to off for remote commands."],
      ramprateontoofflocal: [8, "Sets the fade to off for local taps."],
      minimumlevel: [9, "Sets the lowest usable dimming level for this load."],
      maximumlevel: [10, "Caps the dimming level of the wired load."],
      invertswitch: [
        11,
        "Reverses the paddle orientation for local operation.",
      ],
      autotimeroff: [
        12,
        "Automatically switches the load off after the configured interval.",
      ],
      defaultlevellocal: [13, "Sets the turn-on level for a local tap."],
      defaultlevelremote: [
        14,
        "Sets the level used by remote on commands without brightness.",
      ],
      stateafterpowerrestored: [
        15,
        "Determines how the physical load behaves when mains power returns.",
      ],
      loadlevelindicatortimeout: [
        17,
        "Controls how long the bar shows the switched load level.",
      ],
      activepowerreports: [
        18,
        "Sets the power change needed to send a new reading.",
      ],
      periodicpowerandenergyreports: [
        19,
        "Sets the interval between periodic reports. Short intervals add radio traffic.",
      ],
      activeenergyreports: [
        20,
        "Sets the energy change needed for a new consumption report.",
      ],
      acpowertype: [
        21,
        "Reports the supply arrangement detected by the device.",
      ],
      switchtype: [
        22,
        "Electrical setting. Select only the switch arrangement that matches the actual wiring, including any auxiliary switch.",
      ],
      quickstarttime: [
        23,
        "Controls the startup boost duration for a dimmable load.",
      ],
      quickstartlevel: [
        24,
        "Sets the temporary startup level for a dimmable load.",
      ],
      nonneutraloutput: [
        25,
        "Electrical setting. Changes the output limit in a non-neutral installation.",
      ],
      leadingtrailingedge: [
        26,
        "Electrical setting. Selects the dimming method required by the load.",
      ],
      internaltemperature: [
        32,
        "Reports the switch’s internal temperature, which can differ from room temperature.",
      ],
      overheat: [
        33,
        "Indicates whether thermal protection has been triggered.",
      ],
      buttondelay: [
        50,
        "The time allowed for additional taps. A very short delay can suppress multi-tap gestures.",
      ],
      devicebindnumber: [
        51,
        "Reports the number of device bindings stored by the switch.",
      ],
      smartbulbmode: [
        52,
        "Keeps power available to smart bulbs during paddle operation. Disabling it can interrupt their power.",
      ],
      doubletapuptoparam55: [
        53,
        "Enables the local upper double-tap action using the level in parameter 55.",
      ],
      doubletapdowntoparam56: [
        54,
        "Enables the local lower double-tap action using the level in parameter 56.",
      ],
      brightnesslevelfordoubletapup: [
        55,
        "Sets the upper double-tap level when parameter 53 is enabled. A relay in On/Off mode cannot dim a wired load.",
      ],
      brightnesslevelfordoubletapdown: [
        56,
        "Sets the lower double-tap level when parameter 54 is enabled. This is separate from software dimming in Button Manager.",
      ],
      ledcolorwhenon: [95, "Default bar color while the load is on."],
      ledcolorwhenoff: [96, "Default bar color while the load is off."],
      ledintensitywhenon: [97, "Default bar intensity while the load is on."],
      ledintensitywhenoff: [98, "Default bar intensity while the load is off."],
      ledbarscaling: [
        100,
        "Changes how load brightness is mapped onto the hardware indicator.",
      ],
      singletapbehavior: [
        120,
        "Selects how a single paddle tap operates the local output.",
      ],
      fantimermode: [
        121,
        "Selects the onboard fan timer behavior where supported.",
      ],
      auxswitchuniquescenes: [
        123,
        "Allows auxiliary taps to send events distinct from the main paddle.",
      ],
      bindingofftoonsynclevel: [
        125,
        "Controls level synchronization when a bound device turns on.",
      ],
      fancontrolmode: [
        130,
        "Sets how the configuration button controls a compatible alternate smart load.",
      ],
      lowlevelforfancontrolmode: [
        131,
        "Sets the low level sent to the alternate load.",
      ],
      mediumlevelforfancontrolmode: [
        132,
        "Sets the medium level sent to the alternate load.",
      ],
      highlevelforfancontrolmode: [
        133,
        "Sets the high level sent to the alternate load.",
      ],
      ledcolorforfancontrolmode: [
        134,
        "Selects the alternate control indicator color.",
      ],
      localprotection: [
        redDim ? 156 : 256,
        "Restricts operation of the physical load from the paddle. Check before relying on offline control.",
      ],
      remoteprotection: [
        redDim ? 157 : 257,
        "Restricts remote operation of the electrical output. This can prevent controller commands from taking effect.",
      ],
      outputmode: [
        blue ? 258 : 158,
        "Electrical setting. Chooses relay or dimmer operation where supported. The connected load must be suitable.",
      ],
      onoffledmode: [
        redDim ? 159 : 259,
        "Chooses one segment or the full bar for the onboard on/off indicator.",
      ],
      firmwareupdateinprogressindicator: [
        redDim ? 160 : 260,
        "Shows firmware update progress on the bar.",
      ],
      relayclick: [
        261,
        "Controls the audible relay indication on supported firmware.",
      ],
      doubletapclearnotifications: [
        redDim ? 162 : 262,
        "Allows a double tap on configuration to dismiss LED notifications.",
      ],
      fanledleveltype: [null, "Determines how the bar displays fan levels."],
      temperature: [null, "Latest ambient temperature reported by the device."],
      humidity: [null, "Latest relative humidity reading."],
      current: [null, "Present electrical current through the switch."],
      power: [null, "Instantaneous power drawn by the load."],
      voltage: [null, "Reported supply voltage."],
      energy: [null, "Cumulative energy consumed by the load."],
      led_effect: [
        null,
        "Last reported notification effect. Use LED Manager for commands.",
      ],
    };
    const m = key.match(/defaultled([1-7])(color|intensity)when(on|off)/);
    if (m) {
      const n = Number(m[1]),
        color = m[2] === "color",
        off = m[3] === "off";
      return [
        "P" +
          (60 + 5 * (n - 1) + (color ? 0 : 2) + (off ? 1 : 0)) +
          " · LED " +
          n +
          " " +
          m[2] +
          " · " +
          m[3],
        "Permanent " +
          m[2] +
          " for this segment while the load is " +
          m[3] +
          ". Temporary tests leave it unchanged.",
      ];
    }
    let row =
      table[key] ||
      (/doubletap|2xtap/.test(key) && /level|brightness/.test(key)
        ? table[
            key.includes("down")
              ? "brightnesslevelfordoubletapdown"
              : "brightnesslevelfordoubletapup"
          ]
        : null);
    if (row)
      return [
        (row[0] ? "P" + row[0] + " · " : "") + (labels[key] || raw),
        row[1],
      ];
    return [
      raw,
      it.domain === "update"
        ? "Shows installed firmware and available update information."
        : it.domain === "light"
          ? "Reports the switch output independently of lights controlled by gestures."
          : /effect/.test(k)
            ? "Shows the last reported LED effect. Use LED Manager to test effects."
            : it.writable
              ? "The adapter exposes this model-specific setting. Verify its behavior in the model guide before applying."
              : "Latest " + raw + " reading reported to Home Assistant.",
    ];
  }

  hardware() {
    const items = Object.entries(this.d.hw),
      groups = {
        "Smart bulbs & protection": [],
        "Advanced Electrical Settings": [],
        "Paddle response": [],
        "LED defaults": [],
        "Power & reporting": [],
        "Sensors & firmware": [],
        "Additional settings": [],
      };
    const pairs = { up: [], down: [] };
    for (const [k, it] of items) {
      const category = !it.writable
        ? "Sensors & firmware"
        : /led|strip/.test(k)
          ? "LED defaults"
          : /smartbulb|protection|invert/.test(k)
            ? "Smart bulbs & protection"
            : /dim|ramp|load|brightness|output|level|switchtype|powerrestore|poweron|neutral|wiring|relay|trailing|leading|minimum|maximum/.test(
                  k,
                )
              ? "Advanced Electrical Settings"
              : /tap|delay|button|aux/.test(k)
                ? "Paddle response"
                : /power|energy|restore|watt|report/.test(k)
                  ? "Power & reporting"
                  : "Additional settings";
      let [t, help] = this.parameter(k, it);
      const number =
        k.match(/^(?:p|parameter)?(53|54|55|56)/)?.[1] ||
        t.match(/^P(5[3-6]) /)?.[1] ||
        (/doubletap|2xtap/.test(k)
          ? /down/.test(k)
            ? /enable|toparam|tomin/.test(k)
              ? "54"
              : "56"
            : /enable|toparam|tomax/.test(k)
              ? "53"
              : "55"
          : null);
      if (number) {
        const up = ["53", "55"].includes(number),
          direction = up ? "upper" : "lower",
          level = up ? 55 : 56;
        t =
          "P" +
          number +
          " · " +
          (Number(number) < 55 ? "Enable " : "") +
          direction +
          " double-tap brightness";
        help =
          Number(number) < 55
            ? "Enables the local " +
              direction +
              " double tap using P" +
              level +
              "."
            : "Sets the local double-tap level when P" +
              (level - 2) +
              " is enabled. An on/off relay cannot dim the wired load.";
      }
      if (/aux.*(tap|scene)|unique.*aux/.test(k))
        help =
          "A compatible wired auxiliary switch provides another control location. Unique scenes (P123 where exposed) can distinguish remote taps from the main paddle. Button Manager handles primary paddle events. Distinct auxiliary scene numbers need a matching HA event automation. Verify the model and wiring first.";
      if (!it.writable) {
        if (/temperature/.test(k))
          help =
            "Temperature reported by the device. Internal heating may affect this reading.";
        else if (/humidity/.test(k))
          help = "Relative humidity measured by the switch.";
        else if (/energy/.test(k))
          help = "Accumulated electrical energy measured on the wired load.";
        else if (/power|watt/.test(k))
          help = "Electrical power reported for the attached load.";
      }
      if (it.writable && it.min != null && it.max != null)
        help += " Available range " + it.min + "–" + it.max + ".";
      if (
        it.writable &&
        (number || category === "Advanced Electrical Settings")
      )
        help +=
          " Electrical setting. Check wiring and load compatibility before applying.";
      const v = it.value;
      let body = `<strong>About this parameter</strong>${this.info(help)}<p>${esc(help)}</p><p data-reading="${esc(it.ref)}">${esc(v)} ${esc(it.unit_of_measurement)} ${esc(it.latest_version)}</p>`;
      if (it.writable && !["unavailable", "unknown"].includes(v)) {
        const a = { v: this.hardwareColorDraft?.get(k) ?? v };
        let choices =
          it.options || (it.domain === "switch" ? ["off", "on"] : null);
        let description =
          it.max === 101
            ? "101 inherits bar intensity."
            : it.max === 255 && /color/.test(k)
              ? "255 inherits individual LED color from the bar or selects white for the full bar."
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
        if (it.domain === "number" && /led.*color/.test(k) && it.max === 255) {
          body +=
            this.btn("Choose color", () => {
              this.colorDialog({}, "color", null, (color) => {
                const [r, g, b] = color.color
                  .slice(1)
                  .match(/../g)
                  .map((x) => parseInt(x, 16) / 255);
                const hi = Math.max(r, g, b),
                  lo = Math.min(r, g, b),
                  delta = hi - lo;
                if (!delta || delta / hi < 0.12) {
                  this.say(
                    "Use the White or Inherit control for this parameter.",
                  );
                  return;
                }
                const hue =
                  hi === r
                    ? (g - b) / delta
                    : hi === g
                      ? 2 + (b - r) / delta
                      : 4 + (r - g) / delta;
                (this.hardwareColorDraft ??= new Map()).set(
                  k,
                  Math.min(254, Math.round((((hue + 6) % 6) / 6) * 255)),
                );
              });
            }) +
            "<small>Preview a hue, then use Apply to send it to the switch.</small>";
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
      let box = this.section(
        "field" + it.ref,
        t,
        String(v) + " " + (it.unit_of_measurement || ""),
        body,
        false,
      );
      box = box.replace(
        "<small>",
        '<small data-reading="' + esc(it.ref) + '">',
      );
      if (number)
        pairs[["53", "55"].includes(number) ? "up" : "down"].push(box);
      else groups[category].push(box);
    }
    for (const dir of ["up", "down"])
      if (pairs[dir].length)
        groups["Advanced Electrical Settings"].unshift(
          this.section(
            "paired" + dir,
            dir === "up"
              ? "Upper double tap · P53 & P55"
              : "Lower double tap · P54 & P56",
            "Enable and set local brightness",
            pairs[dir].join(""),
          ),
        );
    return (
      `<p>${esc(this.d.model)} · Firmware ${esc(this.d.firmware)}. Only writable configuration entities are editable. Confirm the load and wiring before changing output settings.</p>` +
      Object.entries(groups)
        .map(([n, v]) =>
          this.section(
            "category2" + n,
            n,
            v.length
              ? v.length + " parameters"
              : "Unavailable through this adapter",
            '<div class="grid">' + v.join("") + "</div>",
            n === "Sensors & firmware",
          ),
        )
        .join("")
    );
  }
  async refreshGuest() {
    const state = await this.api("get");
    const changed =
      JSON.stringify(this.data.guest_versions || {}) !==
      JSON.stringify(state.guest_versions || {});
    for (const n of [
      "devices",
      "completed",
      "schedule",
      "vacation",
      "guest_versions",
    ])
      this.data[n] = state[n];
    if (changed) {
      this.guestKeys = [];
      this.guestForms = {};
      this.guest = { type: "manual" };
    }
    if (this.page === 7) {
      this.draw();
      if (changed)
        this.say(
          "Guest Mode changed. Review the current schedules before selecting switches.",
        );
    }
  }
  async physical(op, keys, options, title) {
    if (this.guestBusy)
      throw Error("Wait for the current Guest Mode operation.");
    if (this.dirty && op === "hardware") throw Error("Save changes first");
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
    let result;
    if (op !== "hardware" && this.page === 7) {
      this.guestBusy = new Map(
        keys.map((k) => [
          k,
          options.enable
            ? "Applying Guest Mode"
            : "Restoring previous settings",
        ]),
      );
      this.draw();
    }
    try {
      result = await this.api(op, {
        keys,
        confirmed: true,
        guest_versions: this.data.guest_versions || {},
        ...options,
      });
    } catch (err) {
      if (op !== "hardware") await this.refreshGuest();
      throw err;
    } finally {
      this.guestBusy = null;
      if (this.page === 7) this.draw();
    }
    if (op !== "hardware") {
      const applied = keys.filter((k) => !result[k]?.length);
      this.guestKeys = (this.guestKeys || []).filter(
        (k) => !applied.includes(k),
      );
      for (const k of applied) if (this.guestForms) delete this.guestForms[k];
    }
    if (this.dirty) {
      const state = await this.api("get");
      for (const k of [
        "devices",
        "guest_versions",
        "completed",
        "schedule",
        "vacation",
        "history",
        "backups",
      ])
        this.data[k] = state[k];
      this.draw();
    } else await this.load();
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
  guestPending(active) {
    return active
      ? "Schedule changes not yet applied"
      : "Pending changes — Guest Mode not yet enabled";
  }
  guestCard(k, d, status) {
    const records = this.data.vacation,
      s = this.data.schedule?.[k],
      active = !!records[k];
    const forms = (this.guestForms ??= {});
    const shared = (this.guestKeys || []).includes(k);
    const zone = this.data.zone || "UTC";
    const formatted = s?.due
      ? new Intl.DateTimeFormat("sv-SE", {
          timeZone: zone,
          dateStyle: "short",
          timeStyle: "short",
        })
          .format(new Date(s.due * 1000))
          .replace(" ", "T")
      : "";
    const draft = shared
      ? this.guest
      : forms[k] || { type: s?.due ? "scheduled" : "manual", at: formatted };
    const modify = (changes) => {
      this.guestKeys = (this.guestKeys || []).filter((id) => id !== k);
      forms[k] = { ...draft, ...changes };
      this.draw();
    };
    const scheduled = draft.type === "scheduled";
    const pending = shared || !!forms[k];
    const smart = Object.entries(d.hw).find(([n]) =>
      n.endsWith("smartbulbmode"),
    )?.[1];
    const eligible = this.eligible(k);
    const apply = (local = null) =>
      this.physical(
        "vacation",
        [k],
        { enable: true, local, shared },
        (active ? "Update Guest Mode" : "Enable Guest Mode") +
          " · " +
          (local || "until manually restored"),
      );
    return (
      '<div class="card"><h3>' +
      esc(d.name) +
      "</h3><p>" +
      (smart
        ? "Smart Bulb Mode · " + esc(smart.value)
        : "Hardware unverified") +
      "</p><p>" +
      (shared ? "Following shared schedule" : "Independent schedule") +
      "</p>" +
      (!active && !eligible
        ? "<p>" +
          esc(status(k)) +
          " · Requires an online switch with writable Smart Bulb Mode and local protection.</p>"
        : this.input(
            draft,
            "type",
            "When should Guest Mode end? · " + d.name,
            { manual: "Manually · indefinite", scheduled: "Scheduled time" },
            "text",
            { on: (v) => modify({ type: v }) },
          ) +
          (scheduled
            ? this.input(
                draft,
                "at",
                "Guest Mode ends at · " + d.name,
                null,
                "datetime-local",
                { on: (v) => modify({ at: v, type: "scheduled" }) },
              )
            : "") +
          `<p role="status">${esc(status(k))}${
            pending
              ? '<br><strong class="warn">' +
                this.guestPending(active) +
                "</strong>" +
                (active
                  ? "<br>The existing schedule remains active until you apply changes."
                  : "")
              : ""
          }</p>` +
          '<div class="guest-actions">' +
          (active
            ? this.btn("Disable Guest Mode", () =>
                this.physical(
                  "vacation",
                  [k],
                  {},
                  "Disable Guest Mode and restore previous settings",
                ),
              ) +
              this.btn("Keep current settings", () =>
                this.physical(
                  "keep",
                  [k],
                  {},
                  "Delete the recovery snapshot and resume rules",
                ),
              )
            : "") +
          this.btn(
            active
              ? "Update Guest Mode"
              : scheduled
                ? "Enable Guest Mode until scheduled time"
                : "Enable Guest Mode indefinitely",
            () => {
              if (scheduled && !draft.at)
                throw Error("Choose a future end date and time for " + d.name);
              return apply(scheduled ? draft.at : null);
            },
          ) +
          (forms[k]
            ? this.btn("Discard pending edit", () => {
                delete forms[k];
                this.draw();
              })
            : "") +
          "</div>") +
      (active
        ? this.section(
            "recovery" + k,
            "Recovery settings",
            s?.state || "Active",
            Object.entries(records[k])
              .map(
                ([n, [old, expected]]) =>
                  "<p>" +
                  esc(n) +
                  " · saved " +
                  esc(old) +
                  " · expected " +
                  esc(expected) +
                  " · actual " +
                  esc(d.hw[n]?.value) +
                  "</p>",
              )
              .join(""),
          )
        : "") +
      "</div>"
    );
  }
  eligible(k) {
    const d = this.data.devices[k];
    return (
      d?.online &&
      ["smartbulbmode", "localprotection"].every(
        (type) =>
          Object.entries(d.hw).filter(
            ([n, x]) =>
              n.endsWith(type) &&
              x.writable &&
              !["unavailable", "unknown"].includes(x.value) &&
              (x.domain === "switch" ||
                x.options?.some((v) => v.toLowerCase() === "disabled")),
          ).length === 1,
      )
    );
  }
  vacation() {
    const schedules = this.data.schedule || {};
    this.guest ??= { type: "manual" };
    const when = (t) =>
      new Date(t * 1000).toLocaleString(undefined, {
        timeZone: this.data.zone || undefined,
      });
    const status = (k) => {
      if (this.guestBusy?.has(k)) return this.guestBusy.get(k);
      const s = schedules[k],
        c = this.data.completed?.[k];
      if (!this.data.vacation[k])
        return (
          "Guest Mode disabled" + (c ? " · " + c.state + " " + when(c.at) : "")
        );
      if (s?.state === "applying") return "Guest Mode activation in progress";
      if (s?.state === "restoring") return "Guest Mode restoration in progress";
      if (s?.state === "review")
        return "Guest Mode action incomplete · review hardware";
      if (!this.data.devices[k]?.online)
        return "Guest Mode recovery retained · hardware unverified";
      const scope = s?.shared ? " · Shared schedule" : "";
      if (!s?.due) return "Guest Mode enabled · indefinitely" + scope;
      return (
        (s.due <= Date.now() / 1000
          ? "Overdue · pending safe readback "
          : "Guest Mode enabled until ") +
        when(s.due) +
        scope
      );
    };
    const devices = this.data.devices,
      keys = Object.keys(devices),
      active = keys.filter((k) => this.data.vacation[k]),
      eligible = keys.filter((k) => this.eligible(k) || active.includes(k)),
      selected = (this.guestKeys || []).filter((k) => eligible.includes(k));
    const sharedActive = selected.filter((k) => active.includes(k));
    const sharedDisabled = selected.length - sharedActive.length;
    const stateCounts = selected.reduce((counts, k) => {
      const state = status(k);
      const key = state.startsWith("Guest Mode enabled")
        ? "enabled"
        : state.startsWith("Guest Mode disabled")
          ? "disabled"
          : "needs review";
      counts[key] = (counts[key] || 0) + 1;
      return counts;
    }, {});
    const choose = (ids) => {
      const replacing = ids.filter(
        (k) => !(this.guestKeys || []).includes(k) && this.guestForms?.[k],
      );
      if (
        replacing.length &&
        !confirm(
          "Use shared settings in place of the pending independent edits for " +
            replacing.map((k) => devices[k].name).join(", ") +
            "?",
        )
      )
        return;
      for (const key of replacing) delete this.guestForms[key];
      this.guestKeys = ids;
      this.draw();
    };
    const enable = (ids) => {
      const local = this.guest.type === "scheduled" ? this.guest.at : null;
      if (this.guest.type === "scheduled" && !local)
        throw Error("Choose a shared date and time");
      return this.physical(
        "vacation",
        ids,
        { enable: true, local, shared: true },
        "Enable or update Guest Mode · " + (local || "indefinite"),
      );
    };
    const restore = (ids) =>
      this.physical(
        "vacation",
        ids.filter((k) => active.includes(k)),
        {},
        "Disable Guest Mode and restore previous settings",
      );
    return `<p>Guest Mode lets the paddle control its physically wired load. It disables Smart Bulb Mode and local protection and pauses Flicker Fox rules. Other automations continue. Disabling Guest Mode restores the recorded settings and resumes Flicker Fox. Times use ${esc(this.data.zone || "Home Assistant time")}.</p>
    <div class="card"><h2>Guest Mode — Multiple Switches${this.info("Choose switches to manage together. A new time or indefinite activation replaces the current schedule for each affected switch. Individual changes take precedence until you explicitly include that switch again.")}</h2><div class="row">${this.btn("Select all", () => choose(eligible))}${this.btn("Deselect all", () => choose([]))}</div>
    ${eligible.map((k) => this.input({ checked: selected.includes(k) }, "checked", devices[k].name + " · " + status(k), null, "checkbox", { on: (v) => choose(v ? [...selected, k] : selected.filter((x) => x !== k)) })).join("")}
    <p>${selected.length} selected · ${esc(selected.map((k) => devices[k].name).join(", "))}</p>
    ${this.input(
      this.guest,
      "type",
      "When should Guest Mode end?",
      { manual: "Manually · indefinite", scheduled: "Shared date and time" },
      "text",
      {
        on: (v) => {
          this.guest.type = v;
          this.draw();
        },
      },
    )}
    ${
      this.guest.type === "scheduled"
        ? this.input(
            this.guest,
            "at",
            "Shared end date and time",
            null,
            "datetime-local",
            {
              on: (v) => {
                this.guest.at = v;
                this.draw();
              },
            },
          )
        : ""
    }
    <p role="status">${
      selected.length
        ? Object.entries(stateCounts)
            .map(([state, count]) => count + " " + state)
            .join(" · ") +
          " · " +
          selected.length +
          " with pending shared settings"
        : "No switches selected for shared changes."
    }
    ${sharedDisabled ? '<br><strong class="warn">' + this.guestPending(false) + "</strong>" : ""}
    ${sharedActive.length ? '<br><strong class="warn">' + this.guestPending(true) + "</strong><br>Existing schedules remain active until you apply changes." : ""}
    </p>
    <div class="row">${this.btn(sharedActive.length ? "Enable or update Guest Mode for selected" : "Enable Guest Mode for selected", () => enable(selected))}${this.btn("Disable Guest Mode for selected", () => restore(selected))}${this.btn("Enable Guest Mode for all", () => enable(eligible))}${this.btn("Disable Guest Mode for all", () => restore(active))}</div></div><h2>Guest Mode — Individual Switches</h2><p>Review each switch’s current state and edit its restoration independently. Cancelling a schedule keeps Guest Mode active indefinitely.</p>
    <div class="grid">${keys.map((k) => this.guestCard(k, devices[k], status)).join("")}</div>
    ${Object.keys(this.data.vacation)
      .filter((k) => !devices[k])
      .map(
        (k) =>
          "<p>Missing switch · " + esc(status(k)) + " · recovery retained</p>",
      )
      .join("")}`;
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
      else if (v && typeof v === "object")
        for (const [key, value] of Object.entries(v))
          if (key !== "legacyTargets") walk(value);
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
                Object.entries(v).map(([k, x]) => [
                  k,
                  k === "legacyTargets" ? x : walk(x),
                ]),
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
          return this.picker(
            this.mapping,
            k,
            (old[k]?.name || r?.name || k) + (r ? "" : " · missing"),
            ["area", "floor", "label", "device"].includes(domain)
              ? "light"
              : domain || "",
            false,
            this.mapping[k] ?? (r ? k : ""),
            true,
          );
        })
        .join("") || "<p>No external references.</p>"
    );
  }
  profileBanner() {
    const { keys, before, dirty } = this.profileUndo;
    return (
      '<div class="card"><strong>Unsaved profile preview · ' +
      esc(keys.map((k) => this.data.devices[k]?.name || k).join(", ")) +
      "</strong><p>Save to activate software. Hardware stays unchanged.</p>" +
      this.btn("Discard profile preview", () => {
        if (
          !confirm(
            "Discard this preview and subsequent edits to the previewed switches?",
          )
        )
          return;
        for (const k of keys)
          if (before[k]) this.cfg.switches[k] = before[k];
          else delete this.cfg.switches[k];
        this.profileUndo = null;
        this.dirty =
          dirty ||
          JSON.stringify(this.cfg) !== JSON.stringify(this.data.config);
        if (this.dirty) this.cache();
        else delete this.h.connection.flickerFoxDraft;
        this.draw();
      }) +
      "</div>"
    );
  }
  profiles() {
    const profiles = this.cfg.profiles,
      devices = this.data.devices;
    let save = this.section(
      "capture",
      "Save device as preset",
      this.d.name + " · " + this.d.model,
      "<p>Capture button and notification rules, LED assignments, Echo sources and accessible physical settings. Shared animations stay in your library.</p>" +
        this.edit(
          "Save device as preset",
          () => {
            const n = this.name("Profile", profiles);
            if (n) {
              profiles[n] = this.snapshot(this.key);
              this.selectedPreset = n;
            }
          },
          "primary",
        ),
      true,
    );
    const names = Object.keys(profiles);
    if (!names.includes(this.selectedPreset)) this.selectedPreset = names[0];
    const destinations = this.bulk.filter(
      (k) => devices[k]?.model === this.d.model,
    );
    const sourceList = Object.fromEntries(
      Object.entries(devices)
        .filter(([k]) => k !== this.key)
        .map(([k, d]) => [k, d.name + " · " + d.model]),
    );
    if (!(this.copyKey in sourceList))
      this.copyKey = Object.keys(sourceList)[0];
    const change = (k) => (v) => {
      this[k] = v;
      this.mapping = {};
      this.draw();
    };
    const preview = (s, keys, name) => {
      if (!s) return "";
      const targets = keys.filter((k) => devices[k]?.model === s.model);
      return `<div class="card"><strong>${esc(name)} → ${esc(targets.map((k) => devices[k].name).join(", ") || "Choose a compatible destination")}</strong><p>${esc(s.model)} · ${s.buttons.length} gestures · ${s.rules.length} notifications · ${Object.keys(s.groups).length} groups · ${keys.length - targets.length} incompatible</p>
 ${s.buttons.map((b) => "<p>" + esc(b.name + " · " + b.actions.map((a) => this.describeAction(a)).join(" / ")) + "</p>").join("")}
 ${s.rules.map((r) => "<p>" + esc(r.name + " · " + (this.library[r.animation]?.title || r.animation || r.response.effect)) + "</p>").join("")}
 ${this.mappingUI(s)}<p>Preview replaces the selected switches in your unsaved draft. Review their pages before saving. Save activates software only. Physical settings require separate selection and confirmation.</p>
 ${this.btn(
   "Preview configuration changes",
   () => {
     if (!targets.length) throw Error("Select a matching model");
     if (
       !confirm(
         "Replace software settings on " +
           targets.map((k) => devices[k].name).join(", ") +
           " when saved?",
       )
     )
       return;
     if (this.profileUndo)
       throw Error("Save or discard your current profile preview first.");
     this.profileUndo = {
       keys: targets,
       before: copy(this.cfg.switches),
       dirty: this.dirty,
     };
     for (const k of targets) this.cfg.switches[k] = this.remap(s);
     this.mark();
     this.draw();
     this.say(
       "Draft ready. Review your switch, then Save to activate software. Hardware stays unchanged.",
     );
   },
   "primary",
 )}</div>${this.hardwarePreview(s, targets)}`;
    };
    return (
      save +
      this.section(
        "apply",
        "Apply saved preset",
        this.selectedPreset || "No presets yet",
        names.length
          ? this.input(this, "selectedPreset", "Source preset", names, "text", {
              on: change("selectedPreset"),
            }) +
              "<h3>Destination switches</h3>" +
              this.selectMany() +
              preview(
                profiles[this.selectedPreset],
                this.bulk,
                this.selectedPreset,
              ) +
              this.remove(
                "Delete preset",
                this.selectedPreset + " (applied copies remain)",
                () => delete profiles[this.selectedPreset],
              )
          : "<p>Save your first preset above.</p>",
      ) +
      this.section(
        "copy",
        "Copy from another switch",
        "Destination · " + this.d.name,
        this.copyKey
          ? this.input(this, "copyKey", "Source switch", sourceList, "text", {
              on: change("copyKey"),
            }) +
              preview(
                this.snapshot(this.copyKey),
                [this.key],
                devices[this.copyKey].name,
              )
          : "<p>A second compatible switch is required.</p>",
      )
    );
  }
  proposed(d, n, v, selected) {
    const it = d.hw[n],
      segment = n.match(/led([1-7])/i)?.[1],
      state = n.endsWith("off") ? "off" : "on";
    const color = /led.*color|color.*led/.test(n),
      intensity = /led.*intensity|intensity.*led/.test(n);
    const [name, help] = this.parameter(n, it);
    const heading =
      (color || intensity) && /when(on|off)$/.test(n)
        ? (segment ? "LED " + segment : "LED bar") +
          (color ? " color" : " brightness") +
          " when switch is " +
          state
        : name;
    const pretty = (raw) => {
      const x = Number(raw);
      if (!Number.isFinite(x) || raw === "") return esc(raw);
      if (segment && ((color && x === 255) || (intensity && x === 101)))
        return "Follow the whole bar’s " + (color ? "color" : "brightness");
      if (color && x === 255 && !segment)
        return '<span class="chip" style="background:white"></span>White';
      if (color && x >= 0 && x <= 254) {
        const deg = Math.round((360 * x) / 255);
        return (
          '<span class="chip" style="background:hsl(' +
          deg +
          ' 100% 50%)"></span>' +
          [
            "Red",
            "Orange",
            "Yellow",
            "Lime",
            "Green",
            "Mint",
            "Cyan",
            "Azure",
            "Blue",
            "Violet",
            "Magenta",
            "Rose",
          ][Math.round(deg / 30) % 12] +
          " · " +
          deg +
          "°"
        );
      }
      if (intensity && x >= 0 && x <= 100)
        return x === 0 ? "Off · 0%" : x + "%";
      if ((intensity || color) && x > 100)
        return "Model-specific setting · review raw details";
      return esc(raw) + " " + esc(it.unit_of_measurement || "");
    };
    const pick = this.input({}, n, heading, null, "checkbox", {
      on: (checked) => {
        if (checked) selected[n] = v;
        else delete selected[n];
      },
    });
    return (
      '<div class="card">' +
      pick +
      '<div class="row"><div><small>Current</small><br>' +
      pretty(it.value) +
      "</div><div><small>Proposed</small><br>" +
      pretty(v) +
      "</div></div><p>" +
      esc(help) +
      "</p>" +
      (!/led/.test(n)
        ? '<p class="warn">Check the connected load and wiring before changing operating settings.</p>'
        : "") +
      this.section(
        "raw" + this.ci++,
        "Advanced details",
        it.domain,
        "<p>" + esc(it.title) + " · " + esc(it.value) + " → " + esc(v) + "</p>",
      ) +
      "</div>"
    );
  }
  hardwarePreview(s, keys) {
    if (!s?.hardware || !keys.length) return "";
    const changes = keys
      .map((k) => {
        const d = this.data.devices[k],
          selected = {};
        const rows = Object.entries(s.hardware).filter(
          ([n, v]) => d.hw[n]?.writable && d.hw[n].value !== v,
        );
        return `<div class="card"><h3>${esc(d.name)}</h3>${
          [true, false]
            .map((led) => {
              const subset = rows.filter(([n]) => /led/.test(n) === led);
              return subset.length
                ? "<h3>" +
                    (led
                      ? "LED appearance"
                      : "Operation and electrical settings") +
                    "</h3>" +
                    subset
                      .map(([n, v]) => this.proposed(d, n, v, selected))
                      .join("")
                : "";
            })
            .join("") || "No applicable differences"
        }
 ${
   rows.length
     ? this.btn("Apply selected physical settings", () => {
         if (!Object.keys(selected).length)
           throw Error("Choose a setting first");
         return this.physical(
           "hardware",
           [k],
           { changes: selected },
           "Apply " + Object.keys(selected).join(", "),
         );
       })
     : ""
 }</div>`;
      })
      .join("");
    return this.section(
      "review" + this.ci++,
      "Review physical switch settings",
      "Optional · separate confirmation required",
      "<p>Even identical models can control different loads or wiring. Verify each proposed change. Save software first.</p>" +
        changes,
    );
  }

  automationRefs(data, resolve) {
    for (const [key, value] of Object.entries(data)) {
      if (key === "targets" && Array.isArray(value))
        data[key] = value.map(resolve);
      else if (
        key === "source" &&
        typeof value === "string" &&
        value &&
        data.trigger !== "button" &&
        (data.trigger || data.op)
      )
        data[key] = resolve(value);
      else if (value && typeof value === "object")
        this.automationRefs(value, resolve);
    }
  }
  exportAutomation(buttons, rules, includeMeter = false) {
    const animations = {},
      groups = {},
      references = {};
    for (const rule of [...buttons, ...rules]) {
      for (const row of rule.actions || [rule]) {
        if (row.group) groups[row.group] = this.s.groups[row.group];
        if (row.animation && Object.hasOwn(this.cfg.animations, row.animation))
          animations[row.animation] = this.cfg.animations[row.animation];
      }
    }
    const bundle = copy({
      format: "flicker-fox-automation",
      schema: 1,
      model: this.d.model,
      buttons,
      rules,
      groups,
      animations,
      references,
      ...(includeMeter && this.s.meter ? { meter: this.s.meter } : {}),
    });
    this.automationRefs(bundle, (ref) => {
      const target = this.data.resources[ref];
      references[ref] = {
        name: (target?.name || ref).slice(0, 100),
        domain: target?.domain || ref.split(":")[0],
      };
      return ref;
    });
    bundle.references = references;
    return bundle;
  }
  sharing(page, extra = "") {
    const picked = this.s.buttons.filter(
      (b) => b.button === this.physicalButton && b.gesture === this.tap,
    );
    const linked = this.s.rules.filter(
      (b) =>
        b.trigger === "button" &&
        b.button === this.physicalButton &&
        b.gesture === this.tap,
    );
    const open = (buttons, rules) =>
      this.automationDialog(
        this.exportAutomation(buttons, rules, page === "button"),
      );
    return (
      '<div class="row section-actions">' +
      (page === "button" && (picked.length || linked.length)
        ? this.btn("Share selected gesture", () => open(picked, linked))
        : "") +
      this.btn("Share collection", () =>
        page === "button"
          ? open(
              this.s.buttons,
              this.s.rules.filter((r) => r.trigger === "button"),
            )
          : open([], this.s.rules),
      ) +
      this.btn("Import automation", () => this.automationDialog()) +
      this.btn("Create with AI", () => this.aiDialog(page)) +
      extra +
      "</div>"
    );
  }
  modal(html) {
    const d = document.createElement("dialog");
    d.innerHTML = html;
    this.root.append(d);
    d.onclose = () => d.remove();
    for (const cancel of d.querySelectorAll("[data-cancel]"))
      cancel.onclick = () => d.close();
    d.showModal();
    return d;
  }
  textActions(dialog, textarea, filename) {
    dialog.querySelector("[data-copy]").onclick = async () => {
      try {
        await navigator.clipboard.writeText(textarea.value);
        dialog.querySelector("[role=status]").textContent = "Copied";
      } catch {
        textarea.focus();
        textarea.select();
        dialog.querySelector("[role=status]").textContent =
          "Copy the selected text.";
      }
    };
    const download = dialog.querySelector("[data-download]");
    if (download)
      download.onclick = () => {
        const url = URL.createObjectURL(
          new Blob([textarea.value], { type: "application/json" }),
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      };
  }
  automationDialog(bundle = null) {
    const d = this.modal(
      bundle
        ? '<h2>Share Flicker Fox automation</h2><p>Review target names and action details before sharing.</p><textarea aria-label="Automation JSON" readonly></textarea><p role="status"></p><div class="row"><button data-copy>Copy JSON</button><button data-download>Download JSON</button><button data-cancel>Close</button></div>'
        : '<h2>Import Flicker Fox automation</h2><p>Paste Flicker Fox JSON or upload a file. Imports enter your draft disabled.</p><input type="file" accept=".json,application/json" aria-label="Upload JSON"><textarea aria-label="Automation JSON"></textarea><p role="status"></p><div class="row"><button class="primary" data-review>Review import</button><button data-cancel>Cancel</button></div>',
    );
    const text = d.querySelector("textarea"),
      status = d.querySelector("[role=status]");
    if (bundle) {
      text.value = JSON.stringify(bundle, null, 2);
      this.textActions(d, text, "flicker-fox-automation.json");
      return;
    }
    d.querySelector("input").onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 750000) {
        status.textContent = "File exceeds 750 KB.";
        return;
      }
      text.value = await file.text();
    };
    d.querySelector("[data-review]").onclick = async () => {
      try {
        if (text.value.length > 750000)
          throw Error("Automation file exceeds 750 KB.");
        const data = await this.api("validate_exchange", {
          document: JSON.parse(text.value),
        });
        if (!d.isConnected) return;
        d.close();
        this.reviewExchange(data);
      } catch (err) {
        status.textContent = err.message || "Invalid automation JSON";
      }
    };
  }
  reviewExchange(data) {
    const refs = new Map(),
      mapping = new Map();
    this.automationRefs(copy({ ...data, references: undefined }), (id) => {
      refs.set(id, data.references?.[id]);
      return id;
    });
    const names = (rows) =>
      rows
        .map(
          (r) =>
            "<li>" +
            esc(
              r.name +
                " · " +
                (r.button || r.trigger) +
                " · " +
                (r.gesture || r.state || ""),
            ) +
            "<p>" +
            esc(
              (r.actions || [])
                .map((a) => this.describeAction(a))
                .join(" → ") ||
                r.animation ||
                r.response?.effect ||
                "",
            ) +
            "</p>" +
            "<p>" +
            esc(
              (r.conditions || [])
                .map((c) => c.name || c.op + " " + c.state)
                .join(" · "),
            ) +
            "</p></li>",
        )
        .join("");
    const d = this.modal(
      "<h2>Review automation import</h2><p>Destination · " +
        esc(this.d.name + " · " + this.d.model) +
        "</p><p>Assignments are added disabled. Existing assignments and physical settings stay in place. Use the editor to enable them after review.</p>" +
        "<h3>Assignments and notifications</h3><ul>" +
        names([...(data.buttons || []), ...(data.rules || [])]) +
        "</ul>" +
        '<h3>Target mappings</h3><p>Select each reference explicitly. Names from another installation are only hints.</p><div class="imports"></div>' +
        '<h3>Dependencies</h3><p class="deps"></p>' +
        (data.meter
          ? '<label class="check"><input type="checkbox" class="import-meter">Replace switch-wide meter settings</label>'
          : "") +
        '<p role="status"></p><div class="row"><button data-apply class="primary">Add disabled to draft</button><button data-cancel>Cancel</button></div>',
    );
    const output = d.querySelector(".imports"),
      status = d.querySelector("[role=status]");
    for (const [id, meta] of refs) {
      const row = document.createElement("div");
      const label = document.createElement("p");
      label.textContent =
        (meta?.name || id) + " · " + (meta?.domain || "review domain");
      const button = document.createElement("button");
      button.textContent = "Choose target";
      button.onclick = () => {
        const domain = ["area", "floor", "label", "device"].includes(
          meta?.domain,
        )
          ? "light"
          : meta?.domain || "";
        this.browse(domain, true, (target) => {
          mapping.set(id, target);
          button.textContent =
            this.resource(target) +
            " · " +
            (this.data.resources[target]?.entity || target);
        });
      };
      row.append(label, button);
      output.append(row);
    }
    const disambiguate = (local, incoming) => {
      const merged = Object.assign(Object.create(null), local),
        names = Object.create(null);
      for (const [name, value] of Object.entries(incoming || {})) {
        let next = name,
          n = 2;
        while (
          Object.hasOwn(merged, next) &&
          JSON.stringify(merged[next]) !== JSON.stringify(value)
        ) {
          next = name.slice(0, 86) + " · import " + n++;
        }
        merged[next] = value;
        names[name] = next;
      }
      return [merged, names];
    };
    const [animations, animationNames] = disambiguate(
      this.library,
      data.animations,
    );
    const [groups, groupNames] = disambiguate(this.s.groups, data.groups);
    d.querySelector(".deps").textContent =
      [...Object.entries(animationNames), ...Object.entries(groupNames)]
        .map(([a, b]) => (a === b ? a : a + " → " + b))
        .join(", ") || "No bundled dependencies";
    d.querySelector("[data-apply]").onclick = async () => {
      try {
        const selected = copy(data);
        if (!d.querySelector(".import-meter")?.checked) delete selected.meter;
        delete selected.references;
        this.automationRefs(selected, (id) => {
          if (!mapping.has(id))
            throw Error("Choose a target for " + (refs.get(id)?.name || id));
          return mapping.get(id);
        });
        const before = JSON.stringify(this.cfg),
          destination = this.key;
        const candidate = copy(this.cfg),
          target = candidate.switches[destination];
        for (const name of Object.values(animationNames))
          if (animations[name]) candidate.animations[name] = animations[name];
        target.groups = groups;
        for (const key of ["buttons", "rules"])
          for (const rule of selected[key] || []) {
            rule.enabled = false;
            for (const item of rule.actions || [rule]) {
              if (Object.hasOwn(animationNames, item.animation))
                item.animation = animationNames[item.animation];
              if (Object.hasOwn(groupNames, item.group))
                item.group = groupNames[item.group];
            }
            target[key].push(rule);
          }
        if (selected.meter) target.meter = selected.meter;
        await this.api("validate", { config: candidate });
        if (
          !d.isConnected ||
          destination !== this.key ||
          before !== JSON.stringify(this.cfg)
        )
          return;
        this.cfg = candidate;
        this.imported = true;
        d.close();
        this.mark();
        this.draw();
        this.say("Imported into the draft. Save when ready.");
      } catch (err) {
        status.textContent = err.message || "Unable to add automation";
      }
    };
  }
  aiDialog(page) {
    const d = this.modal(
      "<h2>Create with AI</h2><p>Describe an automation for " +
        esc(this.d.name + " · " + this.d.model) +
        '. Copy the generated prompt to an AI assistant. Paste its JSON through Import automation, remap and save it disabled before enabling.</p><label>Describe your automation<textarea class="request"></textarea></label><button type="button" class="context">Involved devices · 0</button><button type="button" class="switch-context">Inovelli switches involved · 0</button><label class="check"><input type="checkbox" class="programming">Include matching saved assignments and dependencies</label><button data-generate class="primary">Generate prompt</button><label>Review prompt<textarea class="prompt" readonly></textarea></label><p role="status"></p><div class="row"><button data-copy>Copy prompt</button><button data-cancel>Close</button></div>',
    );
    const text = d.querySelector(".prompt");
    let refs = [],
      switches = [];
    const switchContext = d.querySelector(".switch-context");
    switchContext.onclick = () =>
      this.browse(
        "",
        false,
        (selected) => {
          switches = selected;
          switchContext.textContent =
            "Inovelli switches involved · " + switches.length;
        },
        Object.entries(this.data.devices).map(([key, device]) => ({
          key,
          name: device.name,
          type: "Inovelli switch",
          detail: device.model + " · " + device.proto,
          rank: 0,
        })),
        switches,
        "Inovelli switches involved",
      );
    const context = d.querySelector(".context");
    context.onclick = () =>
      this.browse(
        "",
        false,
        (selected) => {
          refs = selected;
          context.textContent = "Involved devices · " + refs.length;
        },
        Object.entries(this.data.resources).map(([key, item]) => ({
          key,
          name: this.resource(key),
          detail: item.entity || key,
          type: title(item.domain),
          rank: 0,
        })),
        refs,
      );
    this.textActions(d, text);
    d.querySelector("[data-generate]").onclick = () => {
      const example = {
        format: "flicker-fox-automation",
        schema: 1,
        model: this.d.model,
        references: { "e:example": { name: "Example lamp", domain: "light" } },
        ...(page === "button"
          ? {
              buttons: [
                {
                  name: "Example",
                  button: "up",
                  gesture: "single",
                  enabled: false,
                  actions: [
                    {
                      kind: "step",
                      targets: ["e:example"],
                      step: 10,
                      onlyOn: true,
                    },
                  ],
                },
              ],
            }
          : {
              rules: [
                {
                  name: "Example",
                  enabled: false,
                  trigger: "status",
                  source: "e:example",
                  state: "on",
                  leds: [7],
                  priority: 40,
                  response: {
                    effect: "solid",
                    color: "#00ff66",
                    level: 30,
                    seconds: 5,
                  },
                },
              ],
            }),
      };
      const request = d.querySelector(".request").value.trim();
      const selectedDevices = switches
        .map((key) => [key, this.data.devices[key]])
        .filter(([, device]) => device);
      const selectedDeviceRefs = new Set(
        selectedDevices.map(([, device]) => "device:" + device.id),
      );
      const local = refs
        .filter(
          (ref) => this.data.resources[ref] && !selectedDeviceRefs.has(ref),
        )
        .map((ref) => {
          const item = this.data.resources[ref];
          return { ref, name: item.name, domain: item.domain };
        });
      const switchCapabilities = selectedDevices.map(
        ([key, device], index) => ({
          switch: index + 1,
          name: device.name,
          model: device.model,
          adapter: { mqtt: "Zigbee2MQTT", zha: "ZHA", zwave_js: "Z-Wave JS" }[
            device.proto
          ],
          ledCommandsAvailable: !!device.ready,
          ledSegmentsBottomToTop: all,
          buttons: this.data.buttons || ["up", "down", "config"],
          gestures: this.data.gestures,
          ...(/\b(group|leds?|animation|blink|pulse|color|bar)\b/i.test(request)
            ? { groups: this.cfg.switches[key]?.groups || {} }
            : {}),
        }),
      );
      const domains = new Set(local.map((x) => x.domain));
      const simple =
        page === "button" &&
        !switches.length &&
        /^\s*(brighten|dim|turn on|turn off|toggle) (?:the |my )?[^,;]+$/i.test(
          request,
        ) &&
        !/\b(and|or|if|then|after|before|until|unless|play|animate|notify|run|script|media|fan|switch|lock|cover)\b/i.test(
          request,
        ) &&
        ((domains.size === 1 && domains.has("light")) ||
          (domains.size === 0 &&
            /\b(light|lights|lamp|lamps)\b/i.test(request)));
      const contract = copy(this.data.exchange || {});
      if (simple) {
        contract.actions = contract.actions?.filter((k) =>
          ["on", "off", "toggle", "apply", "step", "hold"].includes(k),
        );
        delete contract.controls;
        delete contract.triggers;
        delete contract.led_effects;
        delete contract.individual_effects;
        if (contract.permitted_fields) delete contract.permitted_fields.rule;
      } else {
        const controls = this.data.controls || {};
        contract.controls = Object.fromEntries(
          Object.entries(controls)
            .filter(
              ([name]) =>
                !domains.size ||
                domains.has(name.split(".")[0]) ||
                [...domains].some((domain) =>
                  ["device", "area", "floor", "label"].includes(domain),
                ),
            )
            .map(([name, { parameters }]) => [name, parameters]),
        );
      }
      const related = (row) =>
        row.name && request.toLowerCase().includes(row.name.toLowerCase());
      const program = d.querySelector(".programming").checked
        ? this.exportAutomation(
            this.s.buttons.filter(
              (row) =>
                related(row) ||
                (page === "button" &&
                  row.button === this.physicalButton &&
                  row.gesture === this.tap),
            ),
            this.s.rules.filter(related),
          )
        : null;
      if (program) {
        for (const [name, animation] of Object.entries(this.cfg.animations))
          if (related({ name })) program.animations[name] = animation;
        for (const [name, leds] of Object.entries(this.s.groups))
          if (related({ name })) program.groups[name] = leds;
      }
      text.value = [
        "Produce disabled Flicker Fox v0.6.3 automation JSON (schema 1). The current editor is for " +
          this.d.model +
          ".",
        "Schema: https://github.com/danupshaw/Flicker-Fox/blob/v0.6.3/AUTOMATION_SCHEMA.md",
        "Use portable e: references and the fields below. Action targets must each be an individually selected entity. Use devices, areas, floors and labels only to organize the search. Conditions are AND; actions execute in order. No templates, branching, delays or executable code. If unsupported, explain the native Home Assistant alternative.",
        "Catalog: " + JSON.stringify(contract),
        ...(!simple
          ? [
              "Built-in animations: " +
                Object.keys(this.data.builtins).join(", "),
            ]
          : []),
        ...(switchCapabilities.length
          ? [
              "Inovelli switches involved: " +
                JSON.stringify(switchCapabilities),
              "Use Flicker Fox LED actions and effects from the catalog. Use hex color, percent intensity, seconds for duration and speed only where supported. See the schema and the versioned GUIDE.md for firmware timing and segmented effect limitations. Native Home Assistant alternatives can use flicker_fox.play_animation and flicker_fox.stop_animation. Each import is scoped to the switch selected in Flicker Fox. If the request spans switches, provide one labeled JSON document per switch when the schema can express the behavior. Do not invent cross-switch actions or raw hardware references.",
            ]
          : []),
        "Valid example: " + JSON.stringify(example),
        ...(local.length || program
          ? [
              "Optional local context: " +
                JSON.stringify({
                  involvedResources: local,
                  programming: program,
                }),
            ]
          : []),
        "Requested behavior: " + request,
      ].join("\n\n");
    };
  }
  download(single, snapshot = null) {
    const data = copy(snapshot || this.cfg);
    if (single) {
      data.switches = { [this.key]: this.snapshot(this.key) };
      data.profiles = {};
    } else if (!snapshot)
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
              schema: 4,
              version: "0.6.3",
              data,
              resources,
              guestSchedules: Object.fromEntries(
                Object.entries(this.data.schedule || {})
                  .filter(([k]) => k in data.switches)
                  .map(([k, v]) => [k, { due: v.due, state: v.state }]),
              ),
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
    let body = `<div class="card"><h2>Portable backup</h2><p>Includes rules, animations, preferences and writable hardware snapshots. Keep downloads private. Guest schedules are informational. Recovery settings stay on this server.</p><div class="row">${this.btn("Export all", () => this.download(false), "primary")}${this.d ? this.btn("Export switch", () => this.download(true)) : ""}</div><hr><label>Import JSON<input type="file" accept=".json" data-change="${this.bind(
      async (el) => {
        let file = el.files[0];
        if (!file || file.size > 2000000)
          throw Error("Choose a valid backup under 2 MB");
        const obj = JSON.parse(await file.text());
        if (obj.format !== "flicker-fox" || ![1, 2, 3, 4].includes(obj.schema))
          throw Error("Unsupported backup version");
        obj.data = await this.api("prepare_restore", { config: obj.data });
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
          "Prepare restore draft",
          () => {
            if (
              !confirm(
                "Replace selected sections in the draft? Review your changes before saving.",
              )
            )
              return false;
            this.imported = true;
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
        "Flicker Fox backups",
        this.data.backups +
          " of " +
          (this.cfg.settings.retention ?? 5) +
          " stored · software only",
        "<p>These are Flicker Fox snapshots, separate from full Home Assistant backups. They include assignments, profiles, animations and preferences. Hardware values are included when captured. Rollback never sends physical changes. Guest recovery schedules, live tests and credentials stay out of portable files.</p>" +
          this.num(
            this.cfg.settings,
            "retention",
            "Snapshots retained · 1 to 20",
            1,
            20,
            5,
          ) +
          (this.data.history || [])
            .map((item, i) => {
              let stamp = item.at
                ? new Date(item.at * 1000).toLocaleString()
                : "Earlier version · time unavailable";
              return `<div class="card"><h3>${esc(item.reason)}</h3><p>${esc(stamp)}</p><div class="row">${this.btn("Download", async () => this.download(false, await this.api("download_backup", { index: i, at: item.at })))}${this.btn(
                "Restore",
                async () => {
                  if (
                    !confirm(
                      "Restore " +
                        stamp +
                        "? This replaces current software settings, including any previously authorized Guest Mode shortcuts, and discards unsaved edits.",
                    )
                  )
                    return;
                  await this.api("rollback", {
                    index: i,
                    at: item.at,
                    confirmed: true,
                  });
                  this.dirty = false;
                  delete this.h.connection.flickerFoxDraft;
                  await this.load();
                  this.say("Restored");
                },
              )}
 ${this.btn(
   "Delete backup",
   async () => {
     if (
       !confirm(
         "Permanently delete backup " +
           stamp +
           "? This removes a rollback option.",
       )
     )
       return;
     this.data.history = await this.api("delete_backup", {
       index: i,
       at: item.at,
       confirmed: true,
     });
     this.data.backups = this.data.history.length;
     this.draw();
   },
   "danger",
 )}</div></div>`;
            })
            .join(""),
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
        "Customize the Flicker Fox interface theme and colors. These preferences leave physical switches and LEDs unchanged.",
        `<div class="grid">${this.input(t, "control", "Mode", { ha: "Follow Home Assistant", primary: "Use preference" })}${this.input(t, "primary", "Preference", ["light", "dark"])}${this.input(t, "light", "Light palette", palettes, "text", { default: "sand" })}${this.input(t, "dark", "Dark palette", palettes, "text", { default: "sand" })}</div>`,
        true,
      ) +
      this.section(
        "night",
        "Brightness & priority",
        "Local time · equal hours disable night mode",
        '<p>Night brightness scales LED intensity during the selected hours. Adjust the live meter maximum and dimming speed independently in Button Manager.</p><p>Higher priority takes precedence. When it ends the bar shows the current lower-priority state. Reserved LEDs allow status and alerts at 90 or higher.</p><div class="grid">' +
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
        "Most recent first · " +
          (this.data.traffic?.[this.key] || 0) +
          " LED commands since startup",
        (this.data.metrics?.[this.key]
          ? "<p>Meter · service dispatch timing in milliseconds, without hardware confirmation</p><p>" +
            esc(JSON.stringify(this.data.metrics[this.key])) +
            "</p>"
          : "") +
          (this.data.last_led?.[this.key]
            ? "<p>Last LED command · " +
              esc(JSON.stringify(this.data.last_led[this.key])) +
              "</p>"
            : "") +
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
    return `<div class="hero overview-switch">${this.switchArt("physical")}<div><small>${esc(d.proto === "mqtt" ? "Zigbee2MQTT" : d.proto === "zha" ? "ZHA" : "Z-Wave JS")} · ${esc(d.model)}</small><h2>${esc(d.name)}</h2><p>Firmware ${esc(d.firmware || "unknown")} · ${Object.keys(d.hw).length} readings & controls</p><p>LEDs show inferred effects from commands and available firmware defaults. Native motion is approximate. Gray means off or unknown.</p><p class="live-source" role="status">Reading LED state…</p></div><nav class="compact-actions" aria-label="Switch managers">${this.btn("Button Manager", () => this.go(1))}${this.btn("LED Manager", () => this.go(2))}${this.btn("Hardware Manager", () => this.go(6))}</nav></div>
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
   .join("")}</div>`;
  }
  guide() {
    return (
      this.section(
        "release062",
        "New in 0.6.3",
        "Entity targeting and recovery",
        "<p>Each action target is one Home Assistant entity. Devices, areas, floors and labels filter the picker. Previous aggregate targets pause the affected action until you choose its intended entities and save.</p>",
        true,
      ) +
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
  filterIcon(label, fn, active = false, clear = false) {
    const icon =
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18l-7 8v6l-4 2v-8z"/>' +
      (clear ? '<path d="m3 21 18-18"/>' : "") +
      "</svg>";
    return `<button type="button" class="filter-icon ${active ? "on" : ""}" title="${esc(label)}" aria-label="${esc(label)}" data-click="${this.bind(fn)}">${icon}</button>`;
  }
  switchFilter() {
    const label = this.data.resources?.[this.filter]?.name;
    return (
      this.filterIcon(
        label ? "Filter switches · " + label + " active" : "Filter switches",
        () => {
          const dialog = this.modal(
            '<h2>Filter switches</h2><label>Area, floor or label<select></select></label><div class="row"><button class="primary">Apply filter</button><button data-cancel>Cancel</button></div>',
          );
          const field = dialog.querySelector("select");
          field.add(new Option("All switches", ""));
          for (const [key, item] of Object.entries(this.data.resources))
            if (["area", "floor", "label"].includes(item.domain))
              field.add(
                new Option(item.name + " · " + title(item.domain), key),
              );
          field.value = this.filter || "";
          dialog.querySelector(".primary").onclick = () => {
            this.setSwitchFilter(field.value);
            dialog.close();
            this.draw();
          };
        },
        !!this.filter,
      ) +
      (this.filter
        ? this.filterIcon(
            "Clear switch filter",
            () => {
              this.setSwitchFilter("");
              this.draw();
            },
            false,
            true,
          )
        : "")
    );
  }
  setSwitchFilter(filter) {
    this.filter = filter;
    const previous = this.data.devices[this.filteredSwitch];
    if (!this.key && (!filter || previous?.included?.includes(filter))) {
      this.key = previous
        ? this.filteredSwitch
        : Object.keys(this.data.devices)[0];
      delete this.filteredSwitch;
    }
  }
  go(i) {
    if (this.page !== i) this.ledSections = new Map();
    this.page = i;
    this.draw();
    this.scroller.scrollTop = 0;
  }
  rememberSection(section, page) {
    if (!section.dataset.key) return;
    if (page === 2)
      (this.ledSections ??= new Map()).set(
        section.dataset.key,
        String(section.open),
      );
    else localStorage.setItem(section.dataset.key, section.open);
  }
  draw() {
    const focused = this.root.activeElement;
    const focusedLabel = focused?.getAttribute("aria-label");
    const focusedSection = focused?.closest("details[data-key]")?.dataset.key;
    for (const section of this.root.querySelectorAll("details[data-key]"))
      if (this.renderedPage === this.page)
        this.rememberSection(section, this.page);
    this.renderedPage = this.page;
    this.theme();
    this.handlers = [];
    this.preview = null;
    this.previewSince = performance.now();
    this.ci = 0;
    const matches = Object.entries(this.data.devices).filter(
      ([, device]) => !this.filter || device.included?.includes(this.filter),
    );
    const options = Object.fromEntries(matches.map(([k, v]) => [k, v.name]));
    if (this.key && !Object.hasOwn(options, this.key) && this.filter) {
      this.filteredSwitch = this.key;
      this.key = "";
    }
    const empty =
      {
        area: "No devices in this area",
        floor: "No devices on this floor",
        label: "No devices with this label",
      }[this.data.resources?.[this.filter]?.domain] || "No matching switches";
    if (!this.key)
      options[""] = this.filter && !matches.length ? empty : "Choose a switch";
    const d = (this.d = this.data.devices[this.key]),
      y = this.scroller?.scrollTop || 0;
    this.s = d ? (this.cfg.switches[this.key] ??= deviceConfig(d.model)) : null;
    const filterControl = this.switchFilter();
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
        if (!k) return;
        this.key = k;
        delete this.filteredSwitch;
        this.hardwareColorDraft?.clear();
        this.bulk = [k];
        delete this.source;
        this.mapping = {};
        this.draw();
      },
    });
    const content =
      !d && this.filter && ![3, 8, 9, 10].includes(this.page)
        ? `<div class="card"><h2>${matches.length ? "Choose a matching switch" : esc(empty)}</h2>${this.dirty ? "<p>Unsaved edits remain with their original switch.</p>" : ""}</div>`
        : !d && ![3, 8, 9, 10].includes(this.page)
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
    this.root.innerHTML = `<style>${css}
:host{display:block;position:relative;min-height:0;overflow:hidden;overscroll-behavior:auto}
.viewport{position:relative;height:100%;overflow:auto;display:flex;flex-direction:column;scroll-padding:145px 0 100px;-webkit-overflow-scrolling:touch;scrollbar-gutter:stable;touch-action:pan-y pinch-zoom}
.viewport main{flex:none} .viewport .tools{margin-top:auto}
.tip{position:fixed}
header,.tools{flex:none;position:sticky}
main{flex:1 0 auto;margin:0 auto;width:100%;padding-bottom:32px}
.tools{inset:auto 0 0;justify-content:flex-end;padding:8px 16px calc(8px + env(safe-area-inset-bottom));background:var(--page);border-top:1px solid var(--line)}
dialog,.results{overflow-y:auto;overscroll-behavior:contain}
.info{display:inline-grid;place-items:center;border:none;background:none;color:var(--soft);width:44px;height:44px;min-height:44px;font-size:19px;vertical-align:middle;padding:0;line-height:1}
.tip{position:fixed;z-index:12;max-width:min(320px,calc(100% - 18px));padding:12px;overflow:auto;background:var(--ink);color:var(--page);font-size:14px;line-height:1.45;letter-spacing:normal;font-weight:450;border-radius:12px;box-shadow:0 6px 20px #0003}
.chip{display:inline-block;vertical-align:middle;width:22px;height:22px;border:1px solid var(--line);margin-right:6px;border-radius:50%}
.logo img{width:38px;height:38px}button+label,.picker+label{margin-top:12px}
@media(max-height:450px){header{position:static}}
.tools button{box-shadow:0 2px 7px #12233819}
@media(max-width:600px){.tools{border-radius:0}header .top{padding-top:max(10px,env(safe-area-inset-top))}}
 :host{--line:var(--ff-border);--blue:var(--ff-action)}
.card,details,dialog{background:var(--ff-section);border-color:var(--line)}
:is(.card,details) :is(details,.card){background:var(--ff-nested);border:1px solid var(--line)}
:is(.card,details) :is(.card,details) :is(.card,details){background:var(--ff-section)}
:is(.card,details) :is(.card,details) :is(.card,details) :is(.card,details){background:var(--ff-nested)}
input,select{background:var(--ff-field);border-color:var(--ff-outline)}
input[type=checkbox]{accent-color:var(--ff-action)}
button:not(.logo,.info,.primary,.on){background:var(--ff-secondary);border-color:var(--ff-outline)}
button.primary:hover,button.on{background:var(--ff-selected);color:var(--page)}
button:not(.logo,.info,.primary,.on):enabled:hover{background:var(--ff-hover)}
:is(input,select,button,summary):focus-visible{outline:2px solid var(--ff-focus);outline-offset:2px}
:is(button,input,select):disabled{color:var(--soft);background:var(--ff-disabled);cursor:not-allowed}
summary{overflow-wrap:anywhere}
.guest-actions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(155px,100%),1fr));grid-auto-rows:1fr;gap:8px}
 :host{--gap-field:12px;--gap-section:16px}
button{border-radius:9999px;padding-inline:16px}
button.logo,button.info{padding-inline:0}
.button-preview{display:flex;align-items:center;gap:16px;margin-block-end:var(--gap-section)}
.button-preview .switch{flex:none}
.switch.physical .part{position:absolute;display:block;border:1px solid #adb4bf;background:#f9fafc;border-radius:4px;margin:0;padding:0;min-height:0;box-shadow:0 2px 3px #1b27492b}
.switch.physical .part.selected{background:var(--ff-action);outline:2px solid var(--ff-focus);outline-offset:1px}
.switch.physical .up,.switch.physical .down{left:10px;width:53px;height:calc(50% - 16px)}
.switch.physical .up{top:13px}.switch.physical .down{bottom:13px}
.switch.physical .config{left:68px;top:23px;width:12px;height:34px}
.switch.physical .config::before{content:"";position:absolute;inset:-6px -4px -6px -7px}

button.info{border-radius:50%}
main > button{margin-block:0 var(--gap-section)}
:is(.card,details) > button{margin-block-end:var(--gap-field)}
main > .card,main > details{margin-block-end:var(--gap-section)}
dialog label{margin-block-end:var(--gap-field)}
dialog textarea{display:block;width:100%;min-height:9em;font:inherit;color:var(--ink);background:var(--ff-field);border:1px solid var(--ff-outline);border-radius:12px;padding:10px}
.section-actions{margin-block:0 var(--gap-section)}
.imports{max-height:30dvh;overflow:auto}
.color-field{margin-block-end:var(--gap-field)}
.color-status::before{content:"";display:inline-block;width:1em;height:1em;margin-inline-end:8px;background:var(--swatch,var(--ff-field));border:1px solid var(--ff-border);border-radius:50%;vertical-align:middle}
dialog .names{max-height:19dvh}
[aria-invalid=true]{outline:2px solid var(--error-color)}


.multi-selector .results{max-height:28dvh}
.selected-list{max-height:15dvh;overflow:auto;display:flex;flex-wrap:wrap;gap:6px}
.multi-selector footer{display:flex;justify-content:flex-end}
 :host{--ff-control-gap:16px;--ff-inset:11px}
button:not(.part,.info,.logo,.names button){position:relative;min-height:0;padding:4px 15px;border-width:1px;font-size:16px;line-height:20px}
@media(pointer:coarse){button:not(.part,.info,.logo,.names button)::after{content:"";position:absolute;inset:-7px 0}}
input:not([type=range],[type=checkbox]),select{min-height:34px;padding:4px 9px}
.top{align-items:center;gap:var(--ff-control-gap);padding-block:8px}
.switch-picker{display:flex;flex:2;align-items:center;gap:7px;min-width:0}
.switch-picker label{flex:1 1 0;min-width:0;margin:0}
.switch-picker select{min-width:0;text-overflow:ellipsis}
.switch-picker button.filter-icon{display:grid;place-items:center;flex:none;inline-size:44px;block-size:44px;padding:0}
@media(max-width:600px){.switch-picker{flex:1 1 100%}.switch-picker label{min-width:0}}
.target-selector .result-row{border-radius:9px;max-inline-size:100%;white-space:normal;overflow-wrap:anywhere;padding:6px 9px}
.target-selector .result-row small{line-height:1.3}
.target-selector .selected-list{overflow-y:scroll}
.target-id{overflow-wrap:anywhere}
.target-selector .selected-list button{max-inline-size:100%;white-space:normal;overflow-wrap:anywhere;text-align:start}
.target-selector h3{margin:6px 0}
.selected-overflow{font-size:.85em;margin:6px 0}
input[type=datetime-local]{display:block;width:100%;min-width:0;max-width:100%;box-sizing:border-box;appearance:none;-webkit-appearance:none}
input[type=datetime-local]::-webkit-date-and-time-value{min-width:0;margin:0;text-align:start}
.grid>*{min-width:0}
.warmth[type=range]{display:block;width:100%;appearance:none;-webkit-appearance:none;height:14px;border-radius:12px;background:linear-gradient(90deg,#ffb568,#fff9ec 51%,#adcfff);border:1px solid var(--ff-outline)}
.warmth::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border:2px solid var(--ink);background:var(--page);border-radius:50%}
.warmth::-moz-range-thumb{width:17px;height:17px;border:2px solid var(--ink);background:var(--page);border-radius:50%}
.card,details,.hero{padding:var(--ff-inset)}
summary{min-height:0;padding-block:4px;line-height:1.4;border-radius:7px}
.check{min-height:30px}
.row,.compact-actions,.guest-actions{gap:var(--ff-control-gap)}
.compact-actions,.section-actions{display:flex;flex-wrap:wrap;align-items:center}
.section-actions>button,.compact-actions>button{flex:0 1 auto}
@media(max-width:720px){.section-actions{display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}.section-actions>button{grid-column:span 2}.section-actions:has(>button:nth-child(5))>button:nth-last-child(-n+2){grid-column:span 3}.section-actions:has(>button:nth-child(4)):not(:has(>button:nth-child(5)))>button{grid-column:span 3}}
@media(max-width:450px){.section-actions>button{grid-column:span 3}.section-actions:has(>button:nth-child(5))>button:last-child,.section-actions:not(:has(>button:nth-child(4)))>button:last-child{grid-column:span 6}}

.toolbar-set{display:flex;gap:var(--ff-control-gap);flex-wrap:wrap;margin-block:0 16px}
.toolbar-set .section-actions{margin:0}
.results,.selected-list{padding:5px;scrollbar-gutter:stable}
.results button.on small{color:inherit}
.results button{margin-block:0 10px}
.selected-list{gap:var(--ff-control-gap);margin-bottom:var(--ff-control-gap)}
.selected-targets .clear-targets{margin:0}
.color-choice{display:inline-flex;align-items:center;gap:8px}
.color-choice .chip{margin:0}
.overview-switch{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px}
.overview-switch .compact-actions{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.overview-switch .compact-actions button{padding-inline:7px;height:100%}

.chip[data-warm]{background:#ffd6a1}
.picker-section{margin-block:12px;padding:var(--ff-inset);background:var(--ff-nested);border:1px solid var(--ff-border);border-radius:12px}
dialog .names button{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:3px 8px;margin:0 0 4px;border-radius:6px;border-color:transparent;background:transparent;color:var(--ink)}
.names button[aria-pressed=true]{background:var(--ff-selected)!important;color:var(--page)!important}
.names button .chosen{visibility:hidden;margin-inline-start:auto}
.names button[aria-pressed=true] .chosen{visibility:visible}
</style><div class="viewport" tabindex="0" role="region" aria-label="Flicker Fox controls"><header><div class="top"><button aria-label="Open Home Assistant menu" class="logo" data-click="${this.bind(() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true })))}"><img alt="" src="/flicker_fox_static/0.6.3/icon.png">Flicker Fox</button><div class="switch-picker">${pick}${filterControl}</div>${nav}</div></header><main>
 ${d ? `<p class="${this.data.vacation[this.key] ? "warn" : d.online && d.ready ? "good" : "bad"}">● ${this.data.vacation[this.key] ? "Rules suspended" : !d.online ? "Unavailable" : !d.ready ? "LED commands unavailable · check adapter" : "Reporting"} · ${esc(d.model)}</p>` : ""}
 ${draft && !this.dirty && draft.revision === this.data.revision ? this.edit("Recover unsaved changes", () => (this.cfg = copy(draft.cfg))) : ""}
 <h1>${views[this.page]}${this.page === 0 ? this.info("Flicker Fox focuses on smart bulbs, programmable gestures and LED notifications. Conventional wired load controls are in Advanced Electrical Settings.") : ""}</h1>${this.profileUndo ? this.profileBanner() : ""}${this.page !== 1 && this.s?.buttons.some((b) => b.actions.some((a) => a.legacyTargets?.length)) ? '<div class="card"><p class="warn">Some actions are paused until you review their targets.</p>' + this.btn("Review targets in Button Manager", () => this.go(1)) + "</div>" : ""}${content}
 <hr><div class="row"><small>Flicker Fox · 0.6.3</small>${this.btn(
   this.dirty ? "Discard & reload" : "Refresh",
   async () => {
     if (this.dirty && !confirm("Discard pending changes?")) return;
     this.dirty = false;
     delete this.h.connection.flickerFoxDraft;
     await this.load();
   },
 )}</div></main>
 <div id="message" role="status"></div><div class="tools">${this.btn("↑ Top", () => (this.scroller.scrollTop = 0))}<button class="primary" id="save" data-click="${this.bind(() => this.save())}">${this.dirty ? "Save changes •" : "Save"}</button></div></div>`;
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
    const page = this.page;
    for (const el of this.root.querySelectorAll("details[data-key]"))
      el.ontoggle = () => {
        if (el.isConnected && this.page === page)
          this.rememberSection(el, page);
      };
    this.scroller = this.root.querySelector(".viewport");
    this.scroller.scrollTop = y;
    if (focusedLabel && focusedSection) {
      const section = [...this.root.querySelectorAll("details[data-key]")].find(
        (el) => el.dataset.key === focusedSection,
      );
      [...(section?.querySelectorAll("[aria-label]") || [])]
        .find((el) => el.getAttribute("aria-label") === focusedLabel)
        ?.focus({ preventScroll: true });
    }
    this.bindHelp();
    this.animate();
  }
}
if (!customElements.get("flicker-fox-content-v063"))
  customElements.define("flicker-fox-content-v063", FoxPanel);
