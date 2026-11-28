(function () {
  "use strict";
  var D = window.DUSGRAD, F = D.firma, Z = D.zgrada;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nf = new Intl.NumberFormat("hr-HR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var m2 = function (n) { return nf.format(n) + " m²"; };
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
  var STATUS = { slobodan: "Slobodan", rezervisan: "Rezerviran", prodan: "Prodan", iznajmljen: "Iznajmljen" };
  var BULB = { slobodan: "is-on", rezervisan: "is-res", prodan: "is-off", iznajmljen: "is-off" };
  var SOBE = ["", "Jednosoban stan", "Dvosoban stan", "Trosoban stan", "Četverosoban stan"];
  var zgradaFull = Z.naziv + " – " + Z.objekt;

  var all = [];
  Z.katovi.forEach(function (k) {
    k.jedinice.forEach(function (u) { u.kat = k; u.poslovni = !!k.poslovni; all.push(u); });
  });
  var byId = function (id) { return all.filter(function (u) { return u.id === id; })[0]; };
  var label = function (u) { return u.poslovni ? "Poslovni prostor " + u.id : "Stan " + u.id; };

  /* ---------- kontakt podaci iz jednog mjesta ---------- */
  $$("[data-tel]").forEach(function (a) { a.href = "tel:" + F.telefonLink; if (!a.closest(".sub")) a.textContent = F.telefon; });
  $$("[data-tel-fields]").forEach(function (a) {
    a.setAttribute("aria-label", "Nazovite " + F.telefon);
    a.innerHTML = F.telefon.split(" ").map(function (g) {
      return '<span class="tel-group" aria-hidden="true">' + g.split("").map(function (ch) { return '<span class="f digits">' + ch + "</span>"; }).join("") + "</span>";
    }).join("");
  });
  $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + F.email; a.textContent = F.email; });
  $$("[data-map]").forEach(function (a) { a.href = F.karta; a.textContent = F.adresa + ", Posušje"; });
  $$("[data-hours]").forEach(function (e) { e.textContent = F.radnoVrijeme; });
  $$("[data-privacy]").forEach(function (a) { a.href = F.privatnost; });
  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $$("[data-zgrada-naziv]").forEach(function (e) { e.textContent = Z.naziv; });
  $$("[data-zgrada-objekt]").forEach(function (e) { e.textContent = Z.objekt; });
  $$("[data-zgrada-full]").forEach(function (e) { e.textContent = zgradaFull; });

  /* ---------- fiksna polja znamenki ---------- */
  $$("[data-fields]").forEach(function (dd, i) {
    var v = dd.getAttribute("data-fields");
    dd.setAttribute("aria-label", String(parseInt(v, 10)));
    dd.innerHTML = v.split("").map(function (ch, j) {
      return '<span class="f" aria-hidden="true" style="--d:' + (900 + i * 220 + j * 70) + 'ms">' + ch + "</span>";
    }).join("");
  });

  /* ---------- semafor zgrade ---------- */
  var board = $("[data-board]");
  var rowsFromBottom = Z.katovi.length;
  Z.katovi.forEach(function (k, ri) {
    var fromBottom = rowsFromBottom - 1 - ri;
    var free = k.jedinice.filter(function (u) { return u.status === "slobodan"; }).length;
    var row = document.createElement("div");
    row.className = "sb-row" + (k.poslovni ? " is-shop" : "");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", k.naziv + ": " + free + " od " + k.jedinice.length + " slobodno");
    var cells = k.jedinice.map(function (u, ci) {
      var span = k.poslovni && k.jedinice.length === 3 && ci === 2 ? " span2" : "";
      var sub = u.poslovni ? "Najam" : '<span class="long">' + u.sobe + (u.sobe === 1 ? " soba" : " sobe") + '</span><span class="short" aria-hidden="true">' + u.sobe + "S</span>";
      return '<button type="button" class="cell ' + BULB[u.status] + span + '" data-unit="' + u.id + '"' +
        ' style="--d:' + (250 + fromBottom * 150 + ci * 55) + 'ms;--c:' + ci + '"' +
        ' aria-label="' + label(u) + ", " + m2(u.povrsina) + ", " + STATUS[u.status].toLowerCase() + '">' +
        '<span class="c-id digits">' + u.id + "</span>" +
        '<span class="c-meta"><span>' + sub + "</span><span>" + nf.format(u.povrsina) + " m²</span></span>" +
        "</button>";
    }).join("");
    row.innerHTML =
      '<span class="sb-label digits" aria-hidden="true">' + k.id + "</span>" +
      '<div class="sb-cells">' + cells + "</div>" +
      '<span class="sb-count digits" aria-hidden="true">' + free + "/" + k.jedinice.length + "</span>";
    board.appendChild(row);
  });
  var freeFlats = all.filter(function (u) { return !u.poslovni && u.status === "slobodan"; }).length;
  $("[data-free]").textContent = pad2(freeFlats);

  if (!reduced) {
    var hero = $(".hero");
    hero.classList.add("is-powering");
    setTimeout(function () { hero.classList.remove("is-powering"); }, 2600);
  }

  /* ---------- tabla za izmjene (detalji stana) ---------- */
  var sub = $("[data-sub]");
  function openUnit(id) {
    var u = byId(id);
    if (!u) return;
    $$(".cell").forEach(function (c) { c.classList.toggle("is-selected", c.getAttribute("data-unit") === id); c.setAttribute("aria-pressed", c.getAttribute("data-unit") === id ? "true" : "false"); });
    $("[data-sub-id]").textContent = u.id;
    $("[data-sub-title]").textContent = label(u);
    var rows = u.poslovni
      ? [["Namjena", u.namjena], ["Površina", m2(u.povrsina)], ["Položaj", "Prizemlje, " + u.strana], ["Status", STATUS[u.status]], ["Najam", "Cijena na upit"]]
      : [["Tip", SOBE[u.sobe]], ["Površina", m2(u.povrsina)], ["Kat", u.kat.naziv], ["Orijentacija", u.strana], ["Status", STATUS[u.status]], ["Cijena", "Na upit"]];
    $("[data-sub-data]").innerHTML = rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");
    var ask = $("[data-sub-ask]");
    var closed = u.status === "prodan" || u.status === "iznajmljen";
    ask.textContent = closed ? "Pitajte za slične" : (u.status === "rezervisan" ? "Lista čekanja" : "Pošaljite upit");
    ask.setAttribute("data-unit-ask", closed ? "" : u.id);
    ask.setAttribute("data-ask-type", u.poslovni ? "Poslovni prostor" : "Stan");
    sub.className = "sub st-" + u.status;
    sub.hidden = false;
    if (!reduced) { sub.classList.remove("flip"); void sub.offsetWidth; sub.classList.add("flip"); }
    $("[data-sub-title]").focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 959px)").matches) sub.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
  }
  function closeUnit() {
    var sel = $(".cell.is-selected");
    sub.hidden = true;
    $$(".cell").forEach(function (c) { c.classList.remove("is-selected"); c.setAttribute("aria-pressed", "false"); });
    if (sel) sel.focus();
  }
  board.addEventListener("click", function (e) {
    var c = e.target.closest(".cell");
    if (c) openUnit(c.getAttribute("data-unit"));
  });
  $("[data-sub-close]").addEventListener("click", closeUnit);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sub.hidden) closeUnit(); });

  /* ---------- najam ---------- */
  var shops = all.filter(function (u) { return u.poslovni; });
  $("[data-rent]").innerHTML = shops.map(function (u) {
    var open = u.status === "slobodan";
    return "<tr>" +
      '<th scope="row"><span class="digits">' + u.id + "</span></th>" +
      '<td class="num">' + m2(u.povrsina) + "</td>" +
      "<td>" + u.namjena + "</td>" +
      '<td><span class="state"><i class="bulb ' + BULB[u.status] + '" aria-hidden="true"></i>' + STATUS[u.status] + "</span></td>" +
      "<td>" + (open ? '<a class="arrow-link" href="#kontakt" data-ask-type="Poslovni prostor" data-unit-ask="' + u.id + '">Upit za ' + u.id + "</a>" : '<span class="muted">Nije slobodan</span>') + "</td>" +
      "</tr>";
  }).join("");

  /* ---------- reference ---------- */
  var refs = D.reference;
  $("[data-ref-count]").textContent = refs.length;
  var replayImg = $("[data-replay]");
  var src = function (r, big) { return "assets/img/" + r.img + (big && r.velika ? "-1600" : "-800") + ".jpg"; };
  $("[data-refs]").innerHTML = refs.map(function (r, i) {
    return '<li class="fx' + (i === 0 ? " is-active" : "") + '">' +
      '<button type="button" class="fx-btn" data-ref="' + i + '" aria-pressed="' + (i === 0) + '">' +
      '<span class="fx-year digits">' + r.godina + "</span>" +
      '<span class="fx-name">' + r.naziv + "</span>" +
      (r.tip ? '<span class="fx-type">' + r.tip + "</span>" : '<span class="fx-type"></span>') +
      "</button>" +
      '<img class="fx-thumb" src="' + src(r, false) + '" alt="' + r.naziv + '" loading="lazy" decoding="async">' +
      "</li>";
  }).join("");
  function showRef(i) {
    var r = refs[i];
    $$(".fx").forEach(function (li, j) { li.classList.toggle("is-active", j === i); $(".fx-btn", li).setAttribute("aria-pressed", String(j === i)); });
    var screen = $(".replay-screen");
    var apply = function () {
      replayImg.src = src(r, true);
      replayImg.alt = r.naziv;
      $("[data-replay-year]").textContent = r.godina;
      $("[data-replay-name]").textContent = r.naziv;
    };
    if (reduced) { apply(); return; }
    screen.classList.remove("wipe"); void screen.offsetWidth; apply(); screen.classList.add("wipe");
  }
  replayImg.src = src(refs[0], true); replayImg.alt = refs[0].naziv;
  $("[data-replay-year]").textContent = refs[0].godina;
  $("[data-replay-name]").textContent = refs[0].naziv;
  $(".replay").removeAttribute("aria-hidden");
  $$(".fx-btn").forEach(function (b) {
    var i = +b.getAttribute("data-ref");
    b.addEventListener("click", function () { showRef(i); });
    b.addEventListener("focus", function () { showRef(i); });
    b.addEventListener("mouseenter", function () { if (!b.closest(".fx").classList.contains("is-active")) showRef(i); });
  });

  /* ---------- forma ---------- */
  var sel = $("[data-unit-select]");
  all.filter(function (u) { return u.status === "slobodan" || u.status === "rezervisan"; }).forEach(function (u) {
    sel.add(new Option(label(u) + " · " + m2(u.povrsina) + (u.status === "rezervisan" ? " (rezerviran)" : ""), u.id));
  });
  var unitField = $("[data-unit-field]");
  function setTopic(t) {
    $$("input[name=tema]").forEach(function (r) { r.checked = r.value === t; });
    unitField.hidden = t === "Građevinski radovi";
  }
  $$("input[name=tema]").forEach(function (r) { r.addEventListener("change", function () { setTopic(r.value); }); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-ask-type]");
    if (!a) return;
    setTopic(a.getAttribute("data-ask-type"));
    var id = a.getAttribute("data-unit-ask");
    sel.value = id && byId(id) ? id : "";
    setTimeout(function () { $("#f-ime").focus({ preventScroll: true }); }, reduced ? 0 : 600);
  });

  var form = $("[data-form]"), status = $("[data-form-status]");
  var checks = [
    ["f-ime", "e-ime", function (v) { return v.trim().length > 1; }],
    ["f-tel", "e-tel", function (v) { return v.replace(/\D/g, "").length >= 6; }],
    ["f-mail", "e-mail", function (v) { return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }]
  ];
  function check(c) {
    var input = $("#" + c[0]), err = $("#" + c[1]), ok = c[2](input.value);
    err.hidden = ok;
    input.setAttribute("aria-invalid", String(!ok));
    if (ok) input.removeAttribute("aria-describedby"); else input.setAttribute("aria-describedby", c[1]);
    return ok;
  }
  checks.forEach(function (c) { $("#" + c[0]).addEventListener("blur", function () { if ($("#" + c[0]).value) check(c); }); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = checks.filter(function (c) { return !check(c); });
    if (bad.length) { $("#" + bad[0][0]).focus(); return; }
    var fd = new FormData(form), data = {};
    fd.forEach(function (v, k) { data[k] = v; });
    var btn = $("button[type=submit]", form);
    status.hidden = false;
    status.className = "form-status";
    if (F.formEndpoint) {
      btn.disabled = true; btn.textContent = "Šaljem…";
      fetch(F.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); status.textContent = "Upit je poslan. Javit ćemo vam se u radno vrijeme."; status.classList.add("ok"); form.reset(); setTopic("Stan"); })
        .catch(function () { status.textContent = "Slanje nije uspjelo. Pokušajte ponovo ili nas nazovite na " + F.telefon + "."; status.classList.add("bad"); })
        .then(function () { btn.disabled = false; btn.textContent = "Pošaljite upit"; });
    } else {
      var body = "Tema: " + data.tema + "\nStan/prostor: " + (data.jedinica || "-") + "\nIme: " + data.ime + "\nTelefon: " + data.telefon + "\nE-pošta: " + (data.email || "-") + "\n\n" + (data.poruka || "");
      window.location.href = "mailto:" + F.email + "?subject=" + encodeURIComponent("Upit: " + data.tema + (data.jedinica ? " " + data.jedinica : "")) + "&body=" + encodeURIComponent(body);
      status.textContent = "Otvorili smo vaš program za e-poštu s pripremljenom porukom. Ako se nije otvorio, nazovite nas na " + F.telefon + ".";
      status.classList.add("ok");
    }
  });
})();
