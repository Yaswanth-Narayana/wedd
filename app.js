(function () {
  "use strict";
  var W = window.INVITE || {};
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, W);
  }
  function mapsDir(url, name) {
    // A short Maps link cannot be turned into a route, so fall back to a destination search.
    var m = /[?&]q=([^&]+)/.exec(url || "");
    if (m) return "https://www.google.com/maps/dir/?api=1&destination=" + m[1];
    return url || ("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(name || ""));
  }
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function pad(n) { return String(n).padStart(2, "0"); }

  /* ---------- fill content ---------- */
  $$("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (v != null && v !== "") el.textContent = v; else if (el.closest(".col") && !el.textContent) el.hidden = true;
  });
  ["venue", "house"].forEach(function (k) {
    var o = W[k] || {};
    $$('[data-link="' + k + '.map"]').forEach(function (a) { a.href = o.mapsUrl || "#"; });
    $$('[data-link="' + k + '.dir"]').forEach(function (a) { a.href = mapsDir(o.mapsUrl, o.name + " " + (o.address || "")); });
  });
  var EVENT = W.eventTitle || "Engagement Ceremony";
  document.title = EVENT + " · " + W.bride + " & " + W.groom;

  var start = new Date(W.start);
  var locale = undefined;
  if (!isNaN(start)) {
    $("#hDate").textContent = start.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("#dDow").textContent = start.toLocaleDateString(locale, { weekday: "long" });
    $("#dDay").textContent = start.getDate();
    $("#dMonth").textContent = start.toLocaleDateString(locale, { month: "long" });
    $("#dYear").textContent = start.getFullYear();
  }

  function fam(p, h, n, names) {
    p = p || {};
    $(h).textContent = p.heading || "";
    $(n).textContent = p.note || "";
    $(names).innerHTML = "";
    (p.names || []).forEach(function (nm, i) {
      if (i) $(names).appendChild(document.createElement("br"));
      $(names).appendChild(document.createTextNode(nm));
    });
  }
  fam(W.brideParents, "#bHead", "#bNote", "#bNames");
  fam(W.groomParents, "#gHead", "#gNote", "#gNames");

  var wrap = $("#contacts");
  (W.contacts || []).forEach(function (c) {
    var a = document.createElement("article"); a.className = "col contact";
    a.innerHTML = '<p class="who"></p><p class="pn"></p><div class="row"><a class="btn slim" target="_blank" rel="noopener">💬 WhatsApp</a><a class="btn ghost slim">📞 Call</a></div>';
    a.querySelector(".who").textContent = c.name;
    a.querySelector(".pn").textContent = c.person;
    a.querySelectorAll("a")[0].href = "https://wa.me/" + c.phone;
    a.querySelectorAll("a")[1].href = "tel:+" + c.phone;
    wrap.appendChild(a);
  });
  if ((W.contacts || []).length === 1) wrap.style.gridTemplateColumns = "1fr";
  var first = (W.contacts || [])[0];
  $("#rsvpBtn").href = first ? "https://wa.me/" + first.phone + "?text=" + encodeURIComponent(W.rsvpText || "") : "#";

  /* ---------- page illustrations ---------- */
  $$("[data-bg]").forEach(function (img) {
    var src = (W.backgrounds || {})[img.getAttribute("data-bg")];
    if (src) img.src = src; else { img.hidden = true; img.closest(".page").classList.add("no-art"); }
  });

  /* ---------- petal ring on the crest ---------- */
  var ring = $("#petal-ring"), NS = "http://www.w3.org/2000/svg";
  for (var i = 0; ring && i < 16; i++) {
    var p = document.createElementNS(NS, "ellipse");
    p.setAttribute("cx", 120); p.setAttribute("cy", 30); p.setAttribute("rx", 5); p.setAttribute("ry", 11);
    p.setAttribute("fill", i % 2 ? "#eaa0b3" : "#e6c77a"); p.setAttribute("opacity", i % 2 ? .6 : .85);
    p.setAttribute("transform", "rotate(" + (i * 22.5) + " 120 120)");
    ring.appendChild(p);
  }

  /* ---------- countdown ---------- */
  function tick() {
    var d = Math.max(0, start - new Date()), s = Math.floor(d / 1000);
    $("#cd").textContent = Math.floor(s / 86400);
    $("#ch").textContent = pad(Math.floor(s / 3600) % 24);
    $("#cm").textContent = pad(Math.floor(s / 60) % 60);
    $("#cs").textContent = pad(s % 60);
  }
  if (!isNaN(start)) { tick(); setInterval(tick, 1000); }

  /* ---------- calendar ---------- */
  $("#addCal").addEventListener("click", function () {
    var end = new Date(start.getTime() + (W.durationHours || 2) * 3600e3);
    var f = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//engagement-invitation//EN", "BEGIN:VEVENT",
      "UID:" + f(start) + "@engagement-invitation", "DTSTAMP:" + f(new Date()),
      "DTSTART:" + f(start), "DTEND:" + f(end),
      "SUMMARY:" + EVENT + " of " + W.bride + " & " + W.groom,
      "LOCATION:" + [W.venue && W.venue.name, W.venue && W.venue.address].filter(Boolean).join(", "),
      "DESCRIPTION:" + (location.href),
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "engagement.ics"; document.body.appendChild(a); a.click(); a.remove();
    toast("Calendar event downloaded");
  });

  /* ---------- share ---------- */
  $("#shareBtn").addEventListener("click", function () {
    var url = location.href.split("#")[0];
    var text = (W.shareText || "{url}").replace("{url}", url);
    if (navigator.share) { navigator.share({ title: document.title, text: text }).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(function () { toast("Invitation link copied"); })
      .catch(function () { window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank"); });
  });

  /* ---------- petals ---------- */
  function petals(n) {
    var fx = $("#fx");
    for (var i = 0; i < n; i++) {
      var el = document.createElement("i");
      el.className = "petal" + (Math.random() < .3 ? " g" : "");
      el.style.left = Math.random() * 100 + "vw";
      el.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      el.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
      el.style.animationDuration = (4 + Math.random() * 4) + "s";
      el.style.animationDelay = (Math.random() * 2.5) + "s";
      el.addEventListener("animationend", function () { this.remove(); });
      fx.appendChild(el);
    }
  }

  /* ---------- music ---------- */
  var bgm = $("#bgm"), snd = $("#sound");
  if (W.music) bgm.src = W.music;
  function startMusic() {
    if (!W.music) return;
    bgm.volume = .6;
    bgm.play().then(function () { snd.hidden = false; }).catch(function () { snd.hidden = false; snd.setAttribute("aria-pressed", "true"); });
  }
  snd.addEventListener("click", function () {
    if (bgm.paused) { bgm.play(); snd.setAttribute("aria-pressed", "false"); snd.setAttribute("aria-label", "Mute music"); }
    else { bgm.pause(); snd.setAttribute("aria-pressed", "true"); snd.setAttribute("aria-label", "Play music"); }
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden && !bgm.paused) bgm.pause(); });

  /* ---------- deck: pages, dots, cue ---------- */
  var deck = $("#deck"), pages = $$(".page"), dots = $("#dots"), cue = $("#cue");
  pages.forEach(function (pg, i) {
    var b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", pg.dataset.title);
    b.addEventListener("click", function () { pg.scrollIntoView({ behavior: "smooth" }); });
    dots.appendChild(b);
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio > .55) {
        pages.forEach(function (p) { p.classList.remove("active"); });
        e.target.classList.add("active");
        var idx = pages.indexOf(e.target);
        $$("#dots button").forEach(function (b, j) { b.setAttribute("aria-current", j === idx ? "true" : "false"); });
        cue.classList.toggle("hide", idx === pages.length - 1);
      }
    });
  }, { root: deck, threshold: [.55, .8] });
  cue.addEventListener("click", function () {
    var cur = pages.findIndex(function (p) { return p.classList.contains("active"); });
    if (pages[cur + 1]) pages[cur + 1].scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- open the card ---------- */
  var opened = false, cover = $("#cover");
  function open() {
    if (opened) return; opened = true;
    startMusic();
    cover.classList.add("untie");
    setTimeout(function () { document.body.classList.add("opened"); cover.classList.add("opening"); petals(40); }, 650);
    setTimeout(function () {
      document.body.classList.remove("locked");
      pages.forEach(function (p) { io.observe(p); });
    }, 1500);
    setTimeout(function () { cover.classList.add("gone"); }, 2000);
    setTimeout(function () { cover.remove(); }, 2700);
  }
  $("#openBtn").addEventListener("click", open);
  $("#card").addEventListener("click", function (e) { if (!e.target.closest("#openBtn")) open(); });
  document.addEventListener("keydown", function (e) { if (!opened && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); } });
})();
