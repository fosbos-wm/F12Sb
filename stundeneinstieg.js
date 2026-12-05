/* Stundeneinstieg: verknüpft Termine im Wochenplan mit der passenden Digitalen Tafel.
   Beim Planen: Art „Einführung ins Thema“ wählen, dann das Thema (nach LB1–LB4 sortiert).
   Neue Einführung anlegen:
   1. Tafel in tafeln-einstieg/lb1 … lb4 hochladen.
   2. Unten in TAFELN eine Zeile ergänzen.
   3. In index.html die Versionsnummer hinter stundeneinstieg.js erhöhen. */
(function () {
  "use strict";

  var VORSATZ = "Einführung: "; /* so heißt der Termin im Wochenplan */
  var ART = "Einführung ins Thema";
  var TAFELN = [
    { lb: 2, nr: 1, titel: "Der Begriff Persönlichkeit",
      datei: "tafeln-einstieg/lb2/lb2-01_persoenlichkeit/01_rucksack.html?v=1",
      alt: /begriff.{0,6}pers(ö|oe)nlichkeit/i }
  ];

  var LB = {
    1: { name: "Entwicklung", farbe: "#3F7FC1" },
    2: { name: "Persönlichkeit und Identität", farbe: "#8A64B8" },
    3: { name: "Soziale Arbeit", farbe: "#3C9A6B" },
    4: { name: "Kommunikation", farbe: "#C9773A" }
  };

  /* Termine im Wochenraster und in den Wochenübersichten (Lehrkräfte und Schüler:innen) */
  var EINTRAG = ".lxg-t, .lx3-t, .lxs-ev, .lxs-wz, .lxs-tz > span";
  /* Diese Terminarten behalten ihr bisheriges Verhalten, auch wenn das Thema im Titel steht */
  var ANDERE = /k-?prim|selbstlernkurs|fachaufsatz|check-?(in|out)|lernrallye|\btest\b|übung|projekt|rückgabe|feedback|lernstandsgespräch/i;

  function tafelZu(el) {
    var text = (el.textContent || "") + " " + (el.getAttribute("title") || "");
    var genau = TAFELN.filter(function (t) { return text.indexOf(VORSATZ + t.titel) >= 0; })[0];
    if (genau) return genau;
    if (ANDERE.test(text)) return null;
    return TAFELN.filter(function (t) { return t.alt && t.alt.test(text); })[0] || null;
  }

  function treffer(ev) {
    var z = ev.target;
    if (!z || !z.closest || z.closest("button, a")) return null;
    var el = z.closest(EINTRAG);
    var t = el && tafelZu(el);
    return t ? t : null;
  }

  /* ---------- Weg zurück zum Termin (Details, Löschen) ----------
     Ein Klick auf den Termin öffnet die Tafel statt des Termin-Fensters der App. Deshalb führt ein Knopf dorthin. */
  function terminKnopf(box, termin) {
    if (!termin) return;
    var info = termin.closest("[data-ptinfo]"), raster = termin.closest(".lxg-t");
    if (!info && !raster) return;
    var id = info && info.getAttribute("data-ptinfo");
    var k = document.createElement("button");
    k.type = "button";
    k.className = "se-termin";
    k.textContent = info ? "Termin-Details" : "Termin löschen";
    k.onclick = function () {
      schliessen();
      if (info) {
        /* Hilfselement: löst das Termin-Fenster der App aus, ohne die Tafel erneut zu öffnen */
        var x = document.createElement("span");
        x.setAttribute("data-ptinfo", id);
        x.hidden = true;
        document.body.appendChild(x);
        x.click();
        x.remove();
        return;
      }
      /* Planungsraster: zur Liste mit den Löschen-Knöpfen springen */
      var kopf = Array.prototype.filter.call(document.querySelectorAll(".lxw-liste > h4"), function (h) {
        return h.textContent.indexOf("Geplante Pflichttermine") >= 0;
      })[0];
      if (kopf) kopf.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    box.querySelector(".se-kopf").insertBefore(k, box.querySelector(".se-zu"));
  }

  /* ---------- Vollbild-Ansicht der Tafel ---------- */
  var offen = null;

  function schliessen() {
    if (!offen) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    offen.remove();
    offen = null;
    document.documentElement.style.overflow = "";
  }

  function oeffnen(t, termin) {
    schliessen();
    var box = document.createElement("div");
    box.className = "se-ansicht";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Digitale Tafel: " + t.titel);
    box.style.setProperty("--lb", LB[t.lb].farbe);
    box.innerHTML = '<div class="se-kopf"><span class="se-chip">LB ' + t.lb + '</span><b></b>' +
      '<button type="button" class="se-zu">✕ Schließen</button></div>' +
      '<div class="se-hinweis">Handy quer drehen, dann ist die Tafel größer.</div>' +
      '<div class="se-buehne"><iframe allow="fullscreen" allowfullscreen></iframe></div>';
    box.querySelector("b").textContent = "Einführung in die Unterrichtsstunde · " + t.titel;
    box.querySelector(".se-zu").onclick = schliessen;
    var f = box.querySelector("iframe");
    f.title = t.titel;
    terminKnopf(box, termin);
    f.onload = function () {
      try {
        f.contentWindow.focus();
        f.contentWindow.addEventListener("keydown", function (e) { if (e.key === "Escape") schliessen(); });
      } catch (e) {}
    };
    f.src = t.datei + "#embed-1";
    document.body.appendChild(box);
    document.documentElement.style.overflow = "hidden";
    offen = box;
    einpassen();
  }

  /* Die Tafeln sind für den Beamer (16:9) gebaut: auf kleinen Bildschirmen als Ganzes verkleinern */
  function einpassen() {
    if (!offen) return;
    var b = offen.querySelector(".se-buehne"), f = b.querySelector("iframe");
    var w = b.clientWidth, h = b.clientHeight;
    if (w >= 1000 && h >= 500) { f.style.cssText = ""; return; }
    var s = Math.min(w / 1366, h / 768);
    f.style.cssText = "width:1366px;height:768px;transform-origin:0 0;transform:scale(" + s + ");" +
      "left:" + (w - 1366 * s) / 2 + "px;top:" + (h - 768 * s) / 2 + "px";
  }
  window.addEventListener("resize", einpassen);

  /* Vor den Handlern der App abfangen (sonst würde z. B. die Stunde im Raster markiert) */
  window.addEventListener("mousedown", function (ev) {
    if (treffer(ev)) { ev.stopPropagation(); ev.preventDefault(); }
  }, true);
  window.addEventListener("click", function (ev) {
    var t = treffer(ev);
    if (t) { ev.stopPropagation(); ev.preventDefault(); oeffnen(t, ev.target.closest(EINTRAG)); }
  }, true);
  window.addEventListener("keydown", function (ev) {
    if (offen && ev.key === "Escape") { schliessen(); return; }
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.closest) {
      var t = treffer(ev);
      if (t) { ev.stopPropagation(); ev.preventDefault(); oeffnen(t, ev.target.closest(EINTRAG)); }
    }
  }, true);
  window.addEventListener("hashchange", schliessen);

  /* ---------- Ordner auf der Seite „Digitale Tafel“ (nur Lehrkräfte) ---------- */
  var ordnerOffen = {};

  function ordner() {
    var inhalt = document.getElementById("content");
    if (!inhalt || location.hash !== "#tafel" || inhalt.querySelector(".se-ordner")) return;
    /* Den Knopf „Neue Tafel“ gibt es nur für Lehrkräfte */
    if (!inhalt.querySelector("[onclick*=\"openWhiteboardForm('tafel')\"]")) return;
    var anker = inhalt.querySelector(".wb-gitter");
    if (!anker) return;

    var haupt = document.createElement("details");
    haupt.className = "se-ordner";
    haupt.open = true;
    haupt.innerHTML = "<summary>Einführung in die Unterrichtsstunde</summary>";

    [1, 2, 3, 4].forEach(function (n) {
      var liste = TAFELN.filter(function (t) { return t.lb === n; });
      var d = document.createElement("details");
      d.className = "se-lb";
      d.style.setProperty("--lb", LB[n].farbe);
      d.open = ordnerOffen[n] !== undefined ? ordnerOffen[n] : liste.length > 0;
      d.addEventListener("toggle", function () { ordnerOffen[n] = d.open; });
      d.innerHTML = "<summary>LB " + n + " · " + LB[n].name + " <small>" + liste.length + "</small></summary>";
      var gitter = document.createElement("div");
      gitter.className = "se-gitter";
      liste.forEach(function (t) {
        var k = document.createElement("button");
        k.type = "button";
        k.className = "se-karte";
        k.innerHTML = "<b></b><small>Nr. " + t.nr + " · 3 Tafelseiten</small>";
        k.querySelector("b").textContent = t.titel;
        k.onclick = function () { oeffnen(t); };
        gitter.appendChild(k);
      });
      if (!liste.length) gitter.innerHTML = '<span class="se-leer">Noch keine Tafel.</span>';
      d.appendChild(gitter);
      haupt.appendChild(d);
    });
    anker.parentNode.insertBefore(haupt, anker);
  }

  /* ---------- Auswahl beim Einplanen: Art „Einführung ins Thema“ ---------- */
  function wert(id, v) {
    var x = document.getElementById(id);
    if (!x) return;
    x.value = v;
    x.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function gewaehlt() {
    var w = document.getElementById("seThema");
    return w && w.value !== "" ? TAFELN[Number(w.value)] : null;
  }

  function themaUebernehmen() {
    var t = gewaehlt(), titel = document.getElementById("ptTitel");
    if (!titel) return;
    if (t) {
      titel.value = VORSATZ + t.titel;
      wert("ptFach", "Pädagogik / Psychologie");
      wert("ptLb", String(t.lb));
    } else if (titel.value.indexOf(VORSATZ) === 0) {
      titel.value = "";
    }
  }

  function auswahlZeigen() {
    var art = document.getElementById("ptArt"), wrap = document.getElementById("seThemaWrap");
    if (!art || !wrap) return;
    var an = art.value === ART;
    wrap.hidden = !an;
    ["ptLbWrap", "ptNeuWrap"].forEach(function (id) {
      var x = document.getElementById(id);
      if (x && an) x.hidden = true;
    });
  }

  function auswahlEinbauen() {
    var art = document.getElementById("ptArt");
    if (!art || document.getElementById("seThemaWrap")) return;
    var o = document.createElement("option");
    o.textContent = ART;
    art.insertBefore(o, art.options[1] || null);

    var wrap = document.createElement("label");
    wrap.id = "seThemaWrap";
    wrap.hidden = true;
    wrap.textContent = "Einführungsthema (öffnet die Digitale Tafel)";
    var wahl = document.createElement("select");
    wahl.id = "seThema";
    wahl.add(new Option("Bitte wählen", ""));
    [1, 2, 3, 4].forEach(function (n) {
      var g = document.createElement("optgroup");
      g.label = "LB " + n + " · " + LB[n].name;
      TAFELN.forEach(function (t, i) {
        if (t.lb === n) g.appendChild(new Option(t.nr + ". " + t.titel, String(i)));
      });
      if (!g.children.length) {
        var leer = new Option("noch keine Einführung vorhanden", "");
        leer.disabled = true;
        g.appendChild(leer);
      }
      wahl.appendChild(g);
    });
    wrap.appendChild(wahl);
    var zeile = art.closest("label");
    zeile.parentNode.insertBefore(wrap, zeile.nextSibling);

    wahl.addEventListener("change", themaUebernehmen);
  }

  /* läuft nach dem Handler der App, damit unsere Anzeige gilt */
  window.addEventListener("change", function (ev) {
    if (!ev.target || ev.target.id !== "ptArt") return;
    if (ev.target.value !== ART) {
      var w = document.getElementById("seThema");
      if (w) { w.value = ""; themaUebernehmen(); }
    }
    auswahlZeigen();
  });

  /* Ohne Thema nicht speichern */
  window.addEventListener("click", function (ev) {
    var k = ev.target.closest && ev.target.closest('[data-wa="ptsave"]');
    var art = document.getElementById("ptArt");
    if (!k || !art || art.value !== ART) return;
    if (!gewaehlt()) {
      ev.stopPropagation();
      ev.preventDefault();
      alert("Bitte ein Einführungsthema wählen.");
      return;
    }
    themaUebernehmen();
  }, true);

  /* Anklickbare Termine kennzeichnen */
  function markieren() {
    document.querySelectorAll(EINTRAG).forEach(function (el) {
      if (!el.classList.contains("se-link") && tafelZu(el)) el.classList.add("se-link");
    });
  }

  var geplant = false;
  function pruefen() {
    if (geplant) return;
    geplant = true;
    requestAnimationFrame(function () { geplant = false; markieren(); ordner(); auswahlEinbauen(); });
  }

  var css = document.createElement("style");
  css.textContent =
    ".se-link{cursor:pointer!important;text-decoration:underline;text-underline-offset:2px}" +
    ".se-link:hover{filter:brightness(.93)}" +
    ".se-ansicht{position:fixed;inset:0;z-index:100000;background:#0F1420;display:flex;flex-direction:column}" +
    ".se-kopf{display:flex;align-items:center;gap:10px;padding:8px 12px;background:#fff;border-bottom:5px solid var(--lb);color:#1B2A47}" +
    ".se-kopf b{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}" +
    ".se-chip{background:var(--lb);color:#fff;border-radius:999px;padding:3px 10px;font-size:13px;font-weight:700;white-space:nowrap}" +
    ".se-zu{border:0;border-radius:10px;padding:8px 14px;background:#1B2A47;color:#fff;font-weight:700;cursor:pointer;white-space:nowrap}" +
    ".se-termin{border:2px solid #1B2A47;border-radius:10px;padding:6px 12px;background:#fff;color:#1B2A47;font-weight:700;cursor:pointer;white-space:nowrap}" +
    ".se-buehne{flex:1;min-height:0;position:relative;overflow:hidden}" +
    ".se-buehne iframe{position:absolute;left:0;top:0;width:100%;height:100%;border:0}" +
    ".se-hinweis{display:none;color:#fff;text-align:center;font-size:13px;padding:8px}" +
    "@media (max-width:700px) and (orientation:portrait){.se-hinweis{display:block}}" +
    ".se-ordner{margin:0 0 18px;border:1px solid #d8e2ec;border-radius:16px;padding:12px 16px;background:#fff}" +
    ".se-ordner>summary{font-size:20px;font-weight:700;cursor:pointer}" +
    ".se-lb{margin-top:10px;border-left:6px solid var(--lb);border-radius:12px;padding:10px 14px;background:#f7f9fb;background:color-mix(in srgb,var(--lb) 9%,#fff)}" +
    ".se-lb>summary{cursor:pointer;font-weight:700;color:var(--lb)}" +
    ".se-lb>summary small{margin-left:6px;background:var(--lb);color:#fff;border-radius:999px;padding:1px 8px}" +
    ".se-gitter{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}" +
    ".se-karte{display:flex;flex-direction:column;gap:4px;text-align:left;min-width:230px;padding:14px 16px;border:1px solid var(--lb);border-top:6px solid var(--lb);border-radius:12px;background:#fff;color:#1B2A47;cursor:pointer;font:inherit}" +
    ".se-leer{color:#6b7785;font-size:13px}";
  document.head.appendChild(css);

  new MutationObserver(pruefen).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("hashchange", pruefen);
  pruefen();
})();
