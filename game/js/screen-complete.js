// Layar LEVEL COMPLETE dan layar gagal: bintang 1-3, skor akhir, statistik, rekor, NEXT/REPLAY/KE PETA, maskot hantu + rubah, dan konfeti.
function spawnConfetti(container, count) {
  var colors = ["#ffd23e", "#2fd4c4", "#ef4f78", "#4da3ff", "#2fb84f", "#f4842c", "#9b5de5"];
  for (var i = 0; i < count; i++) {
    var piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.background = colors[i % colors.length];
    var px = Math.random() * 1260;
    while ((px > 80 && px < 345) || (px > 945 && px < 1195)) {
      px = Math.random() * 1260;
    }
    piece.style.left = px + "px";
    piece.style.zIndex = "1";
    piece.style.top = "-24px";
    piece.style.animationDuration = 2.2 + Math.random() * 1.8 + "s";
    piece.style.animationDelay = Math.random() * 0.7 + "s";
    container.appendChild(piece);
    setTimeout((function (p) { return function () { p.remove(); }; })(piece), 5200);
  }
}
function renderCompleteScreen() {
  var el = document.getElementById("screen-complete");
  var r = (Play && Play.result) || { stars: 3, isRecord: false, record: 0, score: 0, timeLeft: 0, words: 0, bestCombo: 0 };
  var starsHtml = "";
  for (var i = 1; i <= 3; i++) {
    starsHtml += '<span class="star-pop" style="animation-delay:' + (0.25 + i * 0.3) + 's">' + starSvg(i <= r.stars, 88) + "</span>";
  }
  var isLast = Play && Play.level >= 20;
  el.innerHTML =
    '<div class="complete-wrap">' +
      '<div class="complete-mascot">' + owlSvg(190) + '<br><span class="mascot-name">Hantu Kuning</span></div>' +
      '<div class="complete-card card">' +
        '<div class="complete-title">LEVEL COMPLETE!</div>' +
        '<div class="complete-sub">Level ' + (Play ? Play.level : 1) + " · " + (Play ? Play.cfg.zoneName : "") + ' — kerja bagus!</div>' +
        '<div class="complete-stars">' + starsHtml + '</div>' +
        '<div class="complete-score-label">SKOR AKHIR</div>' +
        '<div class="complete-score">' + r.score.toLocaleString("id-ID") + '</div>' +
        '<div class="complete-stats">' +
          '<div class="stat-box"><div class="stat-label">SISA WAKTU</div><div class="stat-value">' + formatTime(r.timeLeft) + '</div></div>' +
          '<div class="stat-box"><div class="stat-label">KATA</div><div class="stat-value">' + r.words + "/" + (Play ? Play.cfg.target : 0) + '</div></div>' +
          '<div class="stat-box"><div class="stat-label">KOMBO TERBAIK</div><div class="stat-value">×' + Math.max(1, r.bestCombo) + '</div></div>' +
        '</div>' +
        '<div class="complete-record">' + (r.isRecord ? '<span class="new-record">★ REKOR BARU!</span> Rekor level: ' + r.record.toLocaleString("id-ID") : "Rekor level: " + r.record.toLocaleString("id-ID")) + '</div>' +
        '<div class="complete-btns">' +
          (isLast ? "" : '<button class="btn btn-green" id="btn-next">NEXT ▶</button>') +
          '<button class="btn btn-orange" id="btn-replay">↻ REPLAY</button>' +
          '<button class="btn btn-blue" id="btn-complete-map">KE PETA</button>' +
        '</div>' +
      '</div>' +
      '<div class="complete-mascot">' + foxSvg(180) + '<br><span class="mascot-name">Rubah Oranye</span></div>' +
    '</div>';
  spawnConfetti(el, 70);
  for (var s = 1; s <= r.stars; s++) {
    setTimeout((function (n) { return function () { playStar(n); }; })(s), 400 + s * 300);
  }
  var nextBtn = document.getElementById("btn-next");
  if (nextBtn) nextBtn.addEventListener("click", function () { playClick(); startLevel(Play.level + 1); });
  document.getElementById("btn-replay").addEventListener("click", function () { playClick(); startLevel(Play.level); });
  document.getElementById("btn-complete-map").addEventListener("click", function () { playClick(); showScreen("map"); });
}
function renderFailScreen() {
  var el = document.getElementById("screen-fail");
  var found = Play ? Play.found.length : 0;
  var target = Play ? Play.cfg.target : 0;
  var missing = Math.max(0, target - found);
  el.innerHTML =
    '<div class="complete-wrap">' +
      '<div class="complete-mascot">' + owlSvg(180) + '<br><span class="mascot-name">Tetap semangat!</span></div>' +
      '<div class="complete-card card">' +
        '<div class="complete-title fail-title">WAKTU HABIS!</div>' +
        '<div class="complete-sub">Level ' + (Play ? Play.level : 1) + " · " + (Play ? Play.cfg.zoneName : "") + '</div>' +
        '<div class="complete-score-label">KATA TERCAPAI</div>' +
        '<div class="complete-score">' + found + "/" + target + '</div>' +
        '<div class="complete-stats">' +
          '<div class="stat-box"><div class="stat-label">SKOR</div><div class="stat-value">' + (Play ? Play.score.toLocaleString("id-ID") : 0) + '</div></div>' +
          '<div class="stat-box"><div class="stat-label">KURANG</div><div class="stat-value">' + missing + ' kata</div></div>' +
          '<div class="stat-box"><div class="stat-label">KOMBO TERBAIK</div><div class="stat-value">×' + (Play ? Math.max(1, Play.combo.best) : 1) + '</div></div>' +
        '</div>' +
        '<div class="complete-record">Tip: kejar ★ HURUF EMAS untuk skor ×2 dan meter kombo penuh!</div>' +
        '<div class="complete-btns">' +
          '<button class="btn btn-green" id="btn-retry">↻ COBA LAGI</button>' +
          '<button class="btn btn-blue" id="btn-fail-map">KE PETA</button>' +
        '</div>' +
      '</div>' +
      '<div class="complete-mascot">' + foxSvg(170) + '<br><span class="mascot-name">Coba lagi yuk!</span></div>' +
    '</div>';
  document.getElementById("btn-retry").addEventListener("click", function () { playClick(); startLevel(Play.level); });
  document.getElementById("btn-fail-map").addEventListener("click", function () { playClick(); showScreen("map"); });
}
