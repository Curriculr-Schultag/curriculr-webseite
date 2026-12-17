(function () {
  "use strict";
  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");
  var pan = document.getElementById("pan");
  var state = { all: [], cats: [], active: "alle" };
  document.getElementById("jahr").textContent = new Date().getFullYear();

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function link(href, text, cls) {
    var a = el("a", { href: href, "class": "btn btn-sm " + cls, text: text });
    if (/^https?:/.test(href)) a.rel = "noopener";
    return a;
  }

  /* Ledger-Zeile */
  function row(p, catLabel) {
    var meta = [catLabel, p.type, p.status, p.dataClass ? "Datenklasse " + p.dataClass : null].filter(Boolean).join(", ");
    var metaP = el("p", { "class": "meta", text: meta });
    if (p.privateRepo) {
      metaP.appendChild(document.createTextNode(". "));
      metaP.appendChild(el("span", { "class": "warn", text: "Code nicht öffentlich" }));
    }
    return el("li", {}, [el("article", { "class": "card" }, [
      el("div", {}, [el("h3", { text: p.name }), el("p", { "class": "tag", text: p.tagline })]),
      el("div", {}, [el("p", { "class": "desc", text: p.description }), metaP]),
      el("div", { "class": "actions" }, [
        p.live ? link(p.live, "Öffnen", "btn-solid") : null,
        p.download ? link(p.download, "Herunterladen", "btn-solid") : null,
        p.repo ? link(p.repo, "Code auf GitHub", "btn-line") : null,
        p.repoNote ? el("p", { "class": "note", text: p.repoNote }) : null
      ])
    ])]);
  }

  function render() {
    grid.textContent = "";
    var list = state.all.filter(function (p) { return state.active === "alle" || p.category === state.active; });
    if (!list.length) { grid.appendChild(el("li", { "class": "empty", text: "Hier gibt es noch keine Projekte." })); return; }
    list.forEach(function (p) {
      var c = state.cats.filter(function (x) { return x.id === p.category; })[0];
      grid.appendChild(row(p, c ? c.label : ""));
    });
  }

  function renderFilters() {
    filters.textContent = "";
    [{ id: "alle", label: "Alle" }].concat(state.cats).forEach(function (c) {
      var count = c.id === "alle" ? state.all.length : state.all.filter(function (p) { return p.category === c.id; }).length;
      var b = el("button", { type: "button", "class": "chip", "aria-pressed": String(state.active === c.id), text: c.label + " (" + count + ")" });
      b.addEventListener("click", function () { state.active = c.id; renderFilters(); render(); });
      filters.appendChild(b);
    });
  }

  /* Galeriestreifen: Projekte mit Screenshot, wechselnde Formate */
  function renderPan() {
    var shapes = ["tall", "low", "square", "wide"];
    state.all.filter(function (p) { return p.shot && p.live; }).forEach(function (p, i) {
      var fig = el("figure", { "class": shapes[i % shapes.length] }, [
        el("a", { href: p.live, rel: "noopener", draggable: "false" }, [
          el("div", { "class": "art" }, [el("img", { src: p.shot, alt: p.shotAlt || "", width: 1200, height: 750, draggable: "false" })]),
          el("figcaption", {}, [el("b", { text: p.name }), document.createTextNode(p.tagline)])
        ])
      ]);
      pan.appendChild(fig);
    });
    var down = false, startX = 0, startLeft = 0, moved = false;
    pan.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = pan.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; pan.classList.add("drag"); }
      if (moved) pan.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function () { down = false; pan.classList.remove("drag"); });
    pan.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    pan.addEventListener("keydown", function (e) {
      if (e.target !== pan) return;
      var step = Math.round(pan.clientWidth * 0.6);
      if (e.key === "ArrowRight") { pan.scrollBy({ left: step }); e.preventDefault(); }
      if (e.key === "ArrowLeft") { pan.scrollBy({ left: -step }); e.preventDefault(); }
    });
  }

  fetch("projects.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { state.all = d.projects; state.cats = d.categories; renderFilters(); render(); renderPan(); })
    .catch(function () {
      grid.textContent = "";
      grid.appendChild(el("li", { "class": "empty" }, [document.createTextNode("Die Projektliste konnte nicht geladen werden. Alle Projekte stehen auf "),
        el("a", { href: "https://github.com/Curriculr-Schultag", text: "GitHub" }), document.createTextNode(".")]));
    });
})();
