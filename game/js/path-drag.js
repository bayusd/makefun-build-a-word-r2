// Jalur seret: state drag pointer 8 arah tanpa mengulang ubin; mundur ke ubin sebelumnya membatalkan huruf terakhir; keyboard fisik memilih ubin tetangga.
function createDragState() {
  return { active: false, path: [], viaKeyboard: false };
}
function dragStart(drag, idx) {
  drag.active = true;
  drag.path = [idx];
  drag.viaKeyboard = false;
  return drag;
}
function dragExtend(drag, idx) {
  if (!drag.active) return false;
  var path = drag.path;
  if (path.length === 0) { path.push(idx); return true; }
  if (idx === path[path.length - 1]) return false;
  if (path.length >= 2 && idx === path[path.length - 2]) {
    path.pop();
    return true;
  }
  if (path.indexOf(idx) >= 0) return false;
  if (!areNeighbors(path[path.length - 1], idx)) return false;
  path.push(idx);
  return true;
}
function dragEnd(drag) {
  var path = drag.path.slice();
  drag.active = false;
  drag.path = [];
  drag.viaKeyboard = false;
  return path;
}
function dragCancel(drag) {
  drag.active = false;
  drag.path = [];
  drag.viaKeyboard = false;
}
function keyboardPickTile(grid, drag, letter) {
  var want = String(letter || "").toUpperCase();
  if (!/^[A-Z]$/.test(want)) return -1;
  if (!drag.active || drag.path.length === 0) {
    for (var i = 0; i < GRID_CELLS; i++) {
      if (grid[i] === want) {
        drag.active = true;
        drag.viaKeyboard = true;
        drag.path = [i];
        return i;
      }
    }
    return -1;
  }
  var last = drag.path[drag.path.length - 1];
  var ns = neighbors8(last);
  for (var j = 0; j < ns.length; j++) {
    if (grid[ns[j]] === want && drag.path.indexOf(ns[j]) < 0) {
      drag.path.push(ns[j]);
      return ns[j];
    }
  }
  return -1;
}
function keyboardBackspace(drag) {
  if (drag.path.length > 0) drag.path.pop();
  if (drag.path.length === 0) drag.active = false;
  return drag.path.length;
}
function pathPointsAttr(path, tileSize, gap) {
  var step = tileSize + gap;
  return path.map(function (idx) {
    var x = cellCol(idx) * step + tileSize / 2;
    var y = cellRow(idx) * step + tileSize / 2;
    return x + "," + y;
  }).join(" ");
}
