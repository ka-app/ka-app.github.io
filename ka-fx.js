/* Ka landing effects: animated background (React Bits Orb / Gradient ASCII / Dot Grid),
   smooth anchor scrolling, nav that tightens on scroll, scroll-revealed headings,
   decrypted refusal text, click sparks, magnetic buttons and the founder gift. */
(function () {
  var root = document.documentElement;
  var RED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var theme = function () { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; };

  /* ---------- background ---------- */
  var variant = root.getAttribute("data-bg") || "orb";
  var hasGL = (function () { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } })();
  if (!hasGL) root.classList.add("nogl");
  var PROPS = {
    orb: function (t) { return t === "dark"
      ? { colors: ["#60A5FA", "#1E3A8A", "#0B1A44"], backgroundColor: "#09090B", clickPulse: false, size: innerWidth < 700 ? 1.18 : 0.97, glow: 1.2, hoverIntensity: 1.2 }
      : { colors: ["#60A5FA", "#1D4ED8", "#FFFFFF"], backgroundColor: "#FFFFFF", size: innerWidth < 700 ? 1.5 : 1.05, glow: 0.6, bleed: 0.2, highlight: 0.5, hoverIntensity: 1.2 }; },
    ascii: function (t) { return t === "dark"
      ? { colors: ["#0B1A44", "#1E3A8A", "#60A5FA", "#A5C8FF"], shape: "horizon", cellSize: 16, density: 0.75, glyphOpacity: 0.7, gradientOpacity: 0.85, flow: 0.4, clickEffect: "wave" }
      : { colors: ["#EFF6FF", "#BFDBFE", "#3B82F6", "#1E3A8A"], shape: "horizon", cellSize: 16, density: 0.75, glyphOpacity: 0.6, gradientOpacity: 0.75, flow: 0.4, clickEffect: "wave", lightMode: true }; },
    dots: function (t) { return t === "dark"
      ? { dotSize: 3, gap: 22, baseColor: "#1D2433", activeColor: "#60A5FA", proximity: 150, shockRadius: 260, shockStrength: 4 }
      : { dotSize: 3, gap: 22, baseColor: "#D5DBE6", activeColor: "#1D4ED8", proximity: 150, shockRadius: 260, shockStrength: 4 }; }
  };
  var MAKER = { orb: "Orb", ascii: "GradientASCII", dots: "DotGrid" };
  var host = variant === "dots" ? $("#pageBg") : $("#heroBg");
  var destroy = null;
  function mountBg() {
    if (!hasGL || !host || !window.KaBG) return;
    if (destroy) destroy();
    destroy = window.KaBG[MAKER[variant]](host, PROPS[variant](theme()));
  }
  mountBg();
  document.addEventListener("coffre:theme", function () { requestAnimationFrame(mountBg); });

  /* ---------- smooth anchor scrolling (no jump) ---------- */
  var ease = function (t) { return t < .5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2; };
  var scrolling = 0;
  function glide(y) {
    if (RED) { scrollTo(0, y); return; }
    var from = scrollY, dist = y - from, dur = Math.min(1400, Math.max(650, Math.abs(dist) * .45)), t0 = performance.now(), id = ++scrolling;
    var stop = function () { scrolling++; };
    addEventListener("wheel", stop, { passive: true, once: true }); addEventListener("touchstart", stop, { passive: true, once: true });
    (function step(now) { if (id !== scrolling) return; var k = Math.min(1, (now - t0) / dur); scrollTo(0, from + dist * ease(k)); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    var id = a.getAttribute("href"); if (id.length < 2) return;
    var t = id === "#top" ? document.body : document.getElementById(id.slice(1)); if (!t) return;
    e.preventDefault();
    glide(id === "#top" ? 0 : t.getBoundingClientRect().top + scrollY - 84);
    history.replaceState(null, "", id);
    if (t !== document.body) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
  });

  /* ---------- nav pulls in toward the centre once you scroll ---------- */
  var nav = $(".nav");
  var onScroll = function () { nav.classList.toggle("tight", scrollY > 40); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- section titles reveal word by word (React Bits ScrollReveal / BlurText) ---------- */
  $$("main h2.fade").forEach(function (h) {
    if (h.querySelector(".sw")) return;
    var i = 0;
    h.innerHTML = h.innerHTML.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) || !w ? w : '<span class="sw" style="--i:' + (i++) + '">' + w + "</span>"; }).join("");
  });

  /* ---------- decrypted text (React Bits DecryptedText) ---------- */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?";
  function decrypt(el) {
    var final = el.getAttribute("data-text") || el.textContent; el.setAttribute("data-text", final);
    if (RED) { el.textContent = final; return; }
    var n = 0, total = final.length;
    clearInterval(el._t);
    el._t = setInterval(function () {
      n += Math.max(1, Math.round(total / 22));
      el.textContent = final.split("").map(function (c, k) { return k < n || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]; }).join("");
      if (n >= total) { clearInterval(el._t); el.textContent = final; }
    }, 40);
  }
  var refuse = $("#refuse"), nos = $("#nosrc");
  if (refuse && nos) new MutationObserver(function () { if (refuse.classList.contains("on")) decrypt(nos); }).observe(refuse, { attributes: true, attributeFilter: ["class"] });
  var why = $("#why-t");
  if (why) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); setTimeout(function () { decrypt(why); }, 200); } }, { threshold: .6 }).observe(why);

  /* ---------- magnetic buttons (React Bits Magnet) ---------- */
  if (!RED && matchMedia("(hover:hover)").matches) $$(".magnet").forEach(function (b) {
    var pad = 70;
    addEventListener("pointermove", function (e) {
      var r = b.getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2;
      var inside = Math.abs(e.clientX - mx) < r.width / 2 + pad && Math.abs(e.clientY - my) < r.height / 2 + pad;
      b.style.transform = inside ? "translate3d(" + ((e.clientX - mx) / 5).toFixed(1) + "px," + ((e.clientY - my) / 5).toFixed(1) + "px,0)" : "";
    }, { passive: true });
  });

  /* ---------- founder gift, bottom right ---------- */
  var gw = $("#giftWrap"), gift = $("#gift"), card = $("#giftCard");
  var dismissed = false; try { dismissed = localStorage.getItem("ka-gift") === "off"; } catch (e) {}
  if (gw && !dismissed) {
    var show = function () { gw.classList.toggle("show", scrollY > innerHeight * .6 && !nearJoin()); };
    var join = $("#join");
    var nearJoin = function () { if (!join) return false; var r = join.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
    addEventListener("scroll", show, { passive: true }); show();
    var setOpen = function (o) { card.hidden = !o; gift.setAttribute("aria-expanded", o); gw.classList.toggle("open", o); };
    gift.addEventListener("click", function () { setOpen(card.hidden); if (window.Coffre) Coffre.track("gift-open"); });
    $$("[data-gift-close]").forEach(function (x) { x.addEventListener("click", function () { setOpen(false); gw.remove(); try { localStorage.setItem("ka-gift", "off"); } catch (e) {} }); });
    $$("[data-founder]", card).forEach(function (b) { b.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !card.hidden) { setOpen(false); gift.focus(); } });
  } else if (gw) gw.remove();
})();
