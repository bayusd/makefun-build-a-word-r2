// Konfigurasi 20 level BUILD A WORD dalam 4 zona: target kata, timer, ambang bintang, dan kata tema tiap zona.
var ZONES = [
  { id: "meadow", name: "MEADOW", label: "Padang Bunga", levels: [1, 5], themeWords: ["BUNGA", "RUMPUT", "KUPU", "LEBAH", "MADU", "PADANG", "DANAU", "SUNGAI", "BUKIT", "LEMBAH", "POHON", "DAUN", "AKAR", "BIJI", "TUNAS", "KUNCUP", "MEKAR", "ANGGREK", "MELATI", "MAWAR", "PANTAI", "LAUT", "PASIR", "ANGIN"] },
  { id: "bambu", name: "HUTAN BAMBU", label: "Hutan Bambu", levels: [6, 10], themeWords: ["BAMBU", "ROTAN", "HUTAN", "RIMBA", "BELUKAR", "LUMUT", "JAMUR", "PAKIS", "SUNGAI", "JERAM", "TERJUN", "EMBUN", "KABUT", "RANTING", "DAUN", "AKAR", "POHON", "SEJUK", "TEDUH", "RINDANG", "PANTAI", "BUKIT", "ANGIN", "KATA"] },
  { id: "ngarai", name: "NGARAI PASIR", label: "Ngarai Pasir", levels: [11, 15], themeWords: ["NGARAI", "PASIR", "GURUN", "OASIS", "TEBING", "JURANG", "BATU", "KAKTUS", "UNTA", "DEBU", "TERIK", "GERSANG", "TANDUS", "GUMUK", "PANAS", "KERING", "ANGIN", "MATAHARI", "BUKIT", "KARANG", "PANTAI", "LAUT", "OMBAK", "PULAU"] },
  { id: "salju", name: "PUNCAK SALJU", label: "Puncak Salju", levels: [16, 20], themeWords: ["SALJU", "PUNCAK", "GLETSER", "KUTUB", "BEKU", "DINGIN", "BADAI", "ANGIN", "LERENG", "JURANG", "TEBING", "LEMBAH", "GUNUNG", "BUKIT", "KABUT", "EMBUN", "BINTANG", "BULAN", "LANGIT", "ISTANA", "PANTAI", "KATA", "BUKU", "MAIN"] }
];
function zoneForLevel(level) {
  for (var i = 0; i < ZONES.length; i++) {
    if (level >= ZONES[i].levels[0] && level <= ZONES[i].levels[1]) return ZONES[i];
  }
  return ZONES[0];
}
var LEVELS = [];
(function buildLevels() {
  var targets = [8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 16, 16];
  var timers = [120, 120, 118, 115, 112, 110, 108, 105, 102, 100, 98, 96, 95, 94, 93, 92, 91, 90, 90, 90];
  for (var n = 1; n <= 20; n++) {
    var zone = zoneForLevel(n);
    var target = targets[n - 1];
    LEVELS.push({
      level: n,
      zoneId: zone.id,
      zoneName: zone.name,
      zoneLabel: zone.label,
      target: target,
      timeSec: timers[n - 1],
      star2: target * 130,
      star3: target * 210,
      themeWords: zone.themeWords.slice()
    });
  }
})();
function levelConfig(level) {
  var n = Math.max(1, Math.min(20, Math.floor(level) || 1));
  return LEVELS[n - 1];
}
function starsForScore(level, score) {
  var cfg = levelConfig(level);
  if (score >= cfg.star3) return 3;
  if (score >= cfg.star2) return 2;
  return 1;
}
function formatTime(totalSec) {
  var s = Math.max(0, Math.ceil(totalSec));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}
