// Ubin Huruf Emas: satu ubin emas bercahaya per momen; kata yang melewatinya mendapat skor x2 dan meter kombo penuh, lalu ubin emas berpindah.
function crossingCounts(planted) {
  var counts = new Array(GRID_CELLS).fill(0);
  (planted || []).forEach(function (pl) {
    pl.path.forEach(function (idx) { counts[idx] += 1; });
  });
  return counts;
}
function spawnGoldenTile(grid, planted, rng) {
  var counts = crossingCounts(planted);
  var shared = [];
  var onPath = [];
  for (var i = 0; i < GRID_CELLS; i++) {
    if (counts[i] >= 2) shared.push(i);
    else if (counts[i] === 1) onPath.push(i);
  }
  var pool = shared.length > 0 ? shared : onPath;
  if (pool.length === 0) return Math.floor((rng ? rng() : Math.random()) * GRID_CELLS);
  var pick = pool[Math.floor((rng ? rng() : Math.random()) * pool.length)];
  return pick;
}
function pathCrossesGolden(path, goldenIdx) {
  return Array.isArray(path) && path.indexOf(goldenIdx) >= 0;
}
function moveGoldenTile(grid, planted, currentIdx, foundSet, rng) {
  var rand = rng || Math.random;
  var counts = crossingCounts((planted || []).filter(function (pl) {
    return !foundSet || !foundSet.has(pl.word);
  }));
  var pool = [];
  for (var i = 0; i < GRID_CELLS; i++) {
    if (i !== currentIdx && counts[i] >= 1) pool.push(i);
  }
  if (pool.length === 0) {
    for (var j = 0; j < GRID_CELLS; j++) if (j !== currentIdx) pool.push(j);
  }
  return pool[Math.floor(rand() * pool.length)];
}
function goldenLabel() {
  return "★ HURUF EMAS = SKOR ×2 · GOLDEN = ×2";
}
