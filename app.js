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
  ["venue"].forEach(function (k) {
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

  var wrap = $("#contacts");
  (W.contacts || []).forEach(function (c) {
    var a = document.createElement("div"); a.className = "contact";
    a.innerHTML = '<p class="who"></p><p class="pn"></p><div class="icons">' +
      '<a class="ico wa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg></a>' +
      '<a class="ico call"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg></a></div>';
    if (c.name) a.querySelector(".who").textContent = c.name; else a.querySelector(".who").hidden = true;
    a.querySelector(".pn").textContent = c.person;
    var links = a.querySelectorAll("a");
    if (!c.phone) { a.querySelector(".icons").hidden = true; wrap.appendChild(a); return; }
    links[0].href = "https://wa.me/" + c.phone;
    links[0].setAttribute("aria-label", "WhatsApp " + c.person);
    links[1].href = "tel:+" + c.phone;
    links[1].setAttribute("aria-label", "Call " + c.person);
    wrap.appendChild(a);
  });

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
  var resumeOnReturn = false;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { resumeOnReturn = !bgm.paused; if (resumeOnReturn) bgm.pause(); }
    else if (resumeOnReturn) { bgm.play().catch(function () {}); }
  });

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
