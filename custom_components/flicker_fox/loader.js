// Keep the sidebar usable even if the application bundle cannot be evaluated.
class FlickerFoxLoader extends HTMLElement {
  set hass(value) {
    this.current = value;
    if (this.app) {
      try {
        this.app.hass = value;
      } catch {
        this.fail("Home Assistant state could not be displayed.");
      }
    }
  }

  connectedCallback() {
    this.style.display = "block";
    this.load();
  }

  disconnectedCallback() {
    clearTimeout(this.watch);
    this.attempt = null;
    this.app = null;
  }

  fail(reason) {
    clearTimeout(this.watch);
    this.attempt = null;
    this.app = null;
    // Never log exceptions, state payloads, URLs or server-provided messages.
    console.error("Flicker Fox 0.6.2", reason);
    const notice = document.createElement("section");
    notice.style.cssText = "display:block;padding:24px;max-width:38rem;line-height:1.6";
    notice.setAttribute("role", "alert");
    notice.innerHTML = `<h2>Flicker Fox 0.6.2 failed to load</h2>
      <p></p><button style="min-height:44px;padding:0 18px;border-radius:9999px">Reload panel</button>
      <p>Check Settings → System → Logs in Home Assistant. In a desktop browser,
      open Developer Tools → Console and look for Flicker Fox. Share only the version and error shown here.</p>`;
    notice.querySelector("p").textContent = reason;
    notice.querySelector("button").onclick = () => location.reload();
    this.replaceChildren(notice);
  }

  async load() {
    const attempt = (this.attempt = Symbol());
    this.textContent = "Loading Flicker Fox 0.6.2…";
    this.watch = setTimeout(() => this.fail("The panel or its connection timed out."), 25000);
    try {
      await import("./panel.js");
      if (attempt !== this.attempt) return;
      const app = document.createElement("flicker-fox-content-v062");
      if (typeof app.init !== "function") throw new Error();
      this.app = app;
      app.onLoadFailure = (reason) => {
        if (attempt === this.attempt) this.fail(reason);
      };
      app.onReady = () => {
        if (attempt === this.attempt) clearTimeout(this.watch);
      };
      if (this.current) app.hass = this.current;
      this.replaceChildren(app);
    } catch {
      if (attempt === this.attempt) this.fail("The application script could not load or start.");
    }
  }
}

if (!customElements.get("flicker-fox-panel-v062"))
  customElements.define("flicker-fox-panel-v062", FlickerFoxLoader);
