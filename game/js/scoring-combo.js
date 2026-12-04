// Skor dan kombo: skor dasar per panjang kata dikali pengali kombo beruntun; kata lewat Huruf Emas dikali dua dan mengisi meter kombo.
var COMBO_DRAIN_SEC = 6;
var COMBO_MULTIPLIERS = [1, 1.5, 2, 2.5, 3];
function comboMultiplier(comboCount) {
  var idx = Math.max(0, Math.min(COMBO_MULTIPLIERS.length - 1, comboCount));
  return COMBO_MULTIPLIERS[idx];
}
function createComboState() {
  return { count: 0, best: 0, meter: 0, lastAtMs: 0 };
}
function scoreWord(word, comboCount, crossedGolden) {
  var base = wordScoreBase(word);
  var mult = comboMultiplier(comboCount);
  var total = Math.round(base * mult * (crossedGolden ? 2 : 1));
  return { base: base, multiplier: mult, golden: !!crossedGolden, total: total };
}
function registerValidWord(combo, crossedGolden, nowMs) {
  combo.count += 1;
  if (combo.count > combo.best) combo.best = combo.count;
  combo.meter = crossedGolden ? 1 : Math.min(1, combo.meter + 0.45);
  combo.lastAtMs = nowMs;
  return combo;
}
function resetCombo(combo) {
  combo.count = 0;
  combo.meter = 0;
  return combo;
}
function tickComboMeter(combo, dtSec) {
  if (combo.count <= 0) { combo.meter = 0; return combo; }
  combo.meter -= dtSec / COMBO_DRAIN_SEC;
  if (combo.meter <= 0) {
    combo.meter = 0;
    combo.count = 0;
  }
  return combo;
}
function comboBadgeText(combo) {
  var mult = comboMultiplier(combo.count);
  return "×" + (mult % 1 === 0 ? String(mult) : mult.toFixed(1));
}
function validateSubmission(word, foundSet) {
  if (!word || word.length < 3) return { ok: false, reason: "short", message: "Minimal 3 huruf" };
  if (foundSet && foundSet.has(word)) return { ok: false, reason: "found", message: "Sudah ditemukan" };
  if (!isValidWord(word)) return { ok: false, reason: "dict", message: "Tidak ada di kamus" };
  return { ok: true, reason: "ok", message: "" };
}
