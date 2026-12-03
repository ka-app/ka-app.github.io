/* Ka landing core: theme, waitlist form, founder fake door, optional counting.
   Shared by every art direction. Paste your endpoints below. */
(function () {
  // Form service: Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz"
  var FORM_ENDPOINT = "https://formspree.io/f/xvkaekaz";
  // Cookie-free visit counter (GoatCounter). Visits with ?ref=hn, ?ref=reddit… show up per source in its dashboard.
  // Set it to "https://<your-code>.goatcounter.com/count" once the GoatCounter site exists.
  var GOATCOUNTER = "https://lorenzo1208.goatcounter.com/count";

  var root = document.documentElement;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  // Theme: data-theme on <html>; CSS uses light-dark() driven by color-scheme.
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    store.set("coffre-theme", t);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
    document.dispatchEvent(new CustomEvent("coffre:theme", { detail: t }));
  }
  var saved = store.get("coffre-theme");
  if (saved) setTheme(saved); else setTheme(currentTheme());
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-theme-toggle]");
    if (b) setTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  if (GOATCOUNTER) { var g = document.createElement("script"); g.async = true; g.src = "https://gc.zgo.at/count.js"; g.dataset.goatcounter = GOATCOUNTER; document.head.appendChild(g); }
  function track(name) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {} }

  var ref = new URLSearchParams(location.search).get("ref") || document.referrer || "direct";
  var MSG = {
    beta: "You're on the list. One short email per release, nothing else.",
    founder: "Thank you. You'll be the first to know when supporter licences open.",
    bad: "Please enter a valid email.",
    fail: "Something went wrong. Please try again in a minute.",
    preview: "Preview: no form service is connected yet, so nothing was sent."
  };
  function valid(v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); }

  function send(form, intent, extra) {
    var ok = form.querySelector("[data-ok]"), err = form.querySelector("[data-err]");
    err.hidden = true;
    var email = form.email.value.trim();
    if (!valid(email)) { err.textContent = MSG.bad; err.hidden = false; form.email.focus(); return Promise.resolve(false); }
    function done(msg) {
      ok.textContent = msg; ok.hidden = false; form.classList.add("is-done");
      document.dispatchEvent(new CustomEvent("coffre:signup", { detail: { intent: intent, form: form } }));
      return true;
    }
    if (!FORM_ENDPOINT) return Promise.resolve(done(MSG.preview));
    var os = form.querySelector("input[name=os]:checked");
    var body = Object.assign({ email: email, intent: intent, ref: ref, os: os ? os.value : "", _subject: "Ka: " + intent }, extra || {});
    return fetch(FORM_ENDPOINT, { method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw 0; form.querySelectorAll("input,button[type=submit]").forEach(function (i) { i.disabled = true; }); track(intent + "-signup"); return done(MSG[intent]); })
      .catch(function () { err.textContent = MSG.fail; err.hidden = false; return false; });
  }

  function bind() {
    var beta = document.getElementById("beta-form");
    if (beta) beta.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var trust = Array.prototype.map.call(beta.querySelectorAll("input[name=trust]:checked"), function (i) { return i.value; }).join(", ");
      send(beta, "beta", { trust: trust });
    });
    var dlg = document.getElementById("founder-dialog"), fform = document.getElementById("founder-form");
    document.querySelectorAll("[data-founder]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault(); track("founder-click");
        if (!dlg) return;
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
        document.dispatchEvent(new CustomEvent("coffre:founder-open"));
        var f = document.getElementById("founder-email"); if (f) setTimeout(function () { f.focus(); }, 60);
      });
    });
    document.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", function () { dlg.close ? dlg.close() : dlg.removeAttribute("open"); }); });
    if (dlg) dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    if (fform) fform.addEventListener("submit", function (ev) { ev.preventDefault(); send(fform, "founder", {}); });
    var bform = document.getElementById("beta-pop-form");
    if (bform) bform.addEventListener("submit", function (ev) { ev.preventDefault(); send(bform, "beta", { source: "popup" }); });
    document.querySelectorAll('a[href="#join"]').forEach(function (a) { a.addEventListener("click", function () { track("beta-cta-click"); }); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind); else bind();

  window.Ka = window.Coffre = { track: track, setTheme: setTheme, theme: currentTheme,
    reduced: window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches };
})();
