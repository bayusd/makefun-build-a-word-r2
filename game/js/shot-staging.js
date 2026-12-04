// Staging screenshot deterministik lewat ?shot=gameplay|complete|title|map: state game asli yang dibekukan untuk render 1280x720.
function shotParam() {
  try {
    return new URLSearchParams(window.location.search).get("shot") || "";
  } catch (e) {
    return "";
  }
}
function stageProgress() {
  App.progress = defaultProgress();
  App.progress.stars = { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3 };
  App.progress.records = { 1: 1980, 2: 2240, 3: 2610, 4: 3100, 5: 3850 };
  App.progress.unlocked = 6;
  App.progress.coins = 340;
  App.progress.streak = 3;
  App.progress.levelsDone = 5;
  App.progress.goldenWords = 7;
  App.progress.hints = 3;
  App.progress.shuffles = 2;
}
var SHOT_GRID = [
  "K", "P", "A", "B", "U", "S",
  "L", "A", "U", "N", "R", "A",
  "B", "U", "K", "T", "I", "N",
  "A", "N", "A", "S", "I", "R",
  "P", "A", "I", "R", "A", "T",
  "M", "A", "I", "N", "K", "A"
];
var SHOT_PANTAI_PATH = [1, 2, 9, 15, 20, 26];
function stageGameplayShot() {
  startLevel(9, { seed: 42, frozen: true });
  Play.grid = SHOT_GRID.slice();
  Play.planted = [{ word: "PANTAI", path: SHOT_PANTAI_PATH.slice() }];
  Play.goldenIdx = 20;
  Play.found = ["LAUT", "BUKIT", "ANGIN", "PASIR", "KATA", "BUKU", "HARI", "MAIN"];
  Play.foundSet = new Set(Play.found);
  Play.goldenWords = new Set(["LAUT", "ANGIN"]);
  Play.score = 2350;
  Play.combo = { count: 4, best: 5, meter: 0.72, lastAtMs: 0 };
  Play.timeLeft = 84;
  Play.drag.active = true;
  Play.drag.path = SHOT_PANTAI_PATH.slice();
  renderTiles();
  refreshPlayHud();
  refreshFoundList();
  refreshTileStates();
  var burst = document.getElementById("golden-burst");
  if (burst) {
    burst.style.opacity = "1";
    burst.style.animation = "none";
    burst.style.transform = "translateX(-50%) scale(1.05)";
  }
  showPlayMessage("PANTAI · beach  +420  ★×2", false);
  var msg = document.getElementById("play-message");
  if (msg) msg.style.opacity = "1";
}
function stageCompleteShot() {
  startLevel(5, { seed: 7, frozen: true });
  Play.found = ["PANTAI", "LAUT", "BUKIT", "ANGIN", "PASIR", "KATA", "BUKU", "MAIN", "HARI", "BINTANG"];
  Play.foundSet = new Set(Play.found);
  Play.score = 3850;
  Play.result = { stars: 3, isRecord: true, record: 3850, score: 3850, timeLeft: 36, words: 10, bestCombo: 5 };
  showScreen("complete");
}
function stageTitleShot() {
  showScreen("title");
}
function stageMapShot() {
  showScreen("map");
}
function applyShotStaging() {
  var shot = shotParam();
  if (!shot) return false;
  App.shotMode = shot;
  stageProgress();
  if (shot === "gameplay") stageGameplayShot();
  else if (shot === "complete") stageCompleteShot();
  else if (shot === "title") stageTitleShot();
  else if (shot === "map") stageMapShot();
  else return false;
  return true;
}
