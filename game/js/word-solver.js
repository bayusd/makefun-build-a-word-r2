// Solver kata untuk grid 6x6: DFS 8 arah dengan pemangkasan awalan kamus untuk membuktikan kata yang bisa ditemukan beserta jalurnya.
var GRID_SIZE = 6;
var GRID_CELLS = 36;
var DIRS8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
function cellRow(idx) { return Math.floor(idx / GRID_SIZE); }
function cellCol(idx) { return idx % GRID_SIZE; }
function cellIndex(row, col) { return row * GRID_SIZE + col; }
function neighbors8(idx) {
  var r = cellRow(idx), c = cellCol(idx), out = [];
  for (var i = 0; i < DIRS8.length; i++) {
    var nr = r + DIRS8[i][0], nc = c + DIRS8[i][1];
    if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) out.push(cellIndex(nr, nc));
  }
  return out;
}
function areNeighbors(a, b) {
  var dr = Math.abs(cellRow(a) - cellRow(b));
  var dc = Math.abs(cellCol(a) - cellCol(b));
  return dr <= 1 && dc <= 1 && dr + dc > 0;
}
function wordFromPath(grid, path) {
  var w = "";
  for (var i = 0; i < path.length; i++) w += grid[path[i]];
  return w;
}
function findAllWords(grid, excludeSet) {
  var found = new Map();
  var visited = new Array(GRID_CELLS).fill(false);
  var path = [];
  function dfs(idx, prefix) {
    var word = prefix + grid[idx];
    if (word.length >= 3 && WORD_SET_ID.has(word) && !found.has(word)) {
      if (!excludeSet || !excludeSet.has(word)) found.set(word, path.concat([idx]));
    }
    if (word.length >= 8) return;
    if (!WORD_PREFIX_ID.has(word)) return;
    visited[idx] = true;
    path.push(idx);
    var ns = neighbors8(idx);
    for (var i = 0; i < ns.length; i++) {
      if (!visited[ns[i]]) dfs(ns[i], word);
    }
    path.pop();
    visited[idx] = false;
  }
  for (var s = 0; s < GRID_CELLS; s++) dfs(s, "");
  var out = [];
  found.forEach(function (p, w) { out.push({ word: w, path: p }); });
  out.sort(function (a, b) { return b.word.length - a.word.length || (a.word < b.word ? -1 : 1); });
  return out;
}
function countFindableWords(grid, excludeSet) {
  return findAllWords(grid, excludeSet).length;
}
function findHintWord(grid, excludeSet, goldenIdx) {
  var all = findAllWords(grid, excludeSet);
  if (all.length === 0) return null;
  if (typeof goldenIdx === "number" && goldenIdx >= 0) {
    for (var i = 0; i < all.length; i++) {
      if (all[i].path.indexOf(goldenIdx) >= 0) return all[i];
    }
  }
  return all[0];
}
function isPathValid(grid, path) {
  if (!path || path.length < 3) return false;
  var seen = new Set();
  for (var i = 0; i < path.length; i++) {
    if (seen.has(path[i])) return false;
    seen.add(path[i]);
    if (i > 0 && !areNeighbors(path[i - 1], path[i])) return false;
  }
  return isValidWord(wordFromPath(grid, path));
}
