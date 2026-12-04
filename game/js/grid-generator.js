// Generator grid 6x6 deterministik per (level, seed): menanam kata kamus sebagai jalur 8 arah lalu solver membuktikan grid bisa diselesaikan.
function hashSeed(level, seed) {
  var h = 2166136261 >>> 0;
  var s = "baw-" + level + "-" + seed;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function makeRng(level, seed) {
  var a = hashSeed(level, seed) || 1;
  return function rng() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
var FILL_LETTERS = "AAAAEEEEIIINNNRRRTTTSSSKKKMMMLLLUUUDDDPPPGGBBHHYYJJCCWWFFVZXQOO";
function shuffledCopy(list, rng) {
  var arr = list.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}
function plantWordPath(grid, word, rng) {
  for (var attempt = 0; attempt < 60; attempt++) {
    var start = Math.floor(rng() * GRID_CELLS);
    if (grid[start] !== "" && grid[start] !== word[0]) continue;
    var path = [start];
    var used = new Set([start]);
    var ok = true;
    for (var k = 1; k < word.length; k++) {
      var options = neighbors8(path[path.length - 1]).filter(function (n) {
        return !used.has(n) && (grid[n] === "" || grid[n] === word[k]);
      });
      if (options.length === 0) { ok = false; break; }
      var diag = options.filter(function (n) {
        return cellRow(n) !== cellRow(path[path.length - 1]) && cellCol(n) !== cellCol(path[path.length - 1]);
      });
      var pool = diag.length > 0 && rng() < 0.45 ? diag : options;
      var next = pool[Math.floor(rng() * pool.length)];
      path.push(next);
      used.add(next);
    }
    if (!ok) continue;
    for (var m = 0; m < word.length; m++) grid[path[m]] = word[m];
    return path;
  }
  return null;
}
function candidateWordsForLevel(cfg, rng) {
  var theme = shuffledCopy(cfg.themeWords.filter(isValidWord), rng);
  var general = WORDS_ID.filter(function (w) { return w.length >= 4 && w.length <= 7; });
  var mixed = shuffledCopy(general, rng);
  var out = [];
  var seen = new Set();
  theme.concat(mixed).forEach(function (w) {
    if (!seen.has(w)) { seen.add(w); out.push(w); }
  });
  return out;
}
function buildGridOnce(cfg, rng) {
  var grid = new Array(GRID_CELLS).fill("");
  var planted = [];
  var candidates = candidateWordsForLevel(cfg, rng);
  var want = cfg.target + 6;
  for (var i = 0; i < candidates.length && planted.length < want; i++) {
    var p = plantWordPath(grid, candidates[i], rng);
    if (p) planted.push({ word: candidates[i], path: p });
  }
  for (var c = 0; c < GRID_CELLS; c++) {
    if (grid[c] === "") grid[c] = FILL_LETTERS[Math.floor(rng() * FILL_LETTERS.length)];
  }
  var alive = planted.filter(function (pl) { return wordFromPath(grid, pl.path) === pl.word; });
  return { grid: grid, planted: alive };
}
function generateGrid(level, seed) {
  var cfg = levelConfig(level);
  var need = cfg.target + 4;
  var best = null;
  for (var attempt = 0; attempt < 40; attempt++) {
    var rng = makeRng(level, seed * 1000 + attempt);
    var built = buildGridOnce(cfg, rng);
    var findable = countFindableWords(built.grid);
    var candidate = { grid: built.grid, planted: built.planted, findable: findable, attempt: attempt };
    if (!best || findable > best.findable) best = candidate;
    if (findable >= need) break;
  }
  best.goldenIdx = spawnGoldenTile(best.grid, best.planted, makeRng(level, seed * 77 + 5));
  return best;
}
function shuffleGridSolvable(level, seed, excludeSet, remainingTarget) {
  var cfg = levelConfig(level);
  var need = Math.max(1, remainingTarget);
  var best = null;
  for (var attempt = 0; attempt < 40; attempt++) {
    var rng = makeRng(level, seed * 31337 + attempt * 17 + 9);
    var built = buildGridOnce(cfg, rng);
    var findable = countFindableWords(built.grid, excludeSet);
    var candidate = { grid: built.grid, planted: built.planted, findable: findable, attempt: attempt };
    if (!best || findable > best.findable) best = candidate;
    if (findable >= need + 2) break;
  }
  best.goldenIdx = spawnGoldenTile(best.grid, best.planted, makeRng(level, seed * 91 + 3));
  return best;
}
