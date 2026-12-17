(function () {
  "use strict";
  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");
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
  function link(href, text, cls, extra) {
    var a = el("a", Object.assign({ href: href, "class": "btn " + cls, text: text }, extra || {}));
    if (/^https?:/.test(href)) { a.rel = "noopener"; }
    return a;
  }

  function card(p, catLabel) {
    var shot = p.shot
      ? el("div", { "class": "shot" }, [el("img", { src: p.shot, alt: p.shotAlt || "", loading: "lazy", width: 1200, height: 675 })])
      : el("div", { "class": "shot none", "aria-hidden": "true" }, [el("span", { text: ":" }), el("b", { text: p.name.charAt(0) })]);
    var badges = el("div", { "class": "badges" }, [
      el("span", { "class": "badge", text: catLabel }),
      el("span", { "class": "badge", text: p.type }),
      p.status ? el("span", { "class": "badge", text: p.status }) : null,
      p.dataClass ? el("span", { "class": "badge", text: "Datenklasse " + p.dataClass }) : null,
      p.privateRepo ? el("span", { "class": "badge warn", text: "Code nicht öffentlich" }) : null
    ]);
    var actions = el("div", { "class": "actions" }, [
      p.live ? link(p.live, "Öffnen", "btn-solid") : null,
      p.download ? link(p.download, "Herunterladen", "btn-solid") : null,
      p.repo ? link(p.repo, "Code auf GitHub", "btn-line") : null
    ]);
    var body = el("div", { "class": "body" }, [
      el("h3", { text: p.name }),
      el("p", { "class": "tag", text: p.tagline }),
      el("p", { "class": "desc", text: p.description }),
      badges,
      actions,
      p.repoNote ? el("p", { "class": "note", text: p.repoNote }) : null
    ]);
    return el("li", {}, [el("article", { "class": "card" }, [shot, body])]);
  }

  function render() {
    grid.textContent = "";
    var list = state.all.filter(function (p) { return state.active === "alle" || p.category === state.active; });
    if (!list.length) { grid.appendChild(el("li", { "class": "empty", text: "Hier gibt es noch keine Projekte." })); return; }
    list.forEach(function (p) {
      var c = state.cats.filter(function (x) { return x.id === p.category; })[0];
      grid.appendChild(card(p, c ? c.label : ""));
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

  fetch("projects.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) { state.all = d.projects; state.cats = d.categories; renderFilters(); render(); })
    .catch(function () {
      grid.textContent = "";
      var li = el("li", {}, [document.createTextNode("Die Projektliste konnte nicht geladen werden. Alle Projekte stehen auf "),
        el("a", { href: "https://github.com/Curriculr-Schultag", text: "GitHub" }), document.createTextNode(".")]);
      grid.appendChild(li);
    });
})();
