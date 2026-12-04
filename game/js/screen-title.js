// Layar judul BUILD A WORD: logo ubin huruf, subjudul Huruf Emas, tombol PLAY raksasa, cara main 3 langkah visual, dan chip progres.
function miniTilesHtml(letters, pathCount, goldenAt) {
  var html = '<span class="mini-tiles">';
  letters.split("").forEach(function (ch, i) {
    var cls = "mini-tile";
    if (i < pathCount) cls += " on-path";
    if (i === goldenAt) cls += " golden";
    html += '<span class="' + cls + '">' + ch + "</span>";
  });
  return html + "</span>";
}
function renderTitleScreen() {
  var p = App.progress;
  var stars = totalStars(p);
  var el = document.getElementById("screen-title");
  el.innerHTML =
    '<div class="title-clouds"><div class="cloud cloud-a"></div><div class="cloud cloud-b"></div><div class="cloud cloud-c"></div></div>' +
    '<div class="title-topbar">' +
      '<div class="chip">BUILD A WORD</div>' +
      '<div class="title-chips">' +
        '<span class="chip">LEVEL ' + p.unlocked + '</span>' +
        '<span class="chip">★ ' + stars + '</span>' +
        '<span class="chip">STREAK ' + p.streak + '</span>' +
        '<span class="chip">' + coinSvg(20) + ' ' + p.coins + '</span>' +
        '<button class="btn btn-ghost map-btn" id="title-sound">' + (p.sound ? "SUARA: NYALA" : "SUARA: MATI") + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="title-main">' +
      '<div class="game-title">BUILD<br><span class="word-tiles"><span class="title-tile tt-a">A</span><span class="title-tile tt-w">W</span><span class="title-tile tt-o">O</span><span class="title-tile tt-r">R</span><span class="title-tile tt-d">D</span></span></div>' +
      '<div class="title-subtitle">★ HURUF EMAS ×2 <span class="sub-white">— seret jalur, kejar ubin emas!</span></div>' +
    '</div>' +
    '<div class="title-owl">' + owlSvg(210) + '</div>' +
    '<div class="title-play">' +
      '<button class="btn btn-green play-giant" id="btn-play">▶ PLAY</button>' +
      '<div class="title-side-btns">' +
        '<button class="btn btn-blue" id="btn-title-map">PETA LEVEL</button>' +
        '<button class="btn btn-orange" id="btn-title-how">CARA MAIN</button>' +
      '</div>' +
    '</div>' +
    '<div class="title-shelf"></div>' +
    '<div class="howto-card card">' +
      '<div class="howto-title">CARA MAIN — 3 LANGKAH</div>' +
      '<div class="howto-steps">' +
        '<div class="howto-step"><div class="howto-num">1</div><div class="howto-text">Seret huruf bersambungan ' + miniTilesHtml("KATA", 3, -1) + '<small>8 arah: lurus + diagonal, tanpa mengulang ubin</small></div></div>' +
        '<div class="howto-step"><div class="howto-num">2</div><div class="howto-text">Bentuk kata ≥ 3 huruf ' + miniTilesHtml("KATA", 4, -1) + ' ✓<small>kata valid masuk daftar + skor; kejar target sebelum timer habis</small></div></div>' +
        '<div class="howto-step"><div class="howto-num">3</div><div class="howto-text">Lewati Huruf Emas = ×2 ' + miniTilesHtml("KATA", 4, 2) + '<small>skor kata ×2 + meter kombo penuh; ubin emas lalu berpindah</small></div></div>' +
      '</div>' +
      '<div class="howto-en">Drag connected letters to spell Indonesian words — cross the GOLDEN tile for ×2 score!</div>' +
    '</div>';
  document.getElementById("btn-play").addEventListener("click", function () { playClick(); showScreen("map"); });
  document.getElementById("btn-title-map").addEventListener("click", function () { playClick(); showScreen("map"); });
  document.getElementById("btn-title-how").addEventListener("click", function () { playClick(); openOverlay("howto"); });
  document.getElementById("title-sound").addEventListener("click", function () {
    App.progress.sound = !App.progress.sound;
    setSoundEnabled(App.progress.sound);
    saveProgress(App.progress);
    renderTitleScreen();
  });
}
function titleProgressText() {
  var p = App.progress;
  var done = Object.keys(p.stars).length;
  if (done === 0) return "Level 1 terbuka — ayo mulai berburu Huruf Emas!";
  return done + " level selesai · " + totalStars(p) + " bintang · level " + p.unlocked + " terbuka";
}
function refreshTitleChips() {
  if (App.screen === "title") renderTitleScreen();
}
