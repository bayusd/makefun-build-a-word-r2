// Overlay BUILD A WORD: pause, cara main, misi, hadiah harian, dan toko — semua tombol berfungsi dan progresnya tersimpan.
var openOverlayName = null;
function overlayShell(title, sub, bodyHtml, wide) {
  return '<div class="overlay open" id="overlay"><div class="overlay-card card' + (wide ? " wide" : "") + '">' +
    '<button class="overlay-close" id="overlay-close" aria-label="Tutup">✕</button>' +
    '<div class="overlay-title">' + title + '</div>' +
    (sub ? '<div class="overlay-sub">' + sub + "</div>" : "") +
    bodyHtml +
    "</div></div>";
}
function openOverlay(name) {
  openOverlayName = name;
  var root = document.getElementById("overlay-root");
  if (name === "pause") root.innerHTML = pauseOverlayHtml();
  else if (name === "howto") root.innerHTML = howtoOverlayHtml();
  else if (name === "missions") root.innerHTML = missionsOverlayHtml();
  else if (name === "daily") root.innerHTML = dailyOverlayHtml();
  else if (name === "shop") root.innerHTML = shopOverlayHtml();
  bindOverlayCommon();
  if (name === "pause") bindPauseOverlay();
  if (name === "missions") bindMissionsOverlay();
  if (name === "daily") bindDailyOverlay();
  if (name === "shop") bindShopOverlay();
}
function closeOverlay() {
  openOverlayName = null;
  document.getElementById("overlay-root").innerHTML = "";
  if (Play && Play.paused && App.screen === "play") Play.paused = false;
}
function bindOverlayCommon() {
  var close = document.getElementById("overlay-close");
  if (close) close.addEventListener("click", function () { playClick(); closeOverlay(); });
  var overlay = document.getElementById("overlay");
  if (overlay) overlay.addEventListener("click", function (ev) {
    if (ev.target === overlay) closeOverlay();
  });
}
function pauseOverlayHtml() {
  var soundBtn = App.progress.sound ? "SUARA: NYALA ✓" : "SUARA: MATI ✕";
  return overlayShell("PAUSE", "Level " + (Play ? Play.level : 1) + " · " + (Play ? Play.cfg.zoneName : "") + " — timer berhenti",
    '<div class="overlay-btns">' +
      '<button class="btn btn-green" id="pause-resume">▶ LANJUT</button>' +
      '<button class="btn btn-orange" id="pause-restart">↻ ULANG LEVEL</button>' +
      '<button class="btn btn-blue" id="pause-map">KE PETA</button>' +
      '<button class="btn btn-purple" id="pause-how">CARA MAIN</button>' +
    '</div>' +
    '<div class="sound-row"><span>Suara permainan</span><button class="btn btn-teal map-btn" id="pause-sound">' + soundBtn + "</button></div>");
}
function bindPauseOverlay() {
  document.getElementById("pause-resume").addEventListener("click", function () { playClick(); resumeLevel(); });
  document.getElementById("pause-restart").addEventListener("click", function () { playClick(); closeOverlay(); startLevel(Play.level); });
  document.getElementById("pause-map").addEventListener("click", function () { playClick(); stopPlayTimer(); closeOverlay(); showScreen("map"); });
  document.getElementById("pause-how").addEventListener("click", function () { playClick(); openOverlay("howto"); });
  document.getElementById("pause-sound").addEventListener("click", function () {
    App.progress.sound = !App.progress.sound;
    setSoundEnabled(App.progress.sound);
    saveProgress(App.progress);
    this.textContent = App.progress.sound ? "SUARA: NYALA ✓" : "SUARA: MATI ✕";
    var hudSound = document.getElementById("btn-sound");
    if (hudSound) hudSound.textContent = App.progress.sound ? "SUARA ✓" : "SUARA ✕";
  });
}
function howtoOverlayHtml() {
  return overlayShell("CARA MAIN", "Seret jalur, bentuk kata, kejar Huruf Emas!",
    '<div class="howto-overlay-steps">' +
      '<div class="howto-step"><div class="howto-num">1</div><div class="howto-text">Seret huruf bersambungan ' + miniTilesHtml("KATA", 3, -1) + '<small>Pointer atau sentuh, 8 arah termasuk diagonal. Mundur ke ubin sebelumnya untuk membatalkan huruf. Keyboard: ketik huruf, Backspace mundur, Enter kirim.</small></div></div>' +
      '<div class="howto-step"><div class="howto-num">2</div><div class="howto-text">Bentuk kata ≥ 3 huruf ' + miniTilesHtml("KATA", 4, -1) + ' ✓<small>Lepas seretan untuk mengirim. Kata valid masuk daftar + skor. Capai target kata sebelum timer habis untuk menang. Kata beruntun menaikkan kombo sampai ×3.</small></div></div>' +
      '<div class="howto-step"><div class="howto-num">3</div><div class="howto-text">Lewati Huruf Emas = ×2 ' + miniTilesHtml("KATA", 4, 2) + '<small>Ubin emas ★: skor kata ×2 + meter kombo penuh. Setelah terpakai, ubin emas berpindah — buru terus!</small></div></div>' +
    '</div>' +
    '<div class="howto-en">Drag connected letters to spell Indonesian words — cross the GOLDEN tile for ×2 score! HINT highlights a hidden word; SHUFFLE re-deals a solvable grid.</div>' +
    '<div class="overlay-btns"><button class="btn btn-green" id="howto-ok">SIAP MAIN!</button></div>', true);
}
function missionsOverlayHtml() {
  var p = App.progress;
  var rows = MISSIONS.map(function (m) {
    var prog = missionProgress(p, m);
    var claimed = !!p.missionsClaimed[m.id];
    var done = prog >= m.goal;
    var btn = claimed
      ? '<button class="btn btn-ghost map-btn" disabled>SELESAI ✓</button>'
      : '<button class="btn btn-green map-btn" data-claim="' + m.id + '" ' + (done ? "" : "disabled") + '>KLAIM ' + m.reward + '</button>';
    return '<div class="mission-row"><div><div class="m-label">' + m.label + '</div><div class="m-progress">' + prog + "/" + m.goal + ' · hadiah ' + m.reward + ' koin</div><div class="mission-track"><div class="mission-fill" style="width:' + Math.round(prog / m.goal * 100) + '%"></div></div></div><div class="spacer"></div>' + btn + "</div>";
  }).join("");
  return overlayShell("MISI", "Selesaikan misi untuk koin ekstra",
    rows + '<div class="overlay-btns"><button class="btn btn-blue" id="missions-close">TUTUP</button></div>', true);
}
function bindMissionsOverlay() {
  document.querySelectorAll("[data-claim]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (claimMission(App.progress, btn.getAttribute("data-claim"))) {
        playGolden();
        openOverlay("missions");
        refreshMapChips();
      }
    });
  });
  document.getElementById("missions-close").addEventListener("click", function () { playClick(); closeOverlay(); });
}
function dailyOverlayHtml() {
  var p = App.progress;
  var today = todayKey();
  var claimedToday = p.dailyClaimedOn === today;
  var cells = DAILY_REWARDS.map(function (amt, i) {
    var cls = "daily-cell";
    if (i < p.dailyDay || (claimedToday && i === p.dailyDay - 1)) cls += " claimed";
    if (!claimedToday && i === p.dailyDay) cls += " today";
    return '<div class="' + cls + '"><div class="d-day">HARI ' + (i + 1) + '</div><div class="d-amt">' + amt + '</div><div class="d-day">koin</div></div>';
  }).join("");
  return overlayShell("HADIAH HARIAN", claimedToday ? "Sudah diklaim hari ini — kembali besok!" : "Klaim koin gratis setiap hari",
    '<div class="daily-grid">' + cells + "</div>" +
    '<div class="overlay-btns"><button class="btn btn-green" id="daily-claim" ' + (claimedToday ? "disabled" : "") + '>' + (claimedToday ? "SUDAH DIKLAIM ✓" : "KLAIM HADIAH") + '</button></div>', true);
}
function bindDailyOverlay() {
  var btn = document.getElementById("daily-claim");
  if (btn) btn.addEventListener("click", function () {
    var amount = claimDailyReward(App.progress);
    if (amount > 0) {
      playGolden();
      openOverlay("daily");
      refreshMapChips();
    }
  });
}
function shopOverlayHtml() {
  var p = App.progress;
  var rows = SHOP_ITEMS.map(function (item) {
    var afford = p.coins >= item.cost;
    return '<div class="shop-row"><div><div class="s-label">' + item.label + '</div><div class="s-cost">Stokmu: HINT ×' + p.hints + ' · SHUFFLE ×' + p.shuffles + '</div></div><div class="spacer"></div><button class="btn btn-orange map-btn" data-buy="' + item.id + '" ' + (afford ? "" : "disabled") + '>' + item.cost + ' koin</button></div>';
  }).join("");
  return overlayShell("TOKO", "Koinmu: " + p.coins + " — tukar koin dengan HINT dan SHUFFLE",
    rows + '<div class="overlay-btns"><button class="btn btn-blue" id="shop-close">TUTUP</button></div>', true);
}
function bindShopOverlay() {
  document.querySelectorAll("[data-buy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (buyShopItem(App.progress, btn.getAttribute("data-buy"))) {
        playValid(2);
        openOverlay("shop");
        refreshMapChips();
        if (Play) refreshPlayHud();
      }
    });
  });
  document.getElementById("shop-close").addEventListener("click", function () { playClick(); closeOverlay(); });
}
function refreshMapChips() {
  if (App.screen === "map") renderMapScreen();
  if (App.screen === "title") renderTitleScreen();
}
